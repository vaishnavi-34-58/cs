"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  RotateCcw,
  Search,
  KeyRound,
  FileText,
  Shield,
  ArrowRight,
} from "lucide-react";
import type { ApiErrorResponse, ApiSuccess, EnquiryStatusOut } from "@/lib/api";

const CLIENT_TIMEOUT_MS = 20_000;

const ENQUIRY_TYPE_LABELS: Record<string, string> = {
  general: "General Enquiry",
  project: "Project Enquiry",
  partner: "Partner Application",
  strategic: "Strategic Discussion",
  meeting: "Meeting Request",
};

function formatSubmittedTimestamp(iso: string): string {
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return iso;
  return `${dt.toLocaleString("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })} UTC`;
}

function getStatusBadgeStyle(status: string) {
  const lower = status.toLowerCase();
  if (/approv|complet|confirm|resolv|accept/.test(lower)) {
    return "bg-emerald-50 text-emerald-800 border-emerald-300";
  }
  if (/review|assess|progress|under_review|screen/.test(lower)) {
    return "bg-amber-50 text-amber-900 border-amber-300";
  }
  if (/declin|reject|closed/.test(lower)) {
    return "bg-rose-50 text-rose-800 border-rose-300";
  }
  return "bg-blue-50 text-blue-900 border-blue-200";
}

export default function EnquiryStatusLookup({
  requestTimeoutMs = CLIENT_TIMEOUT_MS,
}: {
  requestTimeoutMs?: number;
}) {
  const [referenceNumber, setReferenceNumber] = useState("");
  const [lookupToken, setLookupToken] = useState("");
  const [showToken, setShowToken] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<EnquiryStatusOut | null>(null);

  async function handleLookup(event: React.FormEvent) {
    event.preventDefault();
    if (loading) return;

    const ref = referenceNumber.trim();
    const token = lookupToken.trim();

    if (!ref || !token) {
      setError("Enter both your reference number and lookup token.");
      setResult(null);
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), requestTimeoutMs);

    try {
      const res = await fetch(
        `/api/enquiries/${encodeURIComponent(ref)}/status`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            "X-Lookup-Token": token,
          },
          signal: controller.signal,
        }
      );

      const json = (await res.json().catch(() => null)) as
        | ApiSuccess<EnquiryStatusOut>
        | ApiErrorResponse
        | null;

      if (res.status === 429) {
        const msg =
          json && "message" in json && json.message
            ? `${json.message} Wait a moment before retrying.`
            : "Too many status lookup attempts. Please wait a moment and try again.";
        setError(msg);
        return;
      }

      if (!res.ok || !json || !json.success || !json.data) {
        const msg =
          json && "message" in json && json.message
            ? json.message
            : `Lookup failed (HTTP ${res.status}).`;
        setError(msg);
        return;
      }

      setResult(json.data);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        setError("Status check timed out waiting for the server. Please try again.");
      } else {
        setError("Network error checking enquiry status. Try again.");
      }
    } finally {
      clearTimeout(timer);
      setLoading(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white shadow-card transition-shadow duration-300 hover:shadow-elevated">
      {/* Virtusa-inspired Enterprise Accent Header */}
      <div className="border-b border-line bg-gradient-to-r from-[#061028] to-[#111936] px-6 py-5 text-white">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-orange" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-orange">
            Submission Tracking
          </p>
        </div>
        <h2 className="mt-2 font-heading text-xl font-bold tracking-tight !text-white">
          Enquiry status lookup
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-white/75">
          Verify current review stage, assigned coordinator, and timestamp using your
          official reference identifier and confidential security token.
        </p>
      </div>

      <form onSubmit={handleLookup} noValidate className="space-y-5 p-6">
        {/* Reference Number Field */}
        <div>
          <label
            htmlFor="lookup-ref"
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-navy"
          >
            <Search className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
            <span>Reference number</span>
            <span className="text-magenta">*</span>
          </label>
          <div className="relative mt-2">
            <input
              id="lookup-ref"
              type="text"
              autoComplete="off"
              value={referenceNumber}
              onChange={(e) => {
                setReferenceNumber(e.target.value);
                if (error) setError("");
              }}
              placeholder="e.g., CS-ENQ-2026-0001"
              className="h-12 w-full rounded-lg border border-navy/20 bg-white px-3.5 font-mono text-sm text-navy placeholder:text-muted/70 transition-all duration-200 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
            />
          </div>
          <p className="mt-1.5 text-[11px] text-muted">
            Issued upon form completion for all scoped requirements, partner applications, and meeting requests.
          </p>
        </div>

        {/* Lookup Token Field */}
        <div>
          <label
            htmlFor="lookup-token"
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-navy"
          >
            <KeyRound className="h-3.5 w-3.5 text-magenta" aria-hidden="true" />
            <span>Lookup token</span>
            <span className="text-magenta">*</span>
          </label>
          <div className="relative mt-2">
            <input
              id="lookup-token"
              type={showToken ? "text" : "password"}
              autoComplete="off"
              value={lookupToken}
              onChange={(e) => {
                setLookupToken(e.target.value);
                if (error) setError("");
              }}
              placeholder="Enter lookup token returned on submission"
              className="h-12 w-full rounded-lg border border-navy/20 bg-white px-3.5 pr-11 font-mono text-sm text-navy placeholder:text-muted/70 transition-all duration-200 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
            />
            <button
              type="button"
              onClick={() => setShowToken((prev) => !prev)}
              aria-pressed={showToken}
              aria-label={showToken ? "Hide token value" : "Show token value"}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted transition-colors hover:bg-soft hover:text-navy focus:outline-none focus:ring-2 focus:ring-navy/20"
            >
              {showToken ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
          <p className="mt-1.5 text-[11px] text-muted">
            Confidential 32-character authentication string shown on your confirmation screen.
          </p>
        </div>

        {/* Error Alert Banner */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-lg border border-magenta/30 bg-magenta/5 p-3.5 text-xs font-medium text-magenta"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-magenta" aria-hidden="true" />
            <div className="leading-relaxed">{error}</div>
          </div>
        )}

        {/* Rich Interactive Status Result State */}
        {result && (
          <div
            role="status"
            className="rounded-xl border border-navy/15 bg-[#F9FBFC] p-5 shadow-xs transition-all duration-300"
          >
            {/* Header Status & Badge */}
            <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
              <div className="flex items-center gap-2 font-semibold text-navy">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span className="text-xs uppercase tracking-wide">Status retrieved</span>
              </div>
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${getStatusBadgeStyle(
                  result.status
                )}`}
              >
                {result.status}
              </span>
            </div>

            {/* 3-Stage Visual Pipeline */}
            <div className="mt-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                Intake Stage Progression
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2 text-center text-[11px] font-semibold uppercase tracking-wider">
                {(() => {
                  const lower = result.status.toLowerCase();
                  const step = /approv|complet|confirm|schedul|resolv|clos|accept|reject|declin/.test(
                    lower
                  )
                    ? 3
                    : /review|assess|triage|pending|screen|progress|under_review/.test(lower)
                      ? 2
                      : 1;
                  return [
                    { n: 1, label: "Received", desc: "Logged in queue" },
                    { n: 2, label: "Review", desc: "Scope analysis" },
                    { n: 3, label: "Disposition", desc: "Direct response" },
                  ].map((stage) => {
                    const active = stage.n <= step;
                    const isCurrent = stage.n === step;
                    return (
                      <div key={stage.n} className="flex flex-col items-center">
                        <div
                          className={`h-1.5 w-full rounded-full transition-colors duration-300 ${
                            active ? "bg-orange" : "bg-navy/15"
                          }`}
                        />
                        <span
                          className={`mt-2 font-mono text-[11px] font-bold ${
                            isCurrent
                              ? "text-orange"
                              : active
                              ? "text-navy"
                              : "text-muted"
                          }`}
                        >
                          {stage.label}
                        </span>
                        <span className="hidden text-[10px] text-muted sm:inline">
                          {stage.desc}
                        </span>
                      </div>
                    );
                  });
                })()}
              </div>
            </div>

            {/* Structured Metadata Definition List */}
            <dl className="mt-4 space-y-2 border-t border-line pt-3.5 text-xs text-navy2">
              <div className="flex items-center justify-between gap-2">
                <dt className="flex items-center gap-1.5 text-muted">
                  <FileText className="h-3.5 w-3.5 text-navy/60" aria-hidden="true" />
                  <span>Reference</span>
                </dt>
                <dd className="font-mono font-bold text-navy">
                  {result.reference_number}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted">Enquiry Classification</dt>
                <dd className="font-semibold text-navy">
                  {ENQUIRY_TYPE_LABELS[result.enquiry_type] ?? result.enquiry_type}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted">Review Posture</dt>
                <dd className="font-semibold text-magenta">
                  {result.status}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="flex items-center gap-1.5 text-muted">
                  <Clock className="h-3.5 w-3.5 text-navy/60" aria-hidden="true" />
                  <span>Submission Timestamp</span>
                </dt>
                <dd className="text-right font-medium text-navy" title={result.submitted_at}>
                  {formatSubmittedTimestamp(result.submitted_at)}
                </dd>
              </div>
            </dl>

            {/* Security Assurance & Reset Action */}
            <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-[11px]">
              <div className="flex items-center gap-1 text-muted">
                <Shield className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>Verified by Coral Swift Operating Core</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setError("");
                }}
                className="inline-flex items-center gap-1 font-semibold text-navy transition-colors hover:text-magenta focus:outline-none"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Clear result</span>
              </button>
            </div>
          </div>
        )}

        {/* Submit Action Button */}
        <button
          type="submit"
          disabled={loading}
          className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-navy px-5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-magenta hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta"
        >
          {loading ? (
            <Clock className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Search className="h-4 w-4 transition-transform group-hover:scale-110" aria-hidden="true" />
          )}
          <span>{loading ? "Checking status…" : "Check status"}</span>
          {!loading && (
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          )}
        </button>
      </form>
    </div>
  );
}
