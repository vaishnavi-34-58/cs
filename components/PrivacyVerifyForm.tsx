"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Clock } from "lucide-react";
import {
  API_BASE_URL,
  type ApiErrorResponse,
  type ApiSuccess,
} from "@/lib/api";
import {
  buildPrivacyVerifyPayload,
  parseBackendFormError,
  validatePrivacyVerifyToken,
} from "@/lib/forms";

export default function PrivacyVerifyForm({
  initialToken = "",
  endpointOverride,
  requestTimeoutMs = 20_000,
}: {
  initialToken?: string;
  endpointOverride?: string;
  requestTimeoutMs?: number;
}) {
  const [token, setToken] = useState(initialToken);
  const [fieldError, setFieldError] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<{
    message: string;
    data: Record<string, string>;
  } | null>(null);
  const submitLock = useRef(false);

  useEffect(() => {
    if (initialToken && !token) {
      setToken(initialToken);
    }
  }, [initialToken, token]);

  async function handleVerify(event: React.FormEvent) {
    event.preventDefault();
    if (submitLock.current) return;

    const validationError = validatePrivacyVerifyToken(token);
    setFieldError(validationError ?? "");
    setErrorMessage("");
    if (validationError) return;

    submitLock.current = true;
    setSubmitting(true);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), requestTimeoutMs);

    try {
      const isLocalhost =
        typeof window !== "undefined" &&
        (window.location.hostname === "localhost" ||
          window.location.hostname === "127.0.0.1");
      const targetUrl =
        endpointOverride ??
        (isLocalhost
          ? "/api/v1/privacy/requests/verify"
          : `${API_BASE_URL}/api/v1/privacy/requests/verify`);
      const res = await fetch(targetUrl, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(buildPrivacyVerifyPayload(token)),
        signal: controller.signal,
      });

      const body = (await res.json().catch(() => null)) as
        | ApiSuccess<Record<string, string>>
        | ApiErrorResponse
        | null;

      if (!res.ok || !body || ("success" in body && body.success === false)) {
        const parsed = parseBackendFormError("privacy-request", body, res.status);
        setErrorMessage(parsed.summaryMessage);
        return;
      }

      const okBody = body as ApiSuccess<Record<string, string>>;
      setConfirmed({
        message:
          okBody.message || "Your privacy request email has been confirmed.",
        data:
          okBody.data && typeof okBody.data === "object" ? okBody.data : {},
      });
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        setErrorMessage(
          "Verification timed out while waiting for the server. Please try again."
        );
      } else {
        setErrorMessage(
          "Unable to reach the Coral Swift verification service directly from your browser. Check your connection or backend CORS configuration."
        );
      }
    } finally {
      clearTimeout(timer);
      setSubmitting(false);
      submitLock.current = false;
    }
  }

  if (confirmed) {
    const entries = Object.entries(confirmed.data).filter(
      ([, v]) => typeof v === "string" && v.trim().length > 0
    );
    return (
      <div
        role="status"
        className="border-t-2 border-magenta bg-warm/60"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-magenta"
              aria-hidden="true"
            />
            <div className="w-full space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-magenta">
                Verification Complete
              </p>
              <h2 className="font-heading text-xl font-bold text-navy">
                Privacy request confirmed
              </h2>
              <p className="text-sm leading-relaxed text-navy2">
                {confirmed.message}
              </p>
              {entries.length > 0 && (
                <dl className="grid gap-3 rounded-sm border border-line bg-white p-4 text-sm sm:grid-cols-2">
                  {entries.map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                        {k.replace(/_/g, " ")}
                      </dt>
                      <dd className="mt-0.5 font-mono font-semibold text-navy">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              <p className="text-xs text-muted">
                This single-use verification token is now consumed. Return to{" "}
                <Link href="/privacy" className="font-semibold text-magenta underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleVerify}
      noValidate
      className="border border-line bg-white shadow-card"
    >

      <div className="border-b border-line bg-soft/60 px-6 py-6 sm:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-magenta">
          Single-Use Token Verification
        </p>
        <h2 className="mt-2 font-heading text-xl font-semibold text-navy">
          Confirm data subject request
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-navy2">
          Paste or verify the single-use confirmation token sent to your email
          address after submitting a privacy request.
        </p>
      </div>

      <div className="p-6 sm:p-8">
        <div>
          <label
            htmlFor="privacy-verify-token"
            className="block text-[13px] font-semibold text-navy"
          >
            Verification token <span className="text-magenta">*</span>
          </label>
          <input
            id="privacy-verify-token"
            name="token"
            type="text"
            autoComplete="off"
            value={token}
            onChange={(e) => {
              setToken(e.target.value);
              if (fieldError) setFieldError("");
              if (errorMessage) setErrorMessage("");
            }}
            placeholder="Paste 10–200 character single-use token"
            aria-invalid={Boolean(fieldError)}
            aria-describedby={fieldError ? "privacy-verify-token-err" : undefined}
            className={`mt-2 h-12 w-full rounded-sm border bg-white px-3.5 font-mono text-sm text-navy placeholder:font-sans placeholder:text-muted focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15 ${
              fieldError ? "border-magenta bg-magenta/[0.03]" : "border-navy/25"
            }`}
          />
          {fieldError && (
            <p
              id="privacy-verify-token-err"
              className="mt-1.5 text-xs font-semibold text-magenta"
            >
              {fieldError}
            </p>
          )}
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 border-l-2 border-magenta bg-magenta/5 px-3.5 py-3 text-xs font-medium text-magenta"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <Link
            href="/privacy#privacy-request"
            className="text-xs font-semibold text-navy2 underline hover:text-navy"
          >
            Submit a new privacy request
          </Link>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex h-12 items-center gap-2 rounded-sm bg-navy px-6 text-sm font-semibold text-white hover:bg-navy2 disabled:opacity-65"
          >
            {submitting && <Clock className="h-4 w-4" aria-hidden="true" />}
            <span>{submitting ? "Verifying…" : "Verify privacy request"}</span>
          </button>
        </div>
      </div>
    </form>
  );
}
