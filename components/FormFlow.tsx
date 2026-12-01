"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import {
  API_BASE_URL,
  type ApiErrorResponse,
  type ApiSuccess,
  type DocumentUploadOut,
  type SubmissionOut,
} from "@/lib/api";
import {
  TurnstileWidget,
  type TurnstileRef,
  TURNSTILE_SITE_KEY,
} from "@/components/TurnstileWidget";
import {
  type ClientReferenceValue,
  type Field,
  type FieldValue,
  type FormCategory,
  MAX_FILES_PER_SUBMISSION,
  type MeetingSlotValue,
  type PublicFormType,
  type Step,
  type UploadPurpose,
  type Values,
  addMinutesToUtcTime,
  buildSubmissionPayload,
  calculateFormProgress,
  extractFilesFromValue,
  formatFileSize,
  formatSlotInTimezone,
  getFileFingerprint,
  getOptionLabel,
  getOptionValue,
  parseBackendFormError,
  resolveOptionLabel,
  validate,
} from "@/lib/forms";

type Status = "idle" | "submitting" | "success" | "error" | "blocked";

type UploadedDocCacheEntry = {
  documentId: string;
  uploadStatus: string;
};

class FormSubmissionError extends Error {
  fieldErrors: Record<string, string>;
  httpStatus: number;

  constructor(
    message: string,
    httpStatus = 0,
    fieldErrors: Record<string, string> = {}
  ) {
    super(message);
    this.fieldErrors = fieldErrors;
    this.httpStatus = httpStatus;
  }
}

const DEFAULT_TIMEOUT_MS = 30_000;

const baseFieldClass =
  "mt-1.5 w-full rounded-md border border-navy/20 bg-white px-3.5 text-sm text-navy placeholder:text-navy2/45 transition-colors focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy disabled:cursor-not-allowed disabled:bg-[#FAF8F4] disabled:text-navy2/60";

const baseInputClass = `${baseFieldClass} h-11`;
const baseTextareaClass = `${baseFieldClass} min-h-[144px] py-3 leading-relaxed`;

function isFullWidthField(field: Field): boolean {
  if (field.span === 2) return true;
  if (field.span === 1) return false;
  return true;
}

function hasFieldData(field: Field, val: FieldValue | undefined): boolean {
  if (!val) return false;
  if (field.type === "slot") {
    const s = val as MeetingSlotValue;
    return Boolean(s.date || s.startTime || s.endTime);
  }
  if (field.type === "file") {
    return extractFilesFromValue(val).length > 0;
  }
  if (Array.isArray(val)) return val.length > 0;
  if (typeof val === "string") return val.trim().length > 0;
  return Boolean(val);
}

function makeIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `cs-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      throw new FormSubmissionError(
        "Request timed out while waiting for the server. Your answers remain preserved—please try again.",
        408
      );
    }
    throw new FormSubmissionError(
      "Network error while contacting the server. Check your connection and try again.",
      0
    );
  } finally {
    clearTimeout(timer);
  }
}

export type { FormCategory };

/**
 * Unified, light-surface accessible form engine powering Contact, Meeting,
 * Project Opportunity, Partner Application, Strategic Discussion, and Privacy forms.
 */
export default function FormFlow({
  formType,
  submitPath,
  uploadPurpose,
  steps,
  submitLabel,
  reviewButtonLabel = "Review application",
  headerTitle,
  headerDescription,
  reviewTitle,
  reviewFields,
  reviewFieldsHeader,
  layoutVariant = "standard",
  sidebarTitle,
  sidebarDescription,
  categories,
  onCategorySelect,
  bottomSlot,
  noticeBanner,
  initialValues,
  endpointOverride,
  botTokenOverride,
  requestTimeoutMs = DEFAULT_TIMEOUT_MS,
}: {
  formType: PublicFormType;
  submitPath: string;
  uploadPurpose?: UploadPurpose;
  steps: Step[];
  submitLabel?: string;
  reviewButtonLabel?: string;
  headerEyebrow?: string;
  headerTitle?: string;
  headerDescription?: string;
  reviewTitle?: string;
  reviewDescription?: string;
  reviewFields?: Field[];
  reviewFieldsHeader?: string;
  variant?: "standard" | "executive";
  layoutVariant?: "standard" | "split-screen" | "centered-card";
  sidebarEyebrow?: string;
  sidebarTitle?: string;
  sidebarDescription?: string;
  sidebarChecklist?: string[];
  categories?: FormCategory[];
  onCategorySelect?: (value: string) => void;
  bottomSlot?: React.ReactNode;
  noticeBanner?: string;
  initialValues?: Values;
  endpointOverride?: string;
  botTokenOverride?: string;
  requestTimeoutMs?: number;
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const [values, setValues] = useState<Values>(initialValues ?? {});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [expandedOptional, setExpandedOptional] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [submittingPhase, setSubmittingPhase] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>(() => {
    if (initialValues?.enquiryType) return String(initialValues.enquiryType);
    return (
      categories?.find((cat) => !cat.href && cat.value)?.value ??
      categories?.[0]?.value ??
      "general_information"
    );
  });
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, UploadedDocCacheEntry>>({});
  const [submission, setSubmission] = useState<SubmissionOut | null>(null);
  const [privacyReceipt, setPrivacyReceipt] = useState<{
    message: string;
    data: Record<string, string>;
  } | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);
  const submitLock = useRef(false);
  const idempotencyKeyRef = useRef<string | null>(null);
  const turnstileRef = useRef<TurnstileRef>(null);

  useEffect(() => {
    if (!initialValues) return;
    setValues((prev) => {
      const next = { ...prev };
      let changed = false;
      for (const [k, val] of Object.entries(initialValues)) {
        if (
          val !== undefined &&
          val !== null &&
          val !== "" &&
          (next[k] === undefined || next[k] === "")
        ) {
          next[k] = val;
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [initialValues]);

  const isMultiStep = steps.length > 1;
  const resolvedSubmitLabel =
    submitLabel ?? (isMultiStep ? "Submit application" : "Send enquiry");
  const totalSteps = steps.length + (isMultiStep ? 1 : 0);
  const isReviewStep = isMultiStep && stepIndex === steps.length;
  const isLastFormStep = stepIndex === steps.length - 1;
  const currentStep = steps[stepIndex] ?? steps[steps.length - 1];

  const allFields = useMemo(
    () => [...steps.flatMap((s) => s.fields), ...(reviewFields ?? [])],
    [steps, reviewFields]
  );

  const { percentage: progressPct } = useMemo(
    () => calculateFormProgress(allFields, values),
    [allFields, values]
  );

  const setFieldValue = (name: string, nextVal: FieldValue) => {
    const nextValues = { ...values, [name]: nextVal };
    setValues(nextValues);
    idempotencyKeyRef.current = null;
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const copy = { ...prev };
      const targetField = allFields.find((f) => f.name === name);
      if (targetField) {
        const singleErrors = validate([targetField], nextValues);
        if (singleErrors[name]) {
          copy[name] = singleErrors[name];
        } else {
          delete copy[name];
        }
      } else {
        delete copy[name];
      }
      return copy;
    });
    if (status === "error" || status === "blocked") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const handleSelectCategory = (catVal: string) => {
    setActiveCategory(catVal);
    setFieldValue("enquiryType", catVal);
    onCategorySelect?.(catVal);
  };

  const goToStep = (target: number) => {
    setStepIndex(target);
    if (status === "error" || status === "blocked") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const advanceStep = () => {
    const stepErrors = validate(currentStep.fields, values);
    setErrors((prev) => ({ ...prev, ...stepErrors }));
    if (Object.keys(stepErrors).length === 0) {
      goToStep(stepIndex + 1);
    } else {
      const firstInvalidField = currentStep.fields.find((f) =>
        Boolean(stepErrors[f.name])
      );
      if (firstInvalidField && typeof document !== "undefined") {
        document.getElementById(`f-${firstInvalidField.name}`)?.focus();
      }
    }
  };

  async function uploadAttachedFiles(
    fieldsToCheck: Field[],
    botToken: string | undefined
  ): Promise<string[]> {
    const queue: Array<{ field: Field; file: File; cacheKey: string }> = [];
    for (const field of fieldsToCheck) {
      if (field.type !== "file") continue;
      for (const file of extractFilesFromValue(values[field.name])) {
        const cacheKey = `${field.name}:${getFileFingerprint(file)}`;
        queue.push({ field, file, cacheKey });
      }
    }
    if (queue.length === 0) return [];
    if (queue.length > MAX_FILES_PER_SUBMISSION) {
      throw new FormSubmissionError(
        `Up to ${MAX_FILES_PER_SUBMISSION} files can be attached per submission.`,
        422,
        {
          [queue[0].field.name]: `Maximum ${MAX_FILES_PER_SUBMISSION} files exceeded.`,
        }
      );
    }

    const isLocalhost =
      typeof window !== "undefined" &&
      (window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1");

    const purpose = uploadPurpose ?? "project_attachment";
    let baseApi = isLocalhost ? "" : API_BASE_URL;
    if (endpointOverride) {
      try {
        baseApi = new URL(endpointOverride).origin;
      } catch {
        baseApi = isLocalhost ? "" : API_BASE_URL;
      }
    }
    const uploadUrl = endpointOverride
      ? `${baseApi}/api/v1/documents/upload`
      : isLocalhost
        ? "/api/v1/documents/upload"
        : `${baseApi}/api/v1/documents/upload`;
    const uploadedIds: string[] = [];

    for (let idx = 0; idx < queue.length; idx += 1) {
      const { field, file, cacheKey } = queue[idx];
      const existing = uploadedDocs[cacheKey];
      if (existing?.documentId) {
        uploadedIds.push(existing.documentId);
        continue;
      }

      setSubmittingPhase(
        `Uploading file ${idx + 1} of ${queue.length} (${file.name})…`
      );

      const fd = new FormData();
      fd.append("file", file);
      fd.append("purpose", purpose);
      if (purpose === "partner_evidence" && field.evidenceCategory) {
        fd.append("category", field.evidenceCategory);
      }

      const headers: Record<string, string> = { Accept: "application/json" };
      let fileToken = botToken;
      if (!fileToken && turnstileRef.current?.isConfigured) {
        try {
          setSubmittingPhase(`Verifying anti-bot token for file ${idx + 1}…`);
          fileToken = await turnstileRef.current.getFreshToken();
        } catch (err) {
          throw new FormSubmissionError(
            err instanceof Error
              ? err.message
              : "Failed to obtain Turnstile token for document upload.",
            403
          );
        }
      }
      if (fileToken) headers["X-Bot-Token"] = fileToken;

      const res = await fetchWithTimeout(
        uploadUrl,
        { method: "POST", headers, body: fd },
        requestTimeoutMs
      );

      const body = await res.json().catch(() => null);
      if (!res.ok) {
        const parsedErr = parseBackendFormError(
          formType,
          body,
          res.status,
          field.name
        );
        throw new FormSubmissionError(
          parsedErr.summaryMessage,
          res.status,
          parsedErr.fieldErrors
        );
      }

      const docData = (body as ApiSuccess<DocumentUploadOut> | null)?.data;
      if (!docData?.document_id) {
        throw new FormSubmissionError(
          "Document upload succeeded without returning a verified document ID.",
          res.status,
          { [field.name]: "Upload did not return a confirmed document ID." }
        );
      }

      setUploadedDocs((prev) => ({
        ...prev,
        [cacheKey]: {
          documentId: docData.document_id,
          uploadStatus: docData.upload_status || "quarantined",
        },
      }));
      uploadedIds.push(docData.document_id);
    }

    return uploadedIds;
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (submitLock.current) return;

    if (isMultiStep && stepIndex < steps.length) {
      advanceStep();
      return;
    }

    const allErrors = validate(allFields, values);
    setErrors(allErrors);

    if (Object.keys(allErrors).length > 0) {
      const reviewHasErrors = reviewFields?.some((f) =>
        Boolean(allErrors[f.name])
      );
      if (!reviewHasErrors || stepIndex !== steps.length) {
        const firstInvalidStep = steps.findIndex((s) =>
          s.fields.some((f) => Boolean(allErrors[f.name]))
        );
        if (firstInvalidStep >= 0) {
          setStepIndex(firstInvalidStep);
        }
      }
      const firstInvalidField = allFields.find((f) =>
        Boolean(allErrors[f.name])
      );
      if (firstInvalidField && typeof document !== "undefined") {
        document.getElementById(`f-${firstInvalidField.name}`)?.focus();
      }
      return;
    }

    const canSubmitLive =
      Boolean(endpointOverride) ||
      Boolean(botTokenOverride) ||
      Boolean(TURNSTILE_SITE_KEY);

    if (!canSubmitLive) {
      buildSubmissionPayload(formType, values, []);
      setStatus("blocked");
      return;
    }

    submitLock.current = true;
    setStatus("submitting");
    setErrorMessage("");
    setSubmittingPhase("Preparing submission…");

    try {
      const documentIds = await uploadAttachedFiles(allFields, botTokenOverride);
      const payload = buildSubmissionPayload(formType, values, documentIds);

      if (!idempotencyKeyRef.current) {
        idempotencyKeyRef.current = makeIdempotencyKey();
      }

      setSubmittingPhase("Submitting to Coral Swift…");
      const isLocalhost =
        typeof window !== "undefined" &&
        (window.location.hostname === "localhost" ||
          window.location.hostname === "127.0.0.1");
      const targetUrl =
        endpointOverride ??
        (isLocalhost ? submitPath : `${API_BASE_URL}${submitPath}`);
      const headers: Record<string, string> = {
        Accept: "application/json",
        "Content-Type": "application/json",
      };
      const IDEMPOTENT_FORM_TYPES = new Set<PublicFormType>([
        "contact",
        "project-enquiry",
        "partner-application",
        "strategic-discussion",
        "meeting-request",
      ]);
      if (IDEMPOTENT_FORM_TYPES.has(formType) && idempotencyKeyRef.current) {
        headers["Idempotency-Key"] = idempotencyKeyRef.current;
      }

      let submissionToken = botTokenOverride;
      if (!submissionToken && turnstileRef.current?.isConfigured) {
        try {
          setSubmittingPhase("Verifying anti-bot token for submission…");
          submissionToken = await turnstileRef.current.getFreshToken();
        } catch (err) {
          throw new FormSubmissionError(
            err instanceof Error
              ? err.message
              : "Failed to obtain Turnstile token for submission.",
            403
          );
        }
      }
      if (submissionToken) {
        headers["X-Bot-Token"] = submissionToken;
      }

      const response = await fetchWithTimeout(
        targetUrl,
        {
          method: "POST",
          headers,
          body: JSON.stringify(payload),
        },
        requestTimeoutMs
      );

      const responseBody = await response.json().catch(() => null);
      if (!response.ok) {
        if (response.status === 409) {
          idempotencyKeyRef.current = null;
        }
        const parsedErr = parseBackendFormError(
          formType,
          responseBody,
          response.status
        );
        throw new FormSubmissionError(
          parsedErr.summaryMessage,
          response.status,
          parsedErr.fieldErrors
        );
      }

      const parsed = responseBody as
        | ApiSuccess<SubmissionOut | Record<string, string>>
        | ApiErrorResponse
        | { reference?: string }
        | null;

      if (
        !parsed ||
        (typeof parsed === "object" && "success" in parsed && parsed.success === false)
      ) {
        const parsedErr = parseBackendFormError(
          formType,
          parsed,
          response.status
        );
        throw new FormSubmissionError(
          parsedErr.summaryMessage,
          response.status,
          parsedErr.fieldErrors
        );
      }

      if (formType === "privacy-request") {
        const apiSuccess = parsed as ApiSuccess<Record<string, string>>;
        setPrivacyReceipt({
          message:
            apiSuccess.message ||
            "Your privacy request has been registered. Check your email inbox to confirm ownership using the verification link.",
          data:
            apiSuccess.data && typeof apiSuccess.data === "object"
              ? apiSuccess.data
              : {},
        });
        setStatus("success");
        return;
      }

      const out: SubmissionOut =
        parsed && typeof parsed === "object" && "data" in parsed && parsed.data
          ? (parsed.data as SubmissionOut)
          : {
              reference_number:
                (parsed as { reference?: string } | null)?.reference ?? "SUBMITTED",
              lookup_token: "",
              enquiry_type: formType,
              status: "submitted",
              submitted_at: new Date().toISOString(),
            };

      setSubmission(out);
      setStatus("success");
    } catch (err) {
      if (err instanceof FormSubmissionError) {
        setErrorMessage(err.message);
        if (Object.keys(err.fieldErrors).length > 0) {
          setErrors(err.fieldErrors);
          const firstInvalidStep = steps.findIndex((s) =>
            s.fields.some((f) => Boolean(err.fieldErrors[f.name]))
          );
          if (firstInvalidStep >= 0) {
            setStepIndex(firstInvalidStep);
          }
        }
      } else {
        setErrorMessage(
          err instanceof Error
            ? err.message
            : "Submission failed. Your answers remain preserved."
        );
      }
      setStatus("error");
    } finally {
      setSubmittingPhase("");
      submitLock.current = false;
      turnstileRef.current?.reset();
    }
  }

  const copyReference = async (text: string) => {
    try {
      await navigator.clipboard?.writeText(text);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      // Value stays selectable in the confirmation block.
    }
  };

  const isStandalonePage =
    layoutVariant === "split-screen" || layoutVariant === "centered-card";
  const resolvedPageTitle = headerTitle ?? sidebarTitle;
  const resolvedPageDescription = headerDescription ?? sidebarDescription;
  const showBackToContact =
    isStandalonePage && formType !== "contact";

  const selectedTimezone =
    typeof values.timezone === "string" && values.timezone.trim()
      ? values.timezone
      : "America/New_York";

  if (status === "success" && privacyReceipt) {
    const entries = Object.entries(privacyReceipt.data).filter(
      ([, v]) => typeof v === "string" && v.trim().length > 0
    );
    return (
      <div
        role="status"
        className="rounded-md border border-navy/15 bg-[#FAF8F4]/70 p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-navy"
            aria-hidden="true"
          />
          <div className="w-full space-y-3">
            <h3 className="font-heading text-xl font-bold text-navy">
              Privacy request registered
            </h3>
            <p className="text-sm leading-relaxed text-navy2">
              {privacyReceipt.message}
            </p>
            {entries.length > 0 && (
              <dl className="grid gap-3 border-t border-navy/10 pt-3 text-sm sm:grid-cols-2">
                {entries.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs font-medium text-navy2/70">
                      {k.replace(/_/g, " ")}
                    </dt>
                    <dd className="mt-0.5 break-all font-mono font-semibold text-navy">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            <p className="text-sm leading-relaxed text-navy2">
              Confirm your verification token on the{" "}
              <Link
                href="/privacy/verify"
                className="font-semibold text-navy underline hover:text-[#D8561A]"
              >
                Privacy Request Verification
              </Link>{" "}
              page once your email arrives.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (status === "success" && submission) {
    const receipt = (
      <div
        role="status"
        className="rounded-md border border-navy/15 bg-[#FAF8F4]/70 p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-navy"
            aria-hidden="true"
          />
          <div className="w-full space-y-4">
            <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">
              Thank you. Your submission was received.
            </h2>
            <dl className="grid gap-4 border-t border-navy/10 pt-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium text-navy2/70">
                  Reference Number
                </dt>
                <dd className="mt-1 flex flex-wrap items-center gap-2 font-mono font-semibold text-navy">
                  <span>{submission.reference_number}</span>
                  <button
                    type="button"
                    onClick={() => copyReference(submission.reference_number)}
                    aria-label="Copy reference number"
                    className="inline-flex items-center gap-1 rounded border border-navy/20 bg-white px-2 py-0.5 font-sans text-xs font-medium text-navy hover:bg-[#FAF8F4]"
                  >
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>{copiedRef ? "Copied" : "Copy"}</span>
                  </button>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-navy2/70">Status</dt>
                <dd className="mt-1 font-semibold text-navy">
                  {submission.status}
                </dd>
              </div>
              {typeof submission.documents_attached === "number" && (
                <div>
                  <dt className="text-xs font-medium text-navy2/70">
                    Documents Attached
                  </dt>
                  <dd className="mt-1 font-semibold text-navy">
                    {submission.documents_attached}
                  </dd>
                </div>
              )}
            </dl>
            <p className="text-sm leading-relaxed text-navy2">
              Our team will review your submission and reply to your email address.
              You can check progress anytime on the{" "}
              <Link
                href="/contact#status"
                className="font-semibold text-navy underline hover:text-[#D8561A]"
              >
                Enquiry Status Lookup
              </Link>{" "}
              page.
            </p>
          </div>
        </div>
      </div>
    );

    if (!isStandalonePage) return receipt;

    return (
      <div className="min-h-screen bg-white">
        <div className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
          {showBackToContact && (
            <Link
              href="/contact"
              className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy2/75 hover:text-navy"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Contact</span>
            </Link>
          )}
          {receipt}
          {bottomSlot && <div className="mt-10">{bottomSlot}</div>}
        </div>
      </div>
    );
  }

  const formBody = (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <input
        type="text"
        name="website_hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        onChange={(e) => setFieldValue("_hp", e.target.value)}
      />

      {/* Minimal Page Header for Standalone Forms */}
      {isStandalonePage && resolvedPageTitle && (
        <header className="border-b border-navy/12 pb-6">
          {showBackToContact && (
            <Link
              href="/contact"
              className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy2/75 hover:text-navy"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Contact</span>
            </Link>
          )}
          <h1 className="font-heading text-3xl font-bold tracking-[-0.02em] text-navy sm:text-4xl">
            {resolvedPageTitle}
          </h1>
          {resolvedPageDescription && (
            <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-navy2/80">
              {resolvedPageDescription}
            </p>
          )}
        </header>
      )}

      {/* Simple Route Selector for /contact */}
      {categories && categories.length > 0 && (
        <div className="border-b border-navy/10 pb-6">
          <p className="mb-3 text-sm font-medium text-navy2/80">
            Select how we can help
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((cat) => {
              if (cat.href) {
                return (
                  <Link
                    key={cat.id}
                    href={cat.href}
                    className="group flex items-center justify-between gap-2 rounded-md border border-navy/15 bg-white px-3.5 py-2.5 text-left transition-colors hover:border-navy hover:bg-[#FAF8F4]"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-navy group-hover:text-[#D8561A]">
                        {cat.label}
                      </p>
                      <p className="text-xs text-navy2/70">{cat.subtitle}</p>
                    </div>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-navy2/50 group-hover:text-[#D8561A]"
                      aria-hidden="true"
                    />
                  </Link>
                );
              }

              const categoryValue = cat.value ?? "general_information";
              const isSelected =
                (values.enquiryType ?? activeCategory) === categoryValue ||
                activeCategory === categoryValue;

              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectCategory(categoryValue)}
                  className={`flex flex-col justify-center rounded-md border px-3.5 py-2.5 text-left transition-colors ${
                    isSelected
                      ? "border-navy bg-navy text-white"
                      : "border-navy/15 bg-white text-navy hover:border-navy hover:bg-[#FAF8F4]"
                  }`}
                >
                  <p
                    className={`text-sm font-semibold ${
                      isSelected ? "text-white" : "text-navy"
                    }`}
                  >
                    {cat.label}
                  </p>
                  <p
                    className={`text-xs ${
                      isSelected ? "text-white/80" : "text-navy2/70"
                    }`}
                  >
                    {cat.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Multi-step Light Progress Header */}
      {isMultiStep && (
        <div
          aria-label="Application progress"
          className="border-b border-navy/10 pb-5"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D8561A]">
                Step {Math.min(stepIndex + 1, totalSteps)} of {totalSteps}
              </p>
              <h2 className="mt-1 font-heading text-xl font-bold text-navy">
                {isReviewStep
                  ? reviewTitle ?? "Review & submit"
                  : currentStep.title}
              </h2>
            </div>
            <span className="text-xs font-medium tabular-nums text-navy2/75">
              {progressPct}% complete
            </span>
          </div>

          <div
            className="mt-3 h-1 w-full overflow-hidden rounded-full bg-navy/10"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPct}
            aria-label={`Form progress: ${progressPct}% complete`}
          >
            <div
              className="h-full bg-orange transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <ol className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs">
            {[
              ...steps.map((s) => s.title),
              reviewTitle ? reviewTitle.split("&")[0].trim() : "Review",
            ].map((label, idx) => {
              const completed = idx < stepIndex;
              const active = idx === stepIndex;
              const clickable = idx < stepIndex;
              return (
                <li key={label}>
                  {clickable ? (
                    <button
                      type="button"
                      onClick={() => goToStep(idx)}
                      className="inline-flex items-center gap-1 font-medium text-navy hover:text-[#D8561A]"
                    >
                      <Check className="h-3 w-3 text-[#D8561A]" aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  ) : (
                    <span
                      aria-current={active ? "step" : undefined}
                      className={
                        active
                          ? "font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4"
                          : completed
                            ? "font-medium text-navy"
                            : "text-navy2/55"
                      }
                    >
                      {label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      )}

      {!isStandalonePage && resolvedPageTitle && !isMultiStep && (
        <div className="border-b border-navy/10 pb-4">
          <h2 className="font-heading text-xl font-bold text-navy">
            {resolvedPageTitle}
          </h2>
          {resolvedPageDescription && (
            <p className="mt-1 text-sm text-navy2/80">
              {resolvedPageDescription}
            </p>
          )}
        </div>
      )}

      {noticeBanner && (
        <p className="border-l-2 border-orange bg-[#FAF8F4] px-3.5 py-2 text-xs text-navy2">
          {noticeBanner}
        </p>
      )}

      {/* Main Step or Review Fields */}
      {isReviewStep ? (
        <div key="review-step" className="space-y-5">
          {steps.map((step, sIdx) => (
            <div
              key={step.title}
              className="border-b border-navy/10 pb-5 last:border-b-0"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="font-heading text-sm font-bold text-navy">
                  {step.title}
                </h3>
                <button
                  type="button"
                  onClick={() => goToStep(sIdx)}
                  className="text-xs font-semibold text-navy underline hover:text-[#D8561A]"
                >
                  Edit
                </button>
              </div>
              <dl className="divide-y divide-navy/5 text-sm">
                {step.fields.map((field) => {
                  const display = formatReviewValue(field, values[field.name]);
                  const isUnset =
                    display === "Not provided" || display === "None selected";
                  return (
                    <div
                      key={field.name}
                      className="grid gap-1 py-2 sm:grid-cols-12 sm:gap-4"
                    >
                      <dt className="text-xs font-medium text-navy2/70 sm:col-span-4">
                        {field.reviewLabel ?? field.label}
                      </dt>
                      <dd
                        className={`break-words sm:col-span-8 ${
                          isUnset ? "italic text-navy2/55" : "text-navy"
                        }`}
                      >
                        {display}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          ))}

          {reviewFields && reviewFields.length > 0 && (
            <div className="space-y-4 border-t border-navy/12 pt-5">
              {reviewFieldsHeader && (
                <h3 className="font-heading text-sm font-bold text-navy">
                  {reviewFieldsHeader}
                </h3>
              )}
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                {reviewFields.map((field) => (
                  <div
                    key={field.name}
                    className={
                      isFullWidthField(field) ? "sm:col-span-2" : "sm:col-span-1"
                    }
                  >
                    <FieldControl
                      field={field}
                      value={values[field.name]}
                      error={errors[field.name]}
                      uploadedDocs={uploadedDocs}
                      selectedTimezone={selectedTimezone}
                      onChange={setFieldValue}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div
          key={`step-${stepIndex}`}
          className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2"
        >
          {currentStep.fields.map((field, index) => {
            const prevSection =
              index > 0 ? currentStep.fields[index - 1]?.section : undefined;
            const showSectionHeader =
              Boolean(field.section) && field.section !== prevSection;
            const fullWidth = isFullWidthField(field);
            const SectionHeading = isMultiStep || resolvedPageTitle ? "h3" : "h2";

            const isCollapsed =
              Boolean(field.collapsibleLabel) &&
              !expandedOptional[field.name] &&
              !hasFieldData(field, values[field.name]) &&
              !errors[field.name];

            return (
              <Fragment key={field.name}>
                {showSectionHeader && (
                  <div
                    className={`sm:col-span-2 ${
                      index > 0 ? "mt-2 border-t border-navy/10 pt-5" : ""
                    }`}
                  >
                    <SectionHeading className="font-heading text-sm font-bold text-navy">
                      {field.section}
                    </SectionHeading>
                  </div>
                )}

                {isCollapsed ? (
                  <div className="sm:col-span-2">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedOptional((prev) => ({
                          ...prev,
                          [field.name]: true,
                        }))
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy underline hover:text-[#D8561A]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{field.collapsibleLabel}</span>
                    </button>
                  </div>
                ) : (
                  <div className={fullWidth ? "sm:col-span-2" : "sm:col-span-1"}>
                    <FieldControl
                      field={field}
                      value={values[field.name]}
                      error={errors[field.name]}
                      uploadedDocs={uploadedDocs}
                      selectedTimezone={selectedTimezone}
                      onChange={setFieldValue}
                    />
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>
      )}

      {!isReviewStep && (
        <p className="text-xs text-navy2/70">
          Fields marked <span className="font-semibold text-[#D8561A]">*</span>{" "}
          are required.
        </p>
      )}

      {Object.keys(errors).length > 0 && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-[#C42466]/35 bg-[#C42466]/5 px-4 py-3 text-sm text-[#A51D55]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Fix the highlighted fields to continue.</span>
        </div>
      )}

      {(!isMultiStep || isReviewStep) && (
        <TurnstileWidget
          ref={turnstileRef}
          action={formType.replace(/-/g, "_")}
        />
      )}

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-[#C42466]/35 bg-[#C42466]/5 px-4 py-3.5 text-sm text-navy"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-[#C42466]"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold text-[#A51D55]">Submission failed.</p>
            <p className="mt-0.5 text-navy2">
              {errorMessage ||
                "Your answers remain preserved above. Check your connection and try again."}
            </p>
          </div>
        </div>
      )}

      {status === "blocked" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-orange/40 bg-[#FFF7F0] px-4 py-3.5 text-sm text-navy"
        >
          <div>
            <p className="font-semibold text-navy">
              Live submission blocked pending anti-bot verification setup.
            </p>
            <p className="mt-1 text-navy2">
              Your inputs are validated and preserved above. Live transmission
              requires anti-bot verification and CORS origin approval to be
              active.{" "}
              <Link href="/contact#status" className="font-semibold underline">
                Check existing reference status
              </Link>
              .
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-5">
        <div className="flex items-center gap-3">
          {stepIndex > 0 && (
            <button
              type="button"
              disabled={status === "submitting"}
              onClick={() => goToStep(stepIndex - 1)}
              className="inline-flex h-11 items-center rounded-md border border-navy/25 bg-white px-5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-[#FAF8F4] disabled:opacity-50"
            >
              Previous
            </button>
          )}
          {status === "submitting" && submittingPhase && (
            <span role="status" className="text-xs font-medium text-navy2">
              {submittingPhase}
            </span>
          )}
        </div>

        <div>
          {isMultiStep && !isReviewStep ? (
            <button
              type="submit"
              className="inline-flex h-11 items-center rounded-md bg-navy px-7 text-sm font-semibold text-white transition-colors hover:bg-[#D8561A]"
            >
              {isLastFormStep ? reviewButtonLabel : "Next step"}
            </button>
          ) : (
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex h-11 items-center gap-2 rounded-md bg-navy px-7 text-sm font-semibold text-white transition-colors hover:bg-[#D8561A] disabled:cursor-not-allowed disabled:opacity-65"
            >
              {status === "submitting" && (
                <Clock className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {status === "submitting" ? "Sending…" : resolvedSubmitLabel}
              </span>
            </button>
          )}
        </div>
      </div>
    </form>
  );

  if (!isStandalonePage) {
    return (
      <div className="bg-white p-5 sm:p-6">
        {formBody}
        {bottomSlot && <div className="mt-8">{bottomSlot}</div>}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
        {formBody}
        {bottomSlot && (
          <div className="mt-12 border-t border-navy/10 pt-10">{bottomSlot}</div>
        )}
      </div>
    </div>
  );
}

function formatReviewValue(
  field: Field,
  val: FieldValue | undefined
): string {
  if (field.type === "checkbox") {
    return val === true ? "Confirmed" : "Not confirmed";
  }
  const attachedFiles = extractFilesFromValue(val);
  if (attachedFiles.length > 0) {
    return attachedFiles
      .map((f) => `${f.name} (${formatFileSize(f.size)})`)
      .join(", ");
  }
  if (field.type === "checkbox-group" && Array.isArray(val)) {
    const selected = val as string[];
    if (selected.length === 0) return "None selected";
    return selected
      .map((item) => resolveOptionLabel(field.options, item))
      .join(", ");
  }
  if (field.type === "references" && Array.isArray(val)) {
    const refs = (val as ClientReferenceValue[]).filter(
      (r) => r.name || r.organization || r.contact
    );
    if (refs.length === 0) return "Not provided";
    return refs
      .map(
        (r, idx) =>
          `Ref ${idx + 1}: ${r.name} (${r.organization}) — ${r.contact}`
      )
      .join(" | ");
  }
  if (field.type === "slot" && val && typeof val === "object") {
    const slot = val as MeetingSlotValue;
    return slot.date && slot.startTime && slot.endTime
      ? `${slot.date} (${slot.startTime}–${slot.endTime} UTC)`
      : "Not provided";
  }
  if (typeof val === "string" && val.trim() !== "") {
    return field.options ? resolveOptionLabel(field.options, val) : val;
  }
  return "Not provided";
}

function FieldLabelHeader({
  htmlFor,
  field,
}: {
  htmlFor?: string;
  field: Field;
}) {
  const LabelTag = htmlFor ? "label" : "span";
  return (
    <LabelTag
      {...(htmlFor ? { htmlFor } : {})}
      className="block text-sm font-medium text-navy"
    >
      {field.label}
      {field.reviewLabel && field.reviewLabel !== field.label && (
        <span className="sr-only"> ({field.reviewLabel})</span>
      )}
      {field.required && (
        <>
          <span className="ml-1 font-semibold text-[#D8561A]" aria-hidden="true">
            *
          </span>
          <span className="sr-only"> (required)</span>
        </>
      )}
    </LabelTag>
  );
}

function FieldControl({
  field,
  value,
  error,
  uploadedDocs,
  selectedTimezone,
  onChange,
}: {
  field: Field;
  value: FieldValue | undefined;
  error?: string;
  uploadedDocs: Record<string, UploadedDocCacheEntry>;
  selectedTimezone: string;
  onChange: (name: string, val: FieldValue) => void;
}) {
  const id = `f-${field.name}`;
  const describedBy = error
    ? `${id}-error`
    : field.help
      ? `${id}-help`
      : undefined;

  const borderClass = error
    ? "border-[#C42466] bg-[#C42466]/[0.03] focus:border-[#C42466]"
    : "border-navy/20 hover:border-navy/40 focus:border-navy";

  if (field.type === "checkbox") {
    return (
      <div>
        <label
          htmlFor={id}
          className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-navy2"
        >
          <input
            id={id}
            name={field.name}
            type="checkbox"
            checked={value === true}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            onChange={(e) => onChange(field.name, e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 rounded border-navy/30 accent-navy"
          />
          <span>
            {field.label}
            {field.required && (
              <span
                className="ml-1 font-semibold text-[#D8561A]"
                aria-hidden="true"
              >
                *
              </span>
            )}
          </span>
        </label>
        {error && (
          <p id={`${id}-error`} className="mt-1.5 pl-7 text-xs font-medium text-[#A51D55]">
            {error}
          </p>
        )}
      </div>
    );
  }

  if (field.type === "checkbox-group") {
    const selected = Array.isArray(value) ? (value as string[]) : [];
    const toggleItem = (itemVal: string) => {
      const next = selected.includes(itemVal)
        ? selected.filter((s) => s !== itemVal)
        : [...selected, itemVal];
      onChange(field.name, next);
    };

    return (
      <fieldset aria-describedby={describedBy}>
        <div className="flex items-baseline justify-between gap-2">
          <legend className="block text-sm font-medium text-navy">
            {field.label}
            {field.required && (
              <span
                className="ml-1 font-semibold text-[#D8561A]"
                aria-hidden="true"
              >
                *
              </span>
            )}
          </legend>
          <span className="text-xs text-navy2/70">
            {selected.length} selected
          </span>
        </div>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
          {field.options?.map((opt) => {
            const optVal = getOptionValue(opt);
            const optLabel = getOptionLabel(opt);
            const checked = selected.includes(optVal);
            return (
              <label
                key={optVal}
                className={`flex cursor-pointer items-center gap-2.5 rounded-md border px-3 py-2.5 text-sm transition-colors ${
                  checked
                    ? "border-navy bg-[#FAF8F4] font-medium text-navy"
                    : "border-navy/15 bg-white text-navy2 hover:border-navy/35"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(optVal)}
                  className="h-4 w-4 rounded border-navy/30 accent-navy"
                />
                <span className="leading-snug">{optLabel}</span>
              </label>
            );
          })}
        </div>
        {error && (
          <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-[#A51D55]">
            {error}
          </p>
        )}
      </fieldset>
    );
  }

  if (field.type === "references") {
    const maxRefs = field.max ?? 5;
    const currentRefs: ClientReferenceValue[] =
      Array.isArray(value) && value.length >= 2
        ? (value as ClientReferenceValue[])
        : [
            { name: "", organization: "", contact: "" },
            { name: "", organization: "", contact: "" },
          ];

    const updateRef = (
      idx: number,
      key: keyof ClientReferenceValue,
      nextText: string
    ) => {
      const updated = currentRefs.map((ref, i) =>
        i === idx ? { ...ref, [key]: nextText } : ref
      );
      onChange(field.name, updated);
    };

    const addRef = () => {
      if (currentRefs.length >= maxRefs) return;
      onChange(field.name, [
        ...currentRefs,
        { name: "", organization: "", contact: "" },
      ]);
    };

    const removeRef = (idx: number) => {
      if (idx < 2 || currentRefs.length <= 2) return;
      onChange(
        field.name,
        currentRefs.filter((_, i) => i !== idx)
      );
    };

    return (
      <fieldset aria-describedby={describedBy}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <legend className="block text-sm font-medium text-navy">
            {field.label}
            {field.required && (
              <span
                className="ml-1 font-semibold text-[#D8561A]"
                aria-hidden="true"
              >
                *
              </span>
            )}
          </legend>
          <span className="text-xs text-navy2/70">Minimum 2 required</span>
        </div>
        <div className="mt-2.5 space-y-3">
          {currentRefs.slice(0, maxRefs).map((ref, idx) => (
            <div
              key={idx}
              className="rounded-md border border-navy/15 bg-[#FAF8F4]/50 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-navy">
                  Reference {idx + 1}{" "}
                  {idx < 2 ? (
                    <span className="text-[#D8561A]">*</span>
                  ) : (
                    <span className="font-normal text-navy2/65">(Optional)</span>
                  )}
                </p>
                {idx >= 2 && (
                  <button
                    type="button"
                    onClick={() => removeRef(idx)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-navy2/70 hover:text-[#A51D55]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor={`${id}-${idx}-name`}
                    className="block text-xs font-medium text-navy2"
                  >
                    Contact Name *
                  </label>
                  <input
                    id={`${id}-${idx}-name`}
                    type="text"
                    value={ref.name}
                    placeholder="e.g., Priya Nair"
                    onChange={(e) => updateRef(idx, "name", e.target.value)}
                    className={`${baseInputClass} ${borderClass}`}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${id}-${idx}-org`}
                    className="block text-xs font-medium text-navy2"
                  >
                    Organization *
                  </label>
                  <input
                    id={`${id}-${idx}-org`}
                    type="text"
                    value={ref.organization}
                    placeholder="e.g., Northwind Corp"
                    onChange={(e) =>
                      updateRef(idx, "organization", e.target.value)
                    }
                    className={`${baseInputClass} ${borderClass}`}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${id}-${idx}-contact`}
                    className="block text-xs font-medium text-navy2"
                  >
                    Email or Phone *
                  </label>
                  <input
                    id={`${id}-${idx}-contact`}
                    type="text"
                    value={ref.contact}
                    placeholder="ref@example.com"
                    onChange={(e) => updateRef(idx, "contact", e.target.value)}
                    className={`${baseInputClass} ${borderClass}`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        {currentRefs.length < maxRefs && (
          <button
            type="button"
            onClick={addRef}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-navy underline hover:text-[#D8561A]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              Add optional client reference ({currentRefs.length}/{maxRefs})
            </span>
          </button>
        )}
        {error && (
          <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-[#A51D55]">
            {error}
          </p>
        )}
      </fieldset>
    );
  }

  if (field.type === "slot") {
    const slot = (value as MeetingSlotValue | null | undefined) ?? {
      date: "",
      startTime: "",
      endTime: "",
    };
    const updateSlot = (patch: Partial<MeetingSlotValue>) =>
      onChange(field.name, { ...slot, ...patch });

    const applyDurationPreset = (minutes: number) => {
      const baseStart = slot.startTime || "14:00";
      const nextEnd = addMinutesToUtcTime(baseStart, minutes);
      if (nextEnd) {
        updateSlot({ startTime: baseStart, endTime: nextEnd });
      }
    };

    const selectedZoneText = formatSlotInTimezone(slot, selectedTimezone);
    const istZoneText =
      selectedTimezone !== "Asia/Kolkata"
        ? formatSlotInTimezone(slot, "Asia/Kolkata")
        : null;

    return (
      <fieldset
        aria-describedby={describedBy}
        className={`rounded-md border p-4 ${
          error
            ? "border-[#C42466] bg-[#C42466]/[0.03]"
            : "border-navy/15 bg-[#FAF8F4]/50"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <legend className="block text-sm font-medium text-navy">
            {field.label}
            {field.required && (
              <span
                className="ml-1 font-semibold text-[#D8561A]"
                aria-hidden="true"
              >
                *
              </span>
            )}
          </legend>

          <div className="flex items-center gap-1.5">
            <span className="text-xs text-navy2/70">Duration:</span>
            {[30, 45, 60].map((mins) => (
              <button
                key={mins}
                type="button"
                onClick={() => applyDurationPreset(mins)}
                className="rounded border border-navy/20 bg-white px-2 py-0.5 text-xs font-medium text-navy hover:border-navy"
              >
                +{mins}m
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <div>
            <label
              htmlFor={`${id}-date`}
              className="block text-xs font-medium text-navy2"
            >
              Date
            </label>
            <input
              id={`${id}-date`}
              type="date"
              value={slot.date}
              onChange={(e) => updateSlot({ date: e.target.value })}
              className={`${baseInputClass} ${borderClass}`}
            />
          </div>
          <div>
            <label
              htmlFor={`${id}-start`}
              className="block text-xs font-medium text-navy2"
            >
              Start (UTC)
            </label>
            <input
              id={`${id}-start`}
              type="time"
              value={slot.startTime}
              onChange={(e) => updateSlot({ startTime: e.target.value })}
              className={`${baseInputClass} ${borderClass}`}
            />
          </div>
          <div>
            <label
              htmlFor={`${id}-end`}
              className="block text-xs font-medium text-navy2"
            >
              End (UTC)
            </label>
            <input
              id={`${id}-end`}
              type="time"
              value={slot.endTime}
              onChange={(e) => updateSlot({ endTime: e.target.value })}
              className={`${baseInputClass} ${borderClass}`}
            />
          </div>
        </div>

        {selectedZoneText && (
          <div className="mt-2.5 text-xs text-navy2">
            <p className="font-medium text-navy">
              Local Conversion Check ({selectedTimezone}):{" "}
              <span className="font-mono text-[#D8561A]">{selectedZoneText}</span>
            </p>
            {istZoneText && (
              <p className="mt-0.5 text-navy2/75">
                India Ops (Asia/Kolkata):{" "}
                <span className="font-mono text-navy">{istZoneText}</span>
              </p>
            )}
          </div>
        )}

        {error && (
          <p id={`${id}-error`} className="mt-2 text-xs font-medium text-[#A51D55]">
            {error}
          </p>
        )}
      </fieldset>
    );
  }

  if (field.type === "file") {
    const attached = extractFilesFromValue(value);
    const allowMultiple = Boolean(field.multiple);

    const applySelectedFiles = (fileList: FileList | null) => {
      if (!fileList || fileList.length === 0) return;
      const picked = Array.from(fileList);
      if (!allowMultiple) {
        onChange(field.name, picked[0]);
        return;
      }
      const merged = [...attached];
      for (const f of picked) {
        const fp = getFileFingerprint(f);
        if (!merged.some((existing) => getFileFingerprint(existing) === fp)) {
          merged.push(f);
        }
      }
      const cap = field.maxFiles ?? MAX_FILES_PER_SUBMISSION;
      onChange(field.name, merged.slice(0, cap));
    };

    const removeFileAt = (idx: number) => {
      if (!allowMultiple) {
        onChange(field.name, null);
        return;
      }
      const next = attached.filter((_, i) => i !== idx);
      onChange(field.name, next.length > 0 ? next : null);
    };

    return (
      <div>
        <FieldLabelHeader htmlFor={id} field={field} />
        <div className="mt-1.5 rounded-md border border-navy/20 bg-[#FAF8F4]/50 px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-navy2/75">
              {field.help || "PDF, PNG, JPG, DOCX, or XLSX (max 5 MB per file)"}
            </span>
            <label
              htmlFor={id}
              className="cursor-pointer rounded-md border border-navy/25 bg-white px-3.5 py-1.5 text-xs font-semibold text-navy transition-colors hover:border-navy hover:bg-[#FAF8F4]"
            >
              {attached.length > 0
                ? allowMultiple
                  ? "Add file(s)"
                  : "Replace file"
                : "Attach file"}
            </label>
          </div>

          {attached.length > 0 && (
            <ul className="mt-3 space-y-2 border-t border-navy/10 pt-2.5">
              {attached.map((file, idx) => {
                const docCache =
                  uploadedDocs[`${field.name}:${getFileFingerprint(file)}`];
                return (
                  <li
                    key={getFileFingerprint(file)}
                    className="flex items-center justify-between gap-2 text-xs text-navy"
                  >
                    <span className="min-w-0 truncate font-medium">
                      {file.name}{" "}
                      <span className="font-normal text-navy2/70">
                        ({formatFileSize(file.size)} ·{" "}
                        {docCache
                          ? `Uploaded (${docCache.uploadStatus})`
                          : "Selected locally"}
                        )
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFileAt(idx)}
                      aria-label={`Remove ${file.name}`}
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-navy/15 bg-white text-navy2 hover:text-[#A51D55]"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          <input
            id={id}
            name={field.name}
            type="file"
            multiple={allowMultiple}
            accept=".pdf,.png,.jpg,.jpeg,.docx,.xlsx"
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            onChange={(e) => {
              applySelectedFiles(e.target.files);
              e.target.value = "";
            }}
            className="sr-only"
          />
        </div>
        {error && (
          <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-[#A51D55]">
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <div>
      <FieldLabelHeader htmlFor={id} field={field} />

      {field.type === "textarea" ? (
        <textarea
          id={id}
          name={field.name}
          rows={5}
          placeholder={field.placeholder}
          value={(value as string) ?? ""}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          onChange={(e) => onChange(field.name, e.target.value)}
          className={`${baseTextareaClass} ${borderClass}`}
        />
      ) : field.type === "select" ? (
        <div className="relative">
          <select
            id={id}
            name={field.name}
            value={(value as string) ?? ""}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            onChange={(e) => onChange(field.name, e.target.value)}
            className={`${baseInputClass} ${borderClass} appearance-none pr-10`}
          >
            <option value="">Select…</option>
            {field.options?.map((option) => {
              const optVal = getOptionValue(option);
              const optLabel = getOptionLabel(option);
              return (
                <option key={optVal} value={optVal}>
                  {optLabel}
                </option>
              );
            })}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 mt-0.5 h-4 w-4 -translate-y-1/2 text-navy2/60"
            aria-hidden="true"
          />
        </div>
      ) : (
        <input
          id={id}
          name={field.name}
          type={field.type ?? "text"}
          min={field.min}
          max={field.max}
          placeholder={field.placeholder}
          value={(value as string) ?? ""}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          autoComplete={
            field.type === "email"
              ? "email"
              : field.type === "tel"
                ? "tel"
                : field.type === "url"
                  ? "url"
                  : "off"
          }
          onChange={(e) => onChange(field.name, e.target.value)}
          className={`${baseInputClass} ${borderClass}`}
        />
      )}

      {field.type === "textarea" &&
        field.maxLength &&
        typeof value === "string" && (
          <p
            className={`mt-1 text-right text-[11px] tabular-nums ${
              value.trim().length > field.maxLength
                ? "font-semibold text-[#A51D55]"
                : "text-navy2/65"
            }`}
          >
            {value.trim().length} / {field.maxLength}
          </p>
        )}

      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-[#A51D55]">
          {error}
        </p>
      )}
    </div>
  );
}
