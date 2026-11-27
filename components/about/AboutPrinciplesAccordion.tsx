"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

export type PrincipleItem = {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string;
  tag: string;
};

export const DEFAULT_PRINCIPLES: readonly PrincipleItem[] = [
  {
    id: "scope-governance",
    number: "01",
    tag: "Governance",
    title: "Documented Scope Governance Before Partner Allocation",
    summary:
      "Every engagement starts with validated requirements and clear operational boundaries before partner commitment.",
    details:
      "We replace ambiguous vendor matching with documented technical discovery, milestone acceptance criteria, and clear separation of responsibilities. Delivery organizations are mobilized only after scope, architecture, and timeline benchmarks are mutually confirmed.",
  },
  {
    id: "partner-due-diligence",
    number: "02",
    tag: "Due Diligence",
    title: "Disciplined Technical & Operational Due Diligence",
    summary:
      "Delivery organizations are rigorously assessed against verifiable track record and domain depth.",
    details:
      "Candidate delivery organizations must provide verifiable client references, audited scale indicators, and demonstrated competency in targeted technologies or back-office queues. We verify leadership depth, staff retention, and infrastructure capacity before onboarding.",
  },
  {
    id: "data-hygiene",
    number: "03",
    tag: "Security & Trust",
    title: "Strict Information Security & Client Access Boundaries",
    summary:
      "Zero collection of sensitive records on website forms; strict operational containment during delivery.",
    details:
      "Our website forms strictly prohibit patient health information (PHI), banking credentials, and private financial records. Engagement execution operates strictly within client-authorized security perimeters, VPNs, and role-based data hygiene standards.",
  },
  {
    id: "milestone-accountability",
    number: "04",
    tag: "Execution",
    title: "Milestone-Gated Accountability Through Hypercare",
    summary:
      "Independent QA reviews and milestone sign-offs govern delivery from inception through post-launch stability.",
    details:
      "Project solutions and operational workflows progress through structured stage gates. Milestone sign-offs, sprint demonstrations, UAT validation, and defect tracking ensure high-quality delivery with transparent executive status visibility.",
  },
  {
    id: "transparent-disclosures",
    number: "05",
    tag: "Integrity",
    title: "Transparent Commercial & Entity Disclosures",
    summary:
      "Honest communication about our operating model, partner ecosystem, and official entity status.",
    details:
      "We describe Coral Swift in terms of verified commercial focus, vetted partner networks, and milestone governance. Regulatory registration numbers, verified corporate addresses, and partner disclosures remain documented through formal business channels.",
  },
] as const;

export function AboutPrinciplesAccordion({
  principles = DEFAULT_PRINCIPLES,
  tone = "dark",
}: {
  principles?: readonly PrincipleItem[];
  tone?: "dark" | "light";
}) {
  const [openId, setOpenId] = useState<string>("");

  const isDark = tone === "dark";

  return (
    <div
      role="region"
      aria-label="Operating principles and commitments accordion"
      className="divide-y divide-white/15 border-y border-white/15"
    >
      {principles.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `principle-panel-${item.id}`;
        const buttonId = `principle-btn-${item.id}`;

        return (
          <div
            key={item.id}
            className={`transition-colors duration-200 ${
              isOpen
                ? isDark
                  ? "bg-white/[0.04]"
                  : "bg-soft/70"
                : isDark
                ? "hover:bg-white/[0.02]"
                : "hover:bg-soft/30"
            }`}
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? "" : item.id)}
              className="flex w-full items-start justify-between gap-6 py-6 text-left sm:py-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
            >
              <div className="flex items-start gap-4 sm:gap-6">
                <div>
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                      isOpen ? "text-orange" : isDark ? "text-white/50" : "text-muted"
                    }`}
                  >
                    {item.tag}
                  </span>
                  <h3
                    className={`mt-1 font-heading text-lg sm:text-xl font-bold transition-colors ${
                      isOpen
                        ? isDark
                          ? "!text-white"
                          : "text-navy"
                        : isDark
                        ? "!text-white/70 group-hover:!text-white"
                        : "text-navy2"
                    }`}
                  >
                    {item.title}
                  </h3>
                </div>
              </div>

              <span
                className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isOpen
                    ? "border-orange bg-orange text-navy"
                    : isDark
                    ? "border-white/20 text-white/70 hover:border-white/40 hover:text-white"
                    : "border-navy/20 text-navy hover:border-navy"
                }`}
                aria-hidden="true"
              >
                {isOpen ? (
                  <Minus className="h-4 w-4" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
              </span>
            </button>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="pb-7 pl-10 pr-4 sm:pl-16 sm:pr-8"
              >
                <p
                  className={`mb-3.5 text-xs sm:text-sm leading-relaxed font-medium ${
                    isDark ? "text-white/80" : "text-navy2"
                  }`}
                >
                  {item.summary}
                </p>
                <div
                  className={`border-l-2 border-orange pl-4 text-sm leading-relaxed ${
                    isDark ? "text-white/85" : "text-navy2"
                  }`}
                >
                  <p>{item.details}</p>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
