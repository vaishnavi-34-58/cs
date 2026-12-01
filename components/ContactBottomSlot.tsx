"use client";

import { useState } from "react";
import { CheckCircle2, Search } from "lucide-react";
import EnquiryStatusLookup from "@/components/EnquiryStatusLookup";

import type { ApiResult, SiteContactData } from "@/lib/api";

export default function ContactBottomSlot({
  siteContact,
}: {
  siteContact?: ApiResult<SiteContactData>;
}) {
  const [refInput, setRefInput] = useState("");

  const verifiedFields =
    siteContact?.ok && siteContact.data
      ? Object.entries(siteContact.data).filter(
          ([, v]) => typeof v === "string" && v.trim().length > 0
        )
      : [];

  return (
    <div className="space-y-8">
      {/* Inline Status Prompt matching Reference */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-sm text-gray-700">
        <span className="font-semibold text-navy">Already submitted?</span>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={refInput}
            onChange={(e) => setRefInput(e.target.value)}
            placeholder="CS-ENQ-2026-0001"
            className="h-10 w-48 rounded-xl border border-gray-200 bg-white px-3.5 text-xs text-navy font-mono placeholder:text-gray-400 focus:border-magenta focus:ring-1 focus:ring-magenta/20 focus:outline-none"
          />
          <a
            href="#status"
            aria-label="Quick check status"
            className="h-10 rounded-xl border border-gray-200 bg-white px-4 text-xs font-semibold text-navy hover:bg-gray-50 transition-colors shadow-xs inline-flex items-center gap-1.5"
          >
            <Search className="h-3.5 w-3.5 text-magenta" aria-hidden="true" />
            <span>Check status</span>
          </a>
        </div>
      </div>

      {/* Verified Status Lookup Panel */}
      <div id="status" className="max-w-2xl mx-auto">
        <EnquiryStatusLookup initialReference={refInput} />
      </div>

      {/* Verified Contact Directory (only if present) */}
      {verifiedFields.length > 0 && (
        <div className="max-w-2xl mx-auto rounded-2xl border border-orange/30 bg-warm/50 p-6 shadow-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-magenta" aria-hidden="true" />
            <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-navy">
              Verified Contact Directory
            </h2>
          </div>
          <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-navy2">
            {verifiedFields.map(([k, v]) => (
              <div key={k}>
                <dt className="text-[11px] font-semibold uppercase text-muted">
                  {k.replace(/_/g, " ")}
                </dt>
                <dd className="font-medium text-navy mt-0.5">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </div>
  );
}
