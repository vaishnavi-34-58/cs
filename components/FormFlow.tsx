"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  FileText,
  Info,
  Lock,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  API_BASE_URL,
  type ApiErrorResponse,
  type ApiSuccess,
  type DocumentUploadOut,
  type SubmissionOut,
} from "@/lib/api";
import { TurnstileWidget, type TurnstileRef, TURNSTILE_SITE_KEY } from "@/components/TurnstileWidget";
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
  "mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-3.5 text-sm text-navy placeholder:text-muted/60 focus:border-magenta focus:outline-none focus:ring-2 focus:ring-magenta/10 transition-colors duration-200 disabled:cursor-not-allowed disabled:bg-soft disabled:text-muted";

const baseInputClass = `${baseFieldClass} h-12`;
const baseTextareaClass = `${baseFieldClass} py-3 min-h-[124px] leading-relaxed`;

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

function getStepGridColumns(totalSteps: number): string {
  if (totalSteps <= 2) return "grid-cols-2";
  if (totalSteps === 3) return "grid-cols-1 sm:grid-cols-3";
  if (totalSteps === 4) return "grid-cols-2 sm:grid-cols-4";
  if (totalSteps <= 6) return "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6";
  return "grid-cols-2 sm:grid-cols-4 lg:grid-cols-8";
}

export type { FormCategory };

export default function FormFlow({
  formType,
  submitPath,
  uploadPurpose,
  steps,
  submitLabel,
  reviewButtonLabel = "Review application",
  headerEyebrow,
  headerTitle,
  headerDescription,
  reviewTitle,
  reviewDescription,
  reviewFields,
  reviewFieldsHeader,
  variant = "standard",
  layoutVariant = "standard",
  sidebarEyebrow,
  sidebarTitle,
  sidebarDescription,
  sidebarChecklist,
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
  const [copiedField, setCopiedField] = useState<"ref" | "token" | null>(null);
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

  const displayStages = useMemo(() => {
    const list = steps.map((s) => ({
      title: s.title,
      subtitle: s.subtitle ?? s.description,
    }));
    if (isMultiStep) {
      list.push({
        title: reviewTitle ?? "Review & submit",
        subtitle: reviewDescription ?? "Check and send",
      });
    }
    return list;
  }, [steps, isMultiStep, reviewTitle, reviewDescription]);

  const handleSelectCategory = (catVal: string) => {
    setActiveCategory(catVal);
    setFieldValue("enquiryType", catVal);
    onCategorySelect?.(catVal);
  };

  const handleSaveAndExit = () => {
    // Form progress is kept in state
  };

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
      const firstInvalidField = currentStep.fields.find((f) => Boolean(stepErrors[f.name]));
      if (firstInvalidField && typeof document !== "undefined") {
        const el = document.getElementById(`f-${firstInvalidField.name}`);
        el?.focus();
      }
    }
  };

  async function uploadAttachedFiles(
    allFields: Field[],
    botToken: string | undefined
  ): Promise<string[]> {
    const queue: Array<{ field: Field; file: File; cacheKey: string }> = [];
    for (const field of allFields) {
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
        { [queue[0].field.name]: `Maximum ${MAX_FILES_PER_SUBMISSION} files exceeded.` }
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
            err instanceof Error ? err.message : "Failed to obtain Turnstile token for document upload.",
            403
          );
        }
      }
      if (fileToken) headers["X-Bot-Token"] = fileToken;

      const res = await fetchWithTimeout(
        uploadUrl,
        {
          method: "POST",
          headers,
          body: fd,
        },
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
      const reviewHasErrors = reviewFields?.some((f) => Boolean(allErrors[f.name]));
      if (!reviewHasErrors || stepIndex !== steps.length) {
        const firstInvalidStep = steps.findIndex((s) =>
          s.fields.some((f) => Boolean(allErrors[f.name]))
        );
        if (firstInvalidStep >= 0) {
          setStepIndex(firstInvalidStep);
        }
      }
      const firstInvalidField = allFields.find((f) => Boolean(allErrors[f.name]));
      if (firstInvalidField && typeof document !== "undefined") {
        const el = document.getElementById(`f-${firstInvalidField.name}`);
        el?.focus();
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
            err instanceof Error ? err.message : "Failed to obtain Turnstile token for submission.",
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
        const parsedErr = parseBackendFormError(formType, responseBody, response.status);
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

      if (!parsed || (typeof parsed === "object" && "success" in parsed && parsed.success === false)) {
        const parsedErr = parseBackendFormError(formType, parsed, response.status);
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

  const copyValue = async (key: "ref" | "token", text: string) => {
    try {
      await navigator.clipboard?.writeText(text);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; value remains selectable.
    }
  };

  if (status === "success" && privacyReceipt) {
    const entries = Object.entries(privacyReceipt.data).filter(
      ([, v]) => typeof v === "string" && v.trim().length > 0
    );
    return (
      <div
        role="status"
        className="border-t-2 border-magenta bg-warm/60"
      >
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="flex items-start gap-3.5">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-magenta"
              aria-hidden="true"
            />
            <div className="w-full space-y-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-magenta">
                  Confirmation Recorded
                </p>
                <h3 className="mt-1 font-heading text-xl font-bold text-navy">
                  Privacy request registered
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-navy2">
                {privacyReceipt.message}
              </p>
              {entries.length > 0 && (
                <dl className="grid gap-3 rounded-sm border border-line bg-white p-4 text-sm sm:grid-cols-2">
                  {entries.map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">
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
                Once you receive the single-use verification token by email, you can
                confirm your request on the{" "}
                <Link href="/privacy/verify" className="font-semibold text-magenta underline">
                  Privacy Request Verification
                </Link>{" "}
                page.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (status === "success" && submission) {
    const successCard = (
      <div className="rounded-2xl border border-line bg-warm/60 p-6 sm:p-8">
        <div className="flex items-start gap-3.5">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-magenta"
            aria-hidden="true"
          />
          <div className="w-full space-y-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-magenta">
                Intake Recorded
              </p>
              <h3 className="mt-1 font-heading text-xl font-bold text-navy">
                Thank you. Your submission was received.
              </h3>
            </div>
            <dl className="grid gap-4 rounded-xl border border-gray-200 bg-white p-4 text-sm sm:grid-cols-2 shadow-xs">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Reference Number
                </dt>
                <dd className="mt-1 flex flex-wrap items-center gap-2 font-mono font-semibold text-navy">
                  <span>{submission.reference_number}</span>
                  <button
                    type="button"
                    onClick={() => copyValue("ref", submission.reference_number)}
                    aria-label="Copy reference number"
                    className="inline-flex items-center gap-1 rounded-md border border-gray-200 bg-gray-50 px-2 py-0.5 font-sans text-[11px] font-semibold text-navy hover:bg-gray-100"
                  >
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>{copiedField === "ref" ? "Copied" : "Copy"}</span>
                  </button>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Status
                </dt>
                <dd className="mt-0.5 font-semibold text-navy">
                  {submission.status}
                </dd>
              </div>
              {typeof submission.documents_attached === "number" && (
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Documents Attached
                  </dt>
                  <dd className="mt-0.5 font-semibold text-navy">
                    {submission.documents_attached}
                  </dd>
                </div>
              )}
            </dl>
            <p className="text-sm leading-relaxed text-navy2">
              Our review team will assess the information provided and respond
              using your submitted business contact details. You can track
              status anytime on the{" "}
              <Link href="/contact#status" className="font-semibold text-magenta underline">
                Enquiry Status Lookup
              </Link>{" "}
              page.
            </p>
          </div>
        </div>
      </div>
    );

    if (layoutVariant === "split-screen") {
      return (
        <div className="min-h-screen bg-[#F3F4F8]">
          <div className="mx-auto flex flex-col lg:flex-row min-h-screen">
            <aside className="w-full lg:w-[380px] xl:w-[420px] bg-[#060A24] text-white p-6 sm:p-10 lg:p-12 shrink-0 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
              <div>
                <Link href="/" className="inline-block focus:outline-none focus:ring-2 focus:ring-magenta/50 rounded-lg">
                  <Image
                    src="/logo-white.png"
                    alt="Coral Swift Technologies"
                    width={160}
                    height={42}
                    className="h-10 w-auto mb-8 transition-transform duration-200 hover:opacity-90"
                    priority
                  />
                </Link>
                <p className="text-xs font-bold uppercase tracking-widest text-magenta">
                  {sidebarEyebrow ?? "PARTNER QUALIFICATION"}
                </p>
                <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white mt-2 leading-tight">
                  {sidebarTitle ?? "Become a Coral Swift delivery partner"}
                </h1>
                <p className="text-sm text-white/70 mt-2.5 leading-relaxed">
                  {sidebarDescription ?? "Four short steps. Save and continue anytime."}
                </p>
              </div>
            </aside>
            <main className="flex-1 p-4 sm:p-8 lg:p-12 flex items-center justify-center">
              <div role="status" className="w-full max-w-3xl rounded-3xl bg-white shadow-xl lg:shadow-2xl p-6 sm:p-8 lg:p-10 border border-gray-100">
                {successCard}
              </div>
            </main>
          </div>
        </div>
      );
    }

    if (layoutVariant === "centered-card") {
      return (
        <div className="min-h-screen bg-[#F3F4F8]">
          <header className="bg-gradient-to-r from-[#060A24] via-[#0A1038] to-[#1E0B2E] pt-16 pb-28 sm:pb-36 px-4 text-center text-white">
            <div className="max-w-3xl mx-auto">
              <p className="text-xs font-bold tracking-widest uppercase text-magenta">
                {headerEyebrow ?? "GET IN TOUCH"}
              </p>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 leading-tight">
                {headerTitle ?? "One conversation from demand to delivery"}
              </h1>
              <p className="text-white/80 text-base sm:text-lg mt-3">
                {headerDescription ?? "Pick the route that matches your goal."}
              </p>
            </div>
          </header>
          <div className="px-4 pb-16">
            <div role="status" className="-mt-16 sm:-mt-24 max-w-4xl mx-auto rounded-3xl bg-white shadow-2xl p-6 sm:p-10 lg:p-12 border border-gray-100 relative z-10">
              {successCard}
            </div>
            {bottomSlot && <div className="mt-10">{bottomSlot}</div>}
          </div>
        </div>
      );
    }

    return (
      <div role="status" className="border-t-2 border-magenta bg-warm/60">
        <div className="p-4 sm:p-6 lg:p-8">{successCard}</div>
      </div>
    );
  }

  const selectedTimezone =
    typeof values.timezone === "string" && values.timezone.trim()
      ? values.timezone
      : "America/New_York";

  const renderFormFieldsContent = (isCentered = false) => {
    const fieldsToRender = isCentered
      ? currentStep.fields.filter((f) => f.name !== "consent")
      : currentStep.fields;

    return (
      <div>
        <input
          type="text"
          name="website_hp"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
          onChange={(e) => setFieldValue("_hp", e.target.value)}
        />

        {noticeBanner && (
          <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-orange/30 bg-warm px-4 py-3 text-xs text-navy2">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-coralInk" aria-hidden="true" />
            <span>{noticeBanner}</span>
          </div>
        )}

        {isReviewStep ? (
          <div key="review-step" className="space-y-5">
            <div className="rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3 text-xs leading-relaxed text-navy2">
              Inspect your specifications below before submitting. Use{" "}
              <strong className="font-semibold text-navy">Edit</strong> on any
              section to revise inputs without losing progress elsewhere.
            </div>
            {steps.map((step, sIdx) => (
              <div
                key={step.title}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xs"
              >
                <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/80 px-4 py-2.5">
                  <h3 className="font-heading text-sm font-bold text-navy">
                    <span className="mr-2 text-xs tabular-nums text-magenta">
                      {String(sIdx + 1).padStart(2, "0")}
                    </span>
                    {step.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() => goToStep(sIdx)}
                    className="rounded-lg border border-gray-200 bg-white px-2.5 py-1 text-xs font-semibold text-navy hover:bg-gray-50 transition-colors shadow-xs"
                  >
                    Edit
                  </button>
                </div>
                <dl className="divide-y divide-gray-100">
                  {step.fields.map((field) => {
                    const display = formatReviewValue(field, values[field.name]);
                    const isUnset =
                      display === "Not provided" || display === "None selected";
                    return (
                      <div
                        key={field.name}
                        className="grid gap-1 px-4 py-3 sm:grid-cols-12 sm:gap-4"
                      >
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted sm:col-span-4">
                          {field.reviewLabel ?? field.label}
                        </dt>
                        <dd
                          className={`break-words text-sm sm:col-span-8 ${
                            isUnset ? "italic text-muted" : "font-medium text-navy"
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
              <div className="mt-5 space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
                {reviewFieldsHeader && (
                  <h3 className="font-heading text-sm font-bold text-navy">
                    {reviewFieldsHeader}
                  </h3>
                )}
                <div className="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
                  {reviewFields.map((field) => {
                    const fullWidth = isFullWidthField(field);
                    return (
                      <div
                        key={field.name}
                        className={fullWidth ? "md:col-span-2" : "md:col-span-1"}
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
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div
            key={`step-${stepIndex}`}
            className={
              isCentered
                ? "grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-3"
                : "grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2"
            }
          >
            {fieldsToRender.map((field, index) => {
              if (isCentered && field.name === "enquiryType" && categories) {
                return (
                  <div key={field.name} className="sr-only">
                    <FieldControl
                      field={field}
                      value={values[field.name]}
                      error={errors[field.name]}
                      uploadedDocs={uploadedDocs}
                      selectedTimezone={selectedTimezone}
                      onChange={setFieldValue}
                    />
                  </div>
                );
              }

              const prevSection =
                index > 0 ? fieldsToRender[index - 1]?.section : undefined;
              const showSectionHeader =
                Boolean(field.section) && field.section !== prevSection;
              const fullWidth = isFullWidthField(field);
              const SectionHeading = isMultiStep || headerTitle ? "h3" : "h2";

              const isCollapsed =
                Boolean(field.collapsibleLabel) &&
                !expandedOptional[field.name] &&
                !hasFieldData(field, values[field.name]) &&
                !errors[field.name];

              const colSpanClass = isCentered
                ? fullWidth
                  ? "md:col-span-3"
                  : "md:col-span-1"
                : fullWidth
                ? "md:col-span-2"
                : "md:col-span-1";

              return (
                <Fragment key={field.name}>
                  {showSectionHeader && (
                    <div
                      className={`${isCentered ? "md:col-span-3" : "md:col-span-2"} ${
                        index > 0
                          ? "mt-3 border-t border-gray-100 pt-6"
                          : "border-b border-gray-100 pb-3"
                      }`}
                    >
                      <SectionHeading className="font-heading text-[15px] font-bold text-navy">
                        {field.section}
                      </SectionHeading>
                      {field.sectionDescription && (
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          {field.sectionDescription}
                        </p>
                      )}
                    </div>
                  )}

                  {isCollapsed ? (
                    <div className={isCentered ? "md:col-span-3" : "md:col-span-2"}>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedOptional((prev) => ({
                            ...prev,
                            [field.name]: true,
                          }))
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-gray-300 bg-gray-50/60 px-3.5 py-2 text-xs font-semibold text-navy hover:border-magenta hover:bg-gray-100 transition-colors"
                      >
                        <Plus className="h-3.5 w-3.5 text-magenta" aria-hidden="true" />
                        <span>{field.collapsibleLabel}</span>
                      </button>
                    </div>
                  ) : (
                    <div className={colSpanClass}>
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

        {!isMultiStep && !headerTitle && !isCentered && (
          <p className="mt-5 text-[11px] font-medium text-muted">
            Fields marked <span className="font-semibold text-magenta">*</span> are required.
          </p>
        )}

        {Object.keys(errors).length > 0 && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-2.5 rounded-xl border border-magenta/30 bg-magenta/5 px-4 py-3.5 text-sm font-medium text-magenta"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Fix the highlighted fields to continue.</span>
          </div>
        )}

        {(!isMultiStep || isReviewStep) && (
          <div className="mt-6">
            <TurnstileWidget
              ref={turnstileRef}
              action={formType.replace(/-/g, "_")}
            />
          </div>
        )}

        {status === "error" && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-2.5 rounded-xl border border-magenta/30 bg-magenta/5 px-4 py-4 text-sm text-navy"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-magenta"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-magenta">Submission failed.</p>
              <p className="mt-1 text-navy2">
                {errorMessage ||
                  "Your answers are still preserved above. Check your connection and try again."}
              </p>
            </div>
          </div>
        )}

        {status === "blocked" && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 rounded-xl border border-orange/30 bg-warm px-4 py-4 text-sm text-navy"
          >
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-coralInk"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-navy">
                Live submission blocked pending anti-bot verification setup.
              </p>
              <p className="mt-1 leading-relaxed text-navy2">
                Your inputs have been validated and preserved above. Live form
                transmission requires environment anti-bot verification and CORS
                origin approval to be active before submitting to the server;
                nothing was transmitted.{" "}
                <Link href="/contact#status" className="font-semibold text-magenta underline">
                  Check existing reference status
                </Link>
                .
              </p>
            </div>
          </div>
        )}
      </div>
    );
  };

  /* -------------------------------------------------------------
   * RENDER: Split-screen multi-step layout (Reference 1)
   * ----------------------------------------------------------- */
  if (layoutVariant === "split-screen") {
    return (
      <div className="min-h-screen bg-[#F3F4F8]">
        <div className="mx-auto flex flex-col lg:flex-row min-h-screen">
          {/* Left Sidebar */}
          <aside className="w-full lg:w-[380px] xl:w-[420px] bg-[#060A24] text-white p-6 sm:p-10 lg:p-12 shrink-0 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
            <div>
              <Link href="/" className="inline-block focus:outline-none focus:ring-2 focus:ring-magenta/50 rounded-lg">
                <Image
                  src="/logo-white.png"
                  alt="Coral Swift Technologies"
                  width={160}
                  height={42}
                  className="h-10 w-auto mb-8 transition-transform duration-200 hover:opacity-90"
                  priority
                />
              </Link>
              <p className="text-xs font-bold uppercase tracking-widest text-magenta">
                {sidebarEyebrow ?? "PARTNER QUALIFICATION"}
              </p>
              <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white mt-2 leading-tight">
                {sidebarTitle ?? "Become a Coral Swift delivery partner"}
              </h1>
              <p className="text-sm text-white/70 mt-2.5 leading-relaxed">
                {sidebarDescription ?? "Four short steps. Save and continue anytime."}
              </p>

              {/* Progress Bar */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs text-white/60 mb-2">
                  <span>Progress</span>
                  <span className="font-semibold text-white/90">{progressPct}% complete</span>
                </div>
                <div
                  className="h-1.5 w-full overflow-hidden rounded-full bg-white/15"
                  role="progressbar"
                  aria-valuenow={progressPct}
                  aria-label={`Progress: ${progressPct}% complete`}
                >
                  <div
                    className="h-full bg-magenta transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {/* Vertical Step Stages */}
              <nav aria-label="Application stages" className="mt-8 space-y-5">
                {displayStages.map((stage, idx) => {
                  const isActive = idx === stepIndex;
                  const isCompleted = idx < stepIndex;
                  const isClickable = idx < stepIndex;
                  return (
                    <div key={stage.title} className="flex items-start gap-3.5 group">
                      <button
                        type="button"
                        disabled={!isClickable}
                        onClick={() => isClickable && goToStep(idx)}
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all ${
                          isActive
                            ? "bg-magenta text-white shadow-md ring-4 ring-magenta/25"
                            : isCompleted
                            ? "bg-white/15 text-white hover:bg-white/25 cursor-pointer"
                            : "border border-white/20 text-white/40 cursor-default"
                        }`}
                      >
                        {isCompleted ? <Check className="h-4 w-4" aria-hidden="true" /> : idx + 1}
                      </button>
                      <div className="min-w-0 flex-1 pt-0.5">
                        <p className={`text-sm font-semibold leading-snug transition-colors ${
                          isActive ? "text-white" : isCompleted ? "text-white/90 group-hover:text-white" : "text-white/45"
                        }`}>
                          {stage.title}
                        </p>
                        {stage.subtitle && (
                          <p className={`text-xs mt-0.5 leading-normal ${
                            isActive ? "text-white/70" : "text-white/40"
                          }`}>
                            {stage.subtitle}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Checklist */}
            {sidebarChecklist && sidebarChecklist.length > 0 && (
              <div className="mt-12 pt-6 border-t border-white/10">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-white/50">
                  Keep these ready
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {sidebarChecklist.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-white/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* Right Form Area */}
          <main className="flex-1 p-4 sm:p-8 lg:p-12 flex items-center justify-center">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="w-full max-w-3xl rounded-3xl bg-white shadow-xl lg:shadow-2xl p-6 sm:p-8 lg:p-10 border border-gray-100"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-gray-100 pb-5 mb-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-magenta">
                    Step {Math.min(stepIndex + 1, totalSteps)} of {totalSteps}
                  </p>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy mt-1">
                    {isReviewStep ? (reviewTitle ?? "Review & Submit") : currentStep.title}
                  </h2>
                </div>
              </div>

              {renderFormFieldsContent(false)}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-6">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleSaveAndExit}
                    className="rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors shadow-xs"
                  >
                    Save & exit
                  </button>
                  {stepIndex > 0 && (
                    <button
                      type="button"
                      disabled={status === "submitting"}
                      onClick={() => goToStep(stepIndex - 1)}
                      className="rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors shadow-xs disabled:opacity-50"
                    >
                      Previous
                    </button>
                  )}
                </div>
                <div>
                  {isMultiStep && !isReviewStep ? (
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-magenta hover:bg-[#C01F44] px-7 py-3 text-sm font-semibold text-white shadow-md transition-colors"
                    >
                      {isLastFormStep ? (
                        <span>{reviewButtonLabel}</span>
                      ) : (
                        <>
                          <span>Continue</span>
                          <span className="sr-only"> Next step</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex items-center gap-2 rounded-xl bg-magenta hover:bg-[#C01F44] px-7 py-3 text-sm font-semibold text-white shadow-md transition-colors disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      {status === "submitting" && <Clock className="h-4 w-4" aria-hidden="true" />}
                      <span>{status === "submitting" ? "Sending…" : resolvedSubmitLabel}</span>
                    </button>
                  )}
                </div>
              </div>
            </form>
          </main>
        </div>
      </div>
    );
  }

  /* -------------------------------------------------------------
   * RENDER: Centered form card layout (Reference 2)
   * ----------------------------------------------------------- */
  if (layoutVariant === "centered-card") {
    const consentField = currentStep.fields.find((f) => f.name === "consent");

    return (
      <div className="min-h-screen bg-[#F3F4F8]">
        {/* Dark Navy Header with subtle gradient */}
        <header className="bg-gradient-to-r from-[#060A24] via-[#0A1038] to-[#1E0B2E] pt-16 pb-28 sm:pb-36 px-4 text-center text-white">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs font-bold tracking-widest uppercase text-magenta">
              {headerEyebrow ?? "GET IN TOUCH"}
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 leading-tight">
              {headerTitle ?? "One conversation from demand to delivery"}
            </h1>
            <p className="text-white/80 text-base sm:text-lg mt-3">
              {headerDescription ?? "Pick the route that matches your goal."}
            </p>
          </div>
        </header>

        {/* Form Card Area */}
        <div className="px-4 pb-16">
          <div className="-mt-16 sm:-mt-24 max-w-4xl mx-auto">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl bg-white shadow-2xl p-6 sm:p-10 lg:p-12 border border-gray-100 relative z-10"
            >
              {/* Route & Category Selection */}
              {categories && categories.length > 0 && (
                <div className="mb-8">
                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 gap-3 ${
                      categories.length >= 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"
                    }`}
                  >
                    {categories.map((cat) => {
                      if (cat.href) {
                        return (
                          <Link
                            key={cat.id}
                            href={cat.href}
                            className="group flex flex-col justify-between p-4 rounded-2xl text-left border-2 border-gray-200 bg-white hover:border-navy hover:bg-gray-50/70 transition-all"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-heading text-sm font-bold text-navy group-hover:text-magenta transition-colors">
                                {cat.label}
                              </p>
                              <ArrowUpRight
                                className="h-4 w-4 shrink-0 text-gray-400 group-hover:text-magenta transition-colors"
                                aria-hidden="true"
                              />
                            </div>
                            <p className="text-xs text-gray-500 mt-1">
                              {cat.subtitle}
                            </p>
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
                          className={`flex flex-col justify-between p-4 rounded-2xl text-left border-2 transition-all ${
                            isSelected
                              ? "border-magenta bg-magenta/[0.04] shadow-xs"
                              : "border-gray-200 bg-white hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p
                              className={`font-heading text-sm font-bold ${
                                isSelected ? "text-magenta" : "text-navy"
                              }`}
                            >
                              {cat.label}
                            </p>
                            {isSelected && (
                              <span className="inline-flex shrink-0 rounded-full bg-magenta/10 px-2 py-0.5 text-[10px] font-semibold text-magenta">
                                Active
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            {cat.subtitle}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {renderFormFieldsContent(true)}

              {/* Centered card footer: Consent on left, Send enquiry on right */}
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-gray-100 pt-6">
                <div className="flex-1 max-w-xl">
                  {consentField && (
                    <FieldControl
                      field={consentField}
                      value={values[consentField.name]}
                      error={errors[consentField.name]}
                      uploadedDocs={uploadedDocs}
                      selectedTimezone={selectedTimezone}
                      onChange={setFieldValue}
                    />
                  )}
                </div>
                <div className="shrink-0">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex h-12 items-center gap-2 rounded-xl bg-magenta hover:bg-[#C01F44] px-8 text-sm font-semibold text-white shadow-md transition-colors disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {status === "submitting" && <Clock className="h-4 w-4" aria-hidden="true" />}
                    <span>{status === "submitting" ? "Sending…" : resolvedSubmitLabel}</span>
                  </button>
                </div>
              </div>
            </form>

            {bottomSlot && <div className="mt-8">{bottomSlot}</div>}
          </div>
        </div>
      </div>
    );
  }

  /* -------------------------------------------------------------
   * RENDER: Standard layout (default for backward compatibility)
   * ----------------------------------------------------------- */
  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-line bg-white shadow-card"
    >

      {variant === "executive" ? (
        isMultiStep ? (
          <div
            aria-label="Confidential application progress"
            className="border-b border-navy/20 bg-navy px-6 py-5 sm:px-8 text-white"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-orange">
                <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {headerEyebrow ?? "Restricted Executive Track"} · Step{" "}
                  {Math.min(stepIndex + 1, totalSteps)} of {totalSteps}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/90">
                <ShieldCheck className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
                Pre-NDA Stage Only
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-heading text-lg sm:text-xl font-bold !text-white">
                {isReviewStep
                  ? reviewTitle ?? "Supporting Information & Review"
                  : currentStep.title}
              </h2>
              <span className="rounded-sm border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-white">
                {progressPct}% complete
              </span>
            </div>
            {isReviewStep ? (
              <p className="mt-1 text-xs leading-relaxed text-white/75">
                {reviewDescription ??
                  "Corporate leadership details and strategic context summary prior to mutual NDA execution."}
              </p>
            ) : (
              currentStep.description && (
                <p className="mt-1 text-xs leading-relaxed text-white/75">
                  {currentStep.description}
                </p>
              )
            )}

            <div
              className="mt-3.5 h-1.5 w-full overflow-hidden rounded-[2px] bg-white/15"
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

            <ol className={`mt-4 grid gap-x-4 ${getStepGridColumns(totalSteps)}`}>
              {[
                ...steps.map((s) => s.title),
                reviewTitle ? reviewTitle.split("&")[0].trim() : "Review",
              ].map((label, idx) => {
                const completed = idx < stepIndex;
                const active = idx === stepIndex;
                const clickable = idx < stepIndex;
                const stepNumber = String(idx + 1).padStart(2, "0");
                return (
                  <li
                    key={label}
                    className={`border-t ${
                      active ? "border-orange" : "border-white/20"
                    }`}
                  >
                    {clickable ? (
                      <button
                        type="button"
                        onClick={() => goToStep(idx)}
                        className="flex w-full items-baseline gap-1.5 py-1.5 text-left text-white/80 hover:text-white"
                      >
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold tabular-nums text-orange">
                          <Check className="h-3 w-3" aria-hidden="true" />
                          {stepNumber}
                        </span>
                        <span className="truncate text-[11px] font-semibold leading-snug text-white">
                          {label}
                        </span>
                      </button>
                    ) : (
                      <div
                        aria-current={active ? "step" : undefined}
                        className={`flex items-baseline gap-1.5 py-1.5 ${
                          active
                            ? "text-white"
                            : completed
                            ? "text-white/80"
                            : "text-white/50"
                        }`}
                      >
                        <span
                          className={`text-[11px] font-semibold tabular-nums ${
                            active ? "text-orange" : ""
                          }`}
                        >
                          {stepNumber}
                        </span>
                        <span className="truncate text-[11px] font-semibold leading-snug">
                          {label}
                        </span>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        ) : (
          <div className="border-b border-navy/20 bg-navy px-6 py-6 text-white sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-orange">
                <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{headerEyebrow ?? "Restricted Executive Track"}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/90">
                <ShieldCheck className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
                Pre-NDA Stage Only
              </span>
            </div>
            <h2 className="mt-2 font-heading text-xl font-bold !text-white">
              {headerTitle ?? "Confidential Strategic, Integration & M&A Intake"}
            </h2>
            {headerDescription && (
              <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-white/80">
                {headerDescription}
              </p>
            )}
            <dl className="mt-4 grid gap-3 border-t border-white/15 pt-4 text-[11px] sm:grid-cols-3">
              <div>
                <dt className="font-semibold uppercase tracking-wider text-white/60">
                  Routing Queue
                </dt>
                <dd className="mt-0.5 font-medium text-white">
                  Segregated Executive Review
                </dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-wider text-white/60">
                  Narrative Handling
                </dt>
                <dd className="mt-0.5 font-medium text-white">
                  Excluded from email / standard logs
                </dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-wider text-white/60">
                  Diligence Gate
                </dt>
                <dd className="mt-0.5 font-medium text-white">
                  Subject to Mutual NDA Execution
                </dd>
              </div>
            </dl>
          </div>
        )
      ) : isMultiStep ? (
        <div
          aria-label="Application progress"
          className="border-b border-line bg-soft/75 px-6 py-5 sm:px-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-magenta">
                {headerEyebrow ? `${headerEyebrow} · ` : ""}Step{" "}
                {Math.min(stepIndex + 1, totalSteps)} of {totalSteps}
              </p>
              <h2 className="mt-1 font-heading text-xl font-bold text-navy">
                {isReviewStep ? reviewTitle ?? "Review & Submit" : currentStep.title}
              </h2>
              {isReviewStep ? (
                <p className="mt-1 text-[13px] leading-relaxed text-muted">
                  {reviewDescription ??
                    "Verify all entered details, confirm your declaration, and submit when ready."}
                </p>
              ) : (
                currentStep.description && (
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">
                    {currentStep.description}
                  </p>
                )
              )}
            </div>
            <div className="flex flex-col items-start gap-1 sm:items-end">
              <span className="rounded-sm border border-line bg-white px-2.5 py-1 text-xs font-semibold tabular-nums text-navy">
                {progressPct}% complete
              </span>
              <span className="text-xs text-muted">
                Fields marked <span className="font-semibold text-magenta">*</span> required
              </span>
            </div>
          </div>

          <div
            className="mt-4 h-1.5 w-full overflow-hidden rounded-[2px] bg-line"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPct}
            aria-label={`Form progress: ${progressPct}% complete`}
          >
            <div
              className="h-full bg-magenta"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <ol className={`mt-5 grid gap-x-5 ${getStepGridColumns(totalSteps)}`}>
            {[
              ...steps.map((s) => s.title),
              reviewTitle ? reviewTitle.split(" ")[0] : "Review",
            ].map((label, idx) => {
              const completed = idx < stepIndex;
              const active = idx === stepIndex;
              const clickable = idx < stepIndex;
              const stepNumber = String(idx + 1).padStart(2, "0");
              return (
                <li
                  key={label}
                  className={`border-t ${active ? "border-magenta" : "border-navy/15"}`}
                >
                  {clickable ? (
                    <button
                      type="button"
                      onClick={() => goToStep(idx)}
                      className="flex w-full items-baseline gap-2 py-2 text-left"
                    >
                      <span className="inline-flex items-center gap-1 text-xs font-semibold tabular-nums text-magenta">
                        <Check className="h-3 w-3" aria-hidden="true" />
                        {stepNumber}
                      </span>
                      <span className="text-xs font-semibold leading-snug text-navy">
                        {label}
                      </span>
                    </button>
                  ) : (
                    <div
                      aria-current={active ? "step" : undefined}
                      className={`flex items-baseline gap-2 py-2 ${
                        active ? "text-navy" : completed ? "text-navy/80" : "text-muted"
                      }`}
                    >
                      <span
                        className={`text-xs font-semibold tabular-nums ${
                          active ? "text-magenta" : ""
                        }`}
                      >
                        {stepNumber}
                      </span>
                      <span className="text-xs font-semibold leading-snug">
                        {label}
                      </span>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      ) : (
        headerTitle && (
          <div className="border-b border-line bg-soft/75 px-6 py-5 sm:px-8">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                {headerEyebrow && (
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-magenta">
                    {headerEyebrow}
                  </p>
                )}
                <h2 className="mt-1 font-heading text-xl font-bold text-navy">
                  {headerTitle}
                </h2>
                {headerDescription && (
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">
                    {headerDescription}
                  </p>
                )}
              </div>
              <span className="rounded-sm border border-line bg-white px-2.5 py-1 text-xs font-medium text-muted">
                <span className="font-semibold text-magenta">*</span> Required · Draft preserved
              </span>
            </div>
          </div>
        )
      )}

      <div className="p-4 sm:p-6 lg:p-8">
        {renderFormFieldsContent(false)}

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <div className="flex items-center gap-3">
            {stepIndex > 0 && (
              <button
                type="button"
                disabled={status === "submitting"}
                onClick={() => goToStep(stepIndex - 1)}
                className="inline-flex h-11 items-center rounded-sm border border-navy/25 bg-white px-5 text-sm font-semibold text-navy hover:border-navy hover:bg-soft disabled:opacity-50"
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
          <div className="flex items-center gap-3">
            {isMultiStep && !isReviewStep ? (
              <button
                type="submit"
                className="inline-flex h-11 items-center rounded-sm bg-navy px-6 text-sm font-semibold text-white hover:bg-navy2"
              >
                {isLastFormStep ? reviewButtonLabel : "Next step"}
              </button>
            ) : (
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex h-11 items-center gap-2 rounded-sm bg-navy px-6 text-sm font-semibold text-white hover:bg-navy2 disabled:cursor-not-allowed disabled:opacity-65"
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
      </div>
    </form>
  );
}

function formatReviewValue(field: Field, val: FieldValue | undefined): string {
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
    <div className="flex items-center justify-between gap-2">
      <LabelTag
        {...(htmlFor ? { htmlFor } : {})}
        className="block text-[13px] font-semibold text-navy"
      >
        {field.label}
        {field.reviewLabel && field.reviewLabel !== field.label && (
          <span className="sr-only"> ({field.reviewLabel})</span>
        )}
        {field.required && (
          <>
            <span className="ml-1 font-bold text-magenta" aria-hidden="true">
              *
            </span>
            <span className="sr-only"> (required)</span>
          </>
        )}
      </LabelTag>
      {!field.required && (
        <span className="shrink-0 rounded-sm border border-line bg-soft px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-muted">
          Optional
        </span>
      )}
    </div>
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
  const [dragActive, setDragActive] = useState(false);
  const id = `f-${field.name}`;
  const describedBy = error
    ? `${id}-error`
    : field.help
      ? `${id}-help`
      : undefined;

  const borderClass = error
    ? "border-magenta bg-magenta/[0.03] focus:border-magenta"
    : "border-gray-200 hover:border-gray-300 focus:border-magenta";

  if (field.type === "checkbox") {
    return (
      <div
        className={`rounded-xl border p-4 transition-colors ${
          error
            ? "border-magenta bg-magenta/[0.04]"
            : value === true
              ? "border-magenta/40 bg-magenta/[0.02]"
              : "border-gray-200 bg-white hover:border-gray-300"
        }`}
      >
        <label
          htmlFor={id}
          className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-navy"
        >
          <input
            id={id}
            name={field.name}
            type="checkbox"
            checked={value === true}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            onChange={(e) => onChange(field.name, e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-gray-300 text-magenta accent-magenta focus:ring-magenta"
          />
          <span className="font-medium text-navy">
            {field.label}
            {field.required && (
              <span className="ml-1 font-semibold text-magenta" aria-hidden="true">
                *
              </span>
            )}
          </span>
        </label>
        {field.help && !error && (
          <p id={`${id}-help`} className="mt-1.5 pl-7 text-xs text-muted">
            {field.help}
          </p>
        )}
        {error && (
          <p id={`${id}-error`} className="mt-1.5 pl-7 text-xs font-semibold text-magenta">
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
        <div className="flex items-center justify-between gap-2">
          <legend className="block text-[13px] font-semibold text-navy">
            {field.label}
            {field.required && (
              <span className="ml-1 font-bold text-magenta" aria-hidden="true">
                *
              </span>
            )}
          </legend>
          <span className="text-[11px] font-medium text-muted">
            {selected.length} selected
          </span>
        </div>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {field.options?.map((opt) => {
            const optVal = getOptionValue(opt);
            const optLabel = getOptionLabel(opt);
            const checked = selected.includes(optVal);
            return (
              <label
                key={optVal}
                className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-3 text-sm transition-all ${
                  checked
                    ? "border-magenta bg-magenta/[0.04] font-semibold text-navy shadow-xs"
                    : "border-gray-200 bg-white text-navy2 hover:border-gray-300"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(optVal)}
                  className="h-4 w-4 rounded border-gray-300 text-magenta accent-magenta focus:ring-magenta"
                />
                <span className="leading-snug">{optLabel}</span>
              </label>
            );
          })}
        </div>
        {field.help && !error && (
          <p id={`${id}-help`} className="mt-1.5 text-xs text-muted">
            {field.help}
          </p>
        )}
        {error && (
          <p id={`${id}-error`} className="mt-1.5 text-xs font-semibold text-magenta">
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
          <legend className="block text-[13px] font-semibold text-navy">
            {field.label}
            {field.required && (
              <span className="ml-1 font-bold text-magenta" aria-hidden="true">
                *
              </span>
            )}
          </legend>
          <span className="text-[11px] font-medium text-muted">
            {currentRefs.length} / {maxRefs} references (min 2)
          </span>
        </div>
        <div className="mt-2.5 space-y-3.5">
          {currentRefs.slice(0, maxRefs).map((ref, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-gray-200 bg-gray-50/50 p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-navy">
                  Reference {String(idx + 1).padStart(2, "0")} ·{" "}
                  {idx < 2 ? (
                    <span className="text-magenta">Required</span>
                  ) : (
                    <span className="text-muted">Optional</span>
                  )}
                </p>
                {idx >= 2 && (
                  <button
                    type="button"
                    onClick={() => removeRef(idx)}
                    className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-2 py-1 text-[11px] font-semibold text-muted hover:border-magenta hover:text-magenta transition-colors"
                  >
                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor={`${id}-${idx}-name`}
                    className="block text-xs font-semibold text-navy2"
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
                    className="block text-xs font-semibold text-navy2"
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
                    className="block text-xs font-semibold text-navy2"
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
            className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-navy hover:bg-gray-50 transition-colors shadow-xs"
          >
            <Plus className="h-3.5 w-3.5 text-magenta" aria-hidden="true" />
            <span>Add optional client reference ({currentRefs.length}/{maxRefs})</span>
          </button>
        )}
        {field.help && !error && (
          <p id={`${id}-help`} className="mt-1.5 text-xs text-muted">
            {field.help}
          </p>
        )}
        {error && (
          <p id={`${id}-error`} className="mt-1.5 text-xs font-semibold text-magenta">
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
        className={`rounded-sm border p-4 ${
          error ? "border-magenta bg-magenta/[0.03]" : "border-line bg-soft/35"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <legend className="block text-[13px] font-semibold text-navy">
            {field.label}
            {field.required ? (
              <span className="ml-1 font-bold text-magenta" aria-hidden="true">
                *
              </span>
            ) : (
              <span className="ml-2 rounded-sm border border-line bg-white px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-muted">
                Optional
              </span>
            )}
          </legend>

          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-muted">Duration:</span>
            {[30, 45, 60].map((mins) => (
              <button
                key={mins}
                type="button"
                onClick={() => applyDurationPreset(mins)}
                className="rounded-sm border border-line bg-white px-2 py-0.5 text-[11px] font-semibold text-navy hover:border-navy hover:bg-soft"
              >
                +{mins}m
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor={`${id}-date`} className="block text-xs font-semibold text-navy2">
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
            <label htmlFor={`${id}-start`} className="block text-xs font-semibold text-navy2">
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
            <label htmlFor={`${id}-end`} className="block text-xs font-semibold text-navy2">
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
          <div className="mt-3 rounded-sm border border-navy/15 bg-white px-3 py-2 text-[11px] text-navy2">
            <p className="font-semibold text-navy">
              Local Conversion Check ({selectedTimezone}):{" "}
              <span className="font-mono text-magenta">{selectedZoneText}</span>
            </p>
            {istZoneText && (
              <p className="mt-0.5 text-muted">
                India Ops (Asia/Kolkata):{" "}
                <span className="font-mono text-navy">{istZoneText}</span>
              </p>
            )}
          </div>
        )}

        {field.help && !error && (
          <p id={`${id}-help`} className="mt-2 text-xs text-muted">
            {field.help}
          </p>
        )}
        {error && (
          <p id={`${id}-error`} className="mt-2 text-xs font-semibold text-magenta">
            {error}
          </p>
        )}
      </fieldset>
    );
  }

  return (
    <div>
      <FieldLabelHeader htmlFor={id} field={field} />

      {field.type === "textarea" ? (
        <textarea
          id={id}
          name={field.name}
          rows={4}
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
            className="pointer-events-none absolute right-3 top-1/2 mt-0.5 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
        </div>
      ) : field.type === "file" ? (
        (() => {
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

          if (field.layout === "compact") {
            return (
              <div className="mt-1.5 rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0 text-xs text-muted">
                    {field.help || "PDF, PNG, JPG, DOCX, or XLSX (max 5 MB each)"}
                  </div>
                  <label
                    htmlFor={id}
                    className="cursor-pointer rounded-xl border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-navy hover:bg-gray-50 transition-colors shadow-xs"
                  >
                    {attached.length > 0 ? "Add file(s)" : "Attach file"}
                  </label>
                </div>
                {attached.length > 0 && (
                  <ul className="mt-2.5 space-y-1.5 border-t border-gray-200 pt-2.5">
                    {attached.map((file, idx) => {
                      const docCache =
                        uploadedDocs[`${field.name}:${getFileFingerprint(file)}`];
                      return (
                        <li
                          key={getFileFingerprint(file)}
                          className="flex items-center justify-between gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs shadow-xs"
                        >
                          <div className="min-w-0 truncate font-medium text-navy">
                            {file.name}{" "}
                            <span className="font-normal text-muted">
                              ({formatFileSize(file.size)} ·{" "}
                              {docCache ? `Quarantined (${docCache.uploadStatus})` : "Local draft"})
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFileAt(idx)}
                            aria-label={`Remove ${file.name}`}
                            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-muted hover:border-magenta hover:text-magenta transition-colors"
                          >
                            <X className="h-3.5 w-3.5" />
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
            );
          }

          return (
            <div className="mt-1.5">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragActive(false);
                  applySelectedFiles(e.dataTransfer.files);
                }}
                className={`rounded-2xl border-2 border-dashed p-5 transition-colors ${
                  error
                    ? "border-magenta bg-magenta/[0.04]"
                    : dragActive
                      ? "border-magenta bg-magenta/[0.04]"
                      : attached.length > 0
                        ? "border-magenta/40 bg-white"
                        : "border-gray-200 bg-gray-50/40 hover:border-gray-300"
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-line bg-white text-navy">
                      {attached.length > 0 ? (
                        <FileText className="h-4 w-4 text-magenta" aria-hidden="true" />
                      ) : (
                        <Upload className="h-4 w-4 text-navy" aria-hidden="true" />
                      )}
                    </div>
                    <div className="min-w-0 text-xs">
                      <p className="font-semibold text-navy">
                        {attached.length > 0
                          ? `${attached.length} file${attached.length === 1 ? "" : "s"} selected`
                          : allowMultiple
                            ? "Drop files here or select supporting documents"
                            : "Drop file here or select a document to attach"}
                      </p>
                      <p className="text-muted">
                        PDF, PNG, JPG, DOCX, or XLSX · max 5 MB per file
                        {allowMultiple ? ` · up to ${field.maxFiles ?? MAX_FILES_PER_SUBMISSION}` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <label
                      htmlFor={id}
                      className="cursor-pointer rounded-sm border border-navy/25 bg-white px-3 py-1.5 text-xs font-semibold text-navy hover:border-navy hover:bg-soft"
                    >
                      {attached.length > 0
                        ? allowMultiple
                          ? "Add file(s)"
                          : "Replace file"
                        : "Choose file"}
                    </label>
                    {attached.length > 0 && !allowMultiple && (
                      <button
                        type="button"
                        onClick={() => onChange(field.name, null)}
                        aria-label={`Remove ${field.label}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-line bg-white text-muted hover:text-magenta"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {attached.length > 0 && (
                  <ul className="mt-3 space-y-2 border-t border-line pt-3">
                    {attached.map((file, idx) => {
                      const docCache =
                        uploadedDocs[`${field.name}:${getFileFingerprint(file)}`];
                      return (
                        <li
                          key={getFileFingerprint(file)}
                          className="flex items-center justify-between gap-2 rounded-sm border border-line bg-soft/60 px-3 py-2 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-navy">
                              {file.name}
                            </p>
                            <p className="text-muted">
                              {formatFileSize(file.size)} ·{" "}
                              {docCache ? (
                                <span className="font-semibold text-navy">
                                  Uploaded to quarantine ({docCache.uploadStatus})
                                </span>
                              ) : (
                                "Selected locally · uploads on submission"
                              )}
                            </p>
                          </div>
                          {allowMultiple && (
                            <button
                              type="button"
                              onClick={() => removeFileAt(idx)}
                              aria-label={`Remove ${file.name}`}
                              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-line bg-white text-muted hover:text-magenta"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          )}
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
            </div>
          );
        })()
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

      {field.maxLength && typeof value === "string" && (
        <p
          className={`mt-1 text-right text-[11px] tabular-nums ${
            value.trim().length > field.maxLength
              ? "font-semibold text-magenta"
              : "text-muted"
          }`}
        >
          {value.trim().length} / {field.maxLength}
        </p>
      )}

      {field.help && !error && field.layout !== "compact" && (
        <p id={`${id}-help`} className="mt-1.5 text-xs text-muted">
          {field.help}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-semibold text-magenta">
          {error}
        </p>
      )}
    </div>
  );
}
