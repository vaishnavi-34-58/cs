"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Search,
} from "lucide-react";
import {
  API_BASE_URL,
  type ApiErrorResponse,
  type ApiSuccess,
  type SubmissionOut,
} from "@/lib/api";
import {
  TurnstileWidget,
  type TurnstileRef,
  TURNSTILE_SITE_KEY,
} from "@/components/TurnstileWidget";
import {
  type Field,
  type FieldValue,
  type FormCategory,
  type PublicFormType,
  type Step,
  type Values,
  buildSubmissionPayload,
  getOptionLabel,
  getOptionValue,
  parseBackendFormError,
  validate,
} from "@/lib/forms";
import {
  DEFAULT_PHONE_COUNTRY_ISO,
  filterCountryDialSpecs,
  formatPhoneInputForCountry,
  getCountryDialSpec,
} from "@/lib/phone";

type Status = "idle" | "submitting" | "success" | "error" | "blocked";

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

const centeredFieldClass =
  "mt-1.5 w-full rounded-xl border border-transparent bg-[#E7E7E5] px-4 text-sm text-navy placeholder:text-navy2/55 transition-colors hover:border-navy/20 focus:border-[#D8561A] focus:bg-[#EDEDEB] focus:outline-none focus:ring-2 focus:ring-[#D8561A]/20 disabled:cursor-not-allowed disabled:opacity-60";

const baseInputClass = `${baseFieldClass} h-11`;
const baseTextareaClass = `${baseFieldClass} min-h-[144px] py-3 leading-relaxed`;
const centeredInputClass = `${centeredFieldClass} h-12`;
const centeredTextareaClass = `${centeredFieldClass} min-h-[164px] py-3.5 leading-relaxed`;

function isFullWidthField(field: Field): boolean {
  if (field.span === 2) return true;
  if (field.span === 1) return false;
  return true;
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
 * Accessible form engine powering the Contact Us and Data Privacy Request forms,
 * with searchable international country-code selection on contact number fields.
 */
export default function FormFlow({
  formType,
  submitPath,
  steps,
  submitLabel,
  headerTitle,
  headerDescription,
  layoutVariant = "standard",
  bottomSlot,
  noticeBanner,
  initialValues,
  endpointOverride,
  botTokenOverride,
  requestTimeoutMs = DEFAULT_TIMEOUT_MS,
}: {
  formType: PublicFormType;
  submitPath: string;
  steps: Step[];
  submitLabel?: string;
  headerEyebrow?: string;
  headerTitle?: string;
  headerDescription?: string;
  layoutVariant?: "standard" | "centered-card";
  bottomSlot?: React.ReactNode;
  noticeBanner?: string;
  initialValues?: Values;
  endpointOverride?: string;
  botTokenOverride?: string;
  requestTimeoutMs?: number;
}) {
  const [values, setValues] = useState<Values>(initialValues ?? {});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [phoneCountryTouched, setPhoneCountryTouched] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [submittingPhase, setSubmittingPhase] = useState("");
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

  const currentStep = steps[0];
  const allFields = useMemo(() => steps.flatMap((s) => s.fields), [steps]);
  const resolvedSubmitLabel = submitLabel ?? "Send enquiry";

  const setFieldValue = (name: string, nextVal: FieldValue) => {
    let nextValues: Values = { ...values, [name]: nextVal };

    if (name.endsWith("_country")) {
      setPhoneCountryTouched(true);
      const basePhoneKey = name.slice(0, -"_country".length);
      const existingPhone = nextValues[basePhoneKey];
      if (typeof existingPhone === "string" && existingPhone.trim() !== "") {
        nextValues[basePhoneKey] = formatPhoneInputForCountry(
          existingPhone,
          String(nextVal)
        );
      }
      if (errors[basePhoneKey]) {
        const phoneField = allFields.find((f) => f.name === basePhoneKey);
        if (phoneField) {
          const revalidated = validate([phoneField], nextValues);
          setErrors((prev) => {
            const copy = { ...prev };
            if (revalidated[basePhoneKey]) {
              copy[basePhoneKey] = revalidated[basePhoneKey];
            } else {
              delete copy[basePhoneKey];
            }
            return copy;
          });
        }
      }
    }

    // Sync dialing country automatically when main country changes unless user picked a custom dial code
    if (name === "country" && typeof nextVal === "string" && nextVal && !phoneCountryTouched) {
      nextValues = { ...nextValues, phone_country: nextVal };
      if (typeof nextValues.phone === "string" && nextValues.phone.trim() !== "") {
        nextValues.phone = formatPhoneInputForCountry(nextValues.phone, nextVal);
      }
    }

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

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (submitLock.current) return;

    const allErrors = validate(allFields, values);
    setErrors(allErrors);

    if (Object.keys(allErrors).length > 0) {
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
      buildSubmissionPayload(formType, values);
      setStatus("blocked");
      return;
    }

    submitLock.current = true;
    setStatus("submitting");
    setErrorMessage("");
    setSubmittingPhase("Preparing submission…");

    try {
      const payload = buildSubmissionPayload(formType, values);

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
      if (formType === "contact" && idempotencyKeyRef.current) {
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

  const isStandalonePage = layoutVariant === "centered-card";
  const showBackToContact = isStandalonePage && formType !== "contact";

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
      <section className="min-h-screen bg-[radial-gradient(ellipse_at_top,#12184E_0%,#080B2E_60%,#05071F_100%)] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[680px] px-5 sm:px-8">
          <div className="rounded-[28px] bg-[#F8F8F5] px-6 py-8 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:px-12 sm:py-12">
            {receipt}
          </div>
          {bottomSlot && (
            <div className="mt-8 rounded-[24px] bg-[#F8F8F5] p-6 shadow-lg sm:p-8">
              {bottomSlot}
            </div>
          )}
        </div>
      </section>
    );
  }

  const formBody = (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <input
        type="text"
        name="website_hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        onChange={(e) => setFieldValue("_hp", e.target.value)}
      />

      {!isStandalonePage && headerTitle && (
        <div className="border-b border-navy/10 pb-4">
          <h2 className="font-heading text-xl font-bold text-navy">
            {headerTitle}
          </h2>
          {headerDescription && (
            <p className="mt-1 text-sm text-navy2/80">{headerDescription}</p>
          )}
        </div>
      )}

      {noticeBanner && (
        <p className="border-l-2 border-orange bg-[#FAF8F4] px-3.5 py-2 text-xs text-navy2">
          {noticeBanner}
        </p>
      )}

      <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
        {currentStep.fields.map((field, index) => {
          const prevSection =
            index > 0 ? currentStep.fields[index - 1]?.section : undefined;
          const showSectionHeader =
            Boolean(field.section) && field.section !== prevSection;
          const fullWidth = isFullWidthField(field);
          const SectionHeading = headerTitle ? "h3" : "h2";

          return (
            <Fragment key={field.name}>
              {showSectionHeader && (
                <div
                  className={`sm:col-span-2 ${index > 0 ? "mt-2 border-t border-navy/10 pt-5" : ""
                    }`}
                >
                  <SectionHeading className="font-heading text-sm font-bold text-navy">
                    {field.section}
                  </SectionHeading>
                </div>
              )}

              <div className={fullWidth ? "sm:col-span-2" : "sm:col-span-1"}>
                <FieldControl
                  field={field}
                  value={values[field.name]}
                  phoneCountryIso={
                    (values[`${field.name}_country`] as string | undefined) ||
                    (values.country as string | undefined) ||
                    DEFAULT_PHONE_COUNTRY_ISO
                  }
                  error={errors[field.name]}
                  isCenteredCard={isStandalonePage}
                  onChange={setFieldValue}
                />
              </div>
            </Fragment>
          );
        })}
      </div>

      <p className="text-xs text-navy2/70">
        Fields marked <span className="font-semibold text-[#D8561A]">*</span> are
        required.
      </p>

      {Object.keys(errors).length > 0 && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-[#C42466]/35 bg-[#C42466]/5 px-4 py-3 text-sm text-[#A51D55]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Fix the highlighted fields to continue.</span>
        </div>
      )}

      <TurnstileWidget
        ref={turnstileRef}
        action={formType.replace(/-/g, "_")}
      />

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

      {isStandalonePage && (
        <p className="text-xs leading-relaxed text-navy2/75">
          By submitting this form, you agree to our{" "}
          <Link
            href="/privacy"
            className="font-medium text-navy underline underline-offset-2 transition-colors hover:text-[#D8561A]"
          >
            Privacy Policy
          </Link>
          .
        </p>
      )}

      <div
        className={
          isStandalonePage
            ? "space-y-3 pt-2"
            : "flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-5"
        }
      >
        {status === "submitting" && submittingPhase && (
          <div className={isStandalonePage ? "text-center" : "flex items-center gap-3"}>
            <span role="status" className="text-xs font-medium text-navy2">
              {submittingPhase}
            </span>
          </div>
        )}

        <div className={isStandalonePage ? "w-full" : ""}>
          <button
            type="submit"
            disabled={status === "submitting"}
            className={
              isStandalonePage
                ? "inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5A1809] via-[#C83526] to-[#F98F33] px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8561A] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-65"
                : "inline-flex h-11 items-center gap-2 rounded-md bg-navy px-7 text-sm font-semibold text-white transition-colors hover:bg-[#D8561A] disabled:cursor-not-allowed disabled:opacity-65"
            }
          >
            {status === "submitting" && (
              <Clock className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {status === "submitting" ? "Sending…" : resolvedSubmitLabel}
            </span>
          </button>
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
    <section
      aria-label={headerTitle || "Contact Coral Swift"}
      className="min-h-screen bg-[radial-gradient(ellipse_at_top,#12184E_0%,#080B2E_60%,#05071F_100%)] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[680px] px-4 sm:px-8">
        {headerTitle && (
          <header className="mb-10 text-center sm:mb-12">
            {showBackToContact && (
              <Link
                href="/contact"
                className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white/75 hover:text-white"
              >
                <span>Back to Contact</span>
              </Link>
            )}
            <h1 className="font-bodoni text-3xl font-bold tracking-[-0.02em] !text-white sm:text-4xl lg:text-[46px] lg:leading-[1.15]">
              {headerTitle}
            </h1>
            {headerDescription && (
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                {headerDescription}
              </p>
            )}
          </header>
        )}

        <div className="rounded-[28px] bg-[#F8F8F5] px-6 py-8 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:px-12 sm:py-12">
          {formBody}
        </div>

        {bottomSlot && (
          <div className="mt-10 rounded-[24px] bg-[#F8F8F5] p-6 shadow-lg sm:p-8">
            {bottomSlot}
          </div>
        )}
      </div>
    </section>
  );
}

function CountryCodeSelector({
  selectedIso,
  errorBorderClass,
  isCenteredCard,
  onSelect,
}: {
  selectedIso: string;
  errorBorderClass: string;
  isCenteredCard?: boolean;
  onSelect: (iso: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedSpec = getCountryDialSpec(selectedIso);
  const filteredSpecs = useMemo(() => filterCountryDialSpecs(query), [query]);

  useEffect(() => {
    if (!open) return;
    searchInputRef.current?.focus();

    function handleOutsideClick(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="country-dial-listbox"
        aria-label={`Select country dialing code (${selectedSpec.name} ${selectedSpec.dialCode})`}
        onClick={() => {
          setQuery("");
          setOpen((prev) => !prev);
        }}
        className={`mt-1.5 inline-flex items-center justify-between gap-2 text-sm font-medium text-navy transition-colors focus:outline-none ${
          isCenteredCard
            ? `h-12 min-w-[108px] rounded-xl border px-3.5 bg-[#E7E7E5] hover:border-navy/20 focus:border-[#D8561A] focus:ring-2 focus:ring-[#D8561A]/20 ${errorBorderClass}`
            : `h-11 min-w-[104px] rounded-md border bg-white px-3 focus:ring-1 focus:ring-navy ${errorBorderClass}`
        }`}
      >
        <span className="flex items-center gap-1.5 tabular-nums">
          <span aria-hidden="true" className="text-base leading-none">
            {selectedSpec.flag}
          </span>
          <span>{selectedSpec.dialCode}</span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${
            isCenteredCard ? "text-[#D8561A]" : "text-navy2/60"
          } ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-40 mt-1.5 w-72 rounded-xl border border-navy/15 bg-white shadow-elevated">
          <div className="border-b border-navy/10 p-2">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-navy2/50"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="text"
                aria-label="Search country or dialing code"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search country or +code…"
                className="h-9 w-full rounded-lg border border-navy/20 bg-white pl-8 pr-2.5 text-xs text-navy placeholder:text-navy2/45 focus:border-[#D8561A] focus:outline-none"
              />
            </div>
          </div>

          <ul
            id="country-dial-listbox"
            role="listbox"
            aria-label="Country dialing codes"
            className="max-h-56 overflow-y-auto py-1"
          >
            {filteredSpecs.length === 0 ? (
              <li className="px-3 py-2.5 text-xs text-navy2/70">
                No matching countries found.
              </li>
            ) : (
              filteredSpecs.map((spec) => {
                const isSelected = spec.iso === selectedSpec.iso;
                return (
                  <li key={spec.iso}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onSelect(spec.iso);
                        setOpen(false);
                        setQuery("");
                      }}
                      className={`flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs transition-colors ${isSelected
                        ? "bg-[#FAF8F4] font-semibold text-navy"
                        : "text-navy2 hover:bg-soft hover:text-navy"
                        }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span aria-hidden="true" className="text-base leading-none">
                          {spec.flag}
                        </span>
                        <span className="truncate">{spec.name}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5 tabular-nums text-navy">
                        <span>{spec.dialCode}</span>
                        {isSelected && (
                          <Check className="h-3.5 w-3.5 text-[#D8561A]" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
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
  phoneCountryIso,
  error,
  isCenteredCard,
  onChange,
}: {
  field: Field;
  value: FieldValue | undefined;
  phoneCountryIso: string;
  error?: string;
  isCenteredCard?: boolean;
  onChange: (name: string, val: FieldValue) => void;
}) {
  const id = `f-${field.name}`;
  const describedBy = error
    ? `${id}-error`
    : field.help
      ? `${id}-help`
      : undefined;

  const inputCls = isCenteredCard ? centeredInputClass : baseInputClass;
  const textareaCls = isCenteredCard ? centeredTextareaClass : baseTextareaClass;
  const borderClass = error
    ? "border-[#C42466] bg-[#C42466]/[0.05] focus:border-[#C42466]"
    : isCenteredCard
      ? "border-transparent hover:border-navy/20 focus:border-[#D8561A]"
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
                className={`flex cursor-pointer items-center gap-2.5 rounded-md border px-3 py-2.5 text-sm transition-colors ${checked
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

  if (field.type === "tel") {
    const countrySpec = getCountryDialSpec(phoneCountryIso);

    return (
      <div>
        <FieldLabelHeader htmlFor={id} field={field} />
        <div className="flex items-stretch gap-2">
          <CountryCodeSelector
            selectedIso={countrySpec.iso}
            errorBorderClass={borderClass}
            isCenteredCard={isCenteredCard}
            onSelect={(nextIso) => onChange(`${field.name}_country`, nextIso)}
          />
          <input
            id={id}
            name={field.name}
            type="tel"
            autoComplete="tel-national"
            placeholder={countrySpec.placeholder}
            value={(value as string) ?? ""}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            onChange={(e) => {
              const formatted = formatPhoneInputForCountry(
                e.target.value,
                countrySpec.iso
              );
              onChange(field.name, formatted);
            }}
            className={`${inputCls} ${borderClass} min-w-0 flex-1`}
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
          rows={isCenteredCard ? 6 : 5}
          placeholder={field.placeholder}
          value={(value as string) ?? ""}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          onChange={(e) => onChange(field.name, e.target.value)}
          className={`${textareaCls} ${borderClass}`}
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
            className={`${inputCls} ${borderClass} appearance-none pr-10`}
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
            className={`pointer-events-none absolute right-3.5 top-1/2 mt-0.5 h-4 w-4 -translate-y-1/2 ${
              isCenteredCard ? "text-[#D8561A]" : "text-navy2/60"
            }`}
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
              : field.type === "url"
                ? "url"
                : "off"
          }
          onChange={(e) => onChange(field.name, e.target.value)}
          className={`${inputCls} ${borderClass}`}
        />
      )}

      {field.type === "textarea" &&
        field.maxLength &&
        typeof value === "string" && (
          <p
            className={`mt-1 text-right text-[11px] tabular-nums ${value.trim().length > field.maxLength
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
