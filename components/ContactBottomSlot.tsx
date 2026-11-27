"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Search } from "lucide-react";
import EnquiryStatusLookup from "@/components/EnquiryStatusLookup";

import type { ApiResult, SiteContactData } from "@/lib/api";

export default function ContactBottomSlot({
  siteContact,
}: {
  siteContact?: ApiResult<SiteContactData>;
}) {
  const [refInput, setRefInput] = useState("");

  const dedicatedRoutes = [
    {
      title: "Project Requirement Intake",
      description: "Share IT or Non-IT project scope, timeline, and volume context.",
      href: "/project-opportunities",
      cta: "Open project enquiry form",
    },
    {
      title: "Partner Qualification Application",
      description: "Complete the multi-step capability and screening submission.",
      href: "/partnerships/apply",
      cta: "Start partner application",
    },
    {
      title: "Confidential Strategic Discussions",
      description: "Restricted leadership track for merger or integration enquiries.",
      href: "/strategic-discussions",
      cta: "Open confidential form",
    },
    {
      title: "Introductory Meeting Request",
      description: "Propose preferred date and time slots across international time zones.",
      href: "/meetings",
      cta: "Request a meeting slot",
    },
  ];

  const verifiedFields =
    siteContact?.ok && siteContact.data
      ? Object.entries(siteContact.data).filter(
          ([, v]) => typeof v === "string" && v.trim().length > 0
        )
      : [];

  return (
    <div className="space-y-10">
      {/* Inline Status Prompt matching Screenshot 2 */}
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
        <EnquiryStatusLookup />
      </div>

      {/* Dedicated routes & verified contact details cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs p-6">
          <h2 className="font-heading text-base font-bold text-navy">
            Dedicated Intake Routes
          </h2>
          <p className="mt-1 text-xs text-muted leading-relaxed">
            Choosing the right track captures the structured parameters required by the reviewing team:
          </p>
          <div className="mt-4 divide-y divide-gray-100">
            {dedicatedRoutes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className="group block py-3 first:pt-0 last:pb-0"
              >
                <h3 className="font-heading text-xs font-bold text-navy group-hover:text-magenta transition-colors">
                  {route.title}
                </h3>
                <p className="mt-0.5 text-[11.5px] text-gray-500">
                  {route.description}
                </p>
                <span className="mt-1 inline-flex items-center gap-1 text-[11.5px] font-semibold text-magenta">
                  <span>{route.cta}</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {verifiedFields.length > 0 && (
            <div className="rounded-2xl border border-orange/30 bg-warm/50 p-6 shadow-xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-magenta" aria-hidden="true" />
                <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-navy">
                  Verified Contact Directory
                </h2>
              </div>
              <dl className="mt-4 space-y-3 text-xs text-navy2">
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

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-navy">
              Direct Inquiries
            </h3>
            <p className="mt-2 text-xs text-gray-500 leading-relaxed">
              Every public enquiry receives a cryptographic reference identifier upon receipt. Our coordinator team reviews all entries under standard SLA windows.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
