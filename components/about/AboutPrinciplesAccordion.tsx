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
    title: "Clear Project Planning Before Selecting Partners",
    summary:
      "Every project starts with verified goals and clear responsibilities before selecting delivery partners.",
    details:
      "We replace guesswork with clear technical planning, agreed milestone sign-offs, and well-defined roles. Delivery teams start work only after project scope, technical design, and timelines are fully agreed upon.",
  },
  {
    id: "partner-due-diligence",
    number: "02",
    tag: "Due Diligence",
    title: "Thorough Technical & Operational Partner Reviews",
    summary:
      "Delivery organizations are thoroughly reviewed based on proven project experience and team expertise.",
    details:
      "Prospective delivery partners provide verifiable client references, team size details, and hands-on experience in their field. We check leadership experience, team consistency, and technical setup before onboarding.",
  },
  {
    id: "data-hygiene",
    number: "03",
    tag: "Security & Trust",
    title: "Strict Information Security & Data Protection",
    summary:
      "No collection of sensitive data on website forms; strict data protection during delivery.",
    details:
      "Our website forms do not collect private health information, banking logins, or confidential financial records. All delivery work operates strictly inside client-approved systems, secure VPNs, and clear data protection rules.",
  },
  {
    id: "milestone-accountability",
    number: "04",
    tag: "Execution",
    title: "Milestone-Based Delivery with Post-Launch Support",
    summary:
      "Quality checks and milestone sign-offs guide delivery from start through post-launch stability.",
    details:
      "Projects progress through clear stages. Milestone sign-offs, regular demos, user acceptance testing, and prompt bug fixes ensure high quality with clear status visibility for leadership.",
  },
  {
    id: "transparent-disclosures",
    number: "05",
    tag: "Integrity",
    title: "Transparent Business Practices and Open Terms",
    summary:
      "Honest communication about how we work, our partner network, and our business structure.",
    details:
      "We clearly explain Coral Swift's services, qualified partner network, and milestone-based project management. Registration details, verified office addresses, and partnership details are openly documented.",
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
