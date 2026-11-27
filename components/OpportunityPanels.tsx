"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

export type OpportunityPanelItem = {
  domain: string;
  title: string;
  scope: string;
  serviceSlug: string;
  image?: { src: string; alt: string };
};

const PANEL_THEMES = [
  {
    bg: "bg-navy",
    overlay: "from-[#0A1931]/85 via-[#0A1931]/50 to-[#0A1931]/20",
    accent: "text-orange",
    border: "border-white/15",
  },
  {
    bg: "bg-[#192D5E]",
    overlay: "from-[#192D5E]/85 via-[#192D5E]/50 to-[#192D5E]/20",
    accent: "text-orange",
    border: "border-white/15",
  },
  {
    bg: "bg-[#5A1F68]",
    overlay: "from-[#5A1F68]/85 via-[#5A1F68]/50 to-[#5A1F68]/20",
    accent: "text-white",
    border: "border-white/15",
  },
  {
    bg: "bg-magenta",
    overlay: "from-[#8A226F]/85 via-[#8A226F]/50 to-[#8A226F]/20",
    accent: "text-white",
    border: "border-white/15",
  },
  {
    bg: "bg-[#C24018]",
    overlay: "from-[#C24018]/85 via-[#C24018]/50 to-[#C24018]/20",
    accent: "text-white",
    border: "border-white/15",
  },
] as const;

/**
 * Vertical expandable color panels inspired by enterprise accordion columns:
 * all categories remain visible in a horizontal row on desktop; hovering (or
 * tapping on touch devices) smoothly expands the active panel via flex-grow
 * while remaining panels compress cleanly inside a fixed container height.
 */
export function OpportunityPanels({
  items,
}: {
  items: readonly OpportunityPanelItem[];
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null);

  const activeIndex = hoveredIndex ?? pinnedIndex;

  return (
    <div
      className="flex flex-col gap-3 lg:h-[430px] lg:flex-row"
      onMouseLeave={() => setHoveredIndex(null)}
    >
      {items.map((item, idx) => {
        const theme = PANEL_THEMES[idx % PANEL_THEMES.length];
        const expanded = activeIndex === idx;
        const someoneElseExpanded = activeIndex !== null && activeIndex !== idx;

        return (
          <div
            key={item.title}
            onMouseEnter={() => setHoveredIndex(idx)}
            className={`group relative flex flex-col justify-between overflow-hidden text-white transition-[flex-grow,min-height] duration-300 ease-out ${theme.bg
              } ${expanded
                ? "min-h-[250px] p-6 lg:min-h-0 lg:flex-[2.6] lg:p-8"
                : someoneElseExpanded
                  ? "min-h-[96px] p-5 lg:min-h-0 lg:flex-[0.8] lg:p-5"
                  : "min-h-[108px] p-5 lg:min-h-0 lg:flex-1 lg:p-6"
              }`}
          >
            <button
              type="button"
              aria-expanded={expanded}
              aria-label={`${expanded ? "Collapse" : "Expand"} ${item.title}`}
              onClick={() =>
                setPinnedIndex((prev) => (prev === idx ? null : idx))
              }
              className="absolute inset-0 z-10 cursor-pointer bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-orange"
            />

            {/* Background photograph with reduced overlay opacity on expansion */}
            {item.image && (
              <>
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className={`pointer-events-none object-cover transition-opacity duration-300 ${expanded ? "opacity-100" : "opacity-0"
                    }`}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${theme.overlay} transition-opacity duration-300 ${expanded ? "opacity-100" : "opacity-0"
                    }`}
                />
              </>
            )}

            {/* Top domain metadata without numerical label */}
            <div className="pointer-events-none relative z-20 flex items-center justify-end">
              <span
                className={`text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75 transition-opacity duration-200 ${someoneElseExpanded ? "lg:opacity-0" : "opacity-100"
                  }`}
              >
                {item.domain}
              </span>
            </div>

            {/* Bottom concise title + expanded scope details & CTA */}
            <div className="pointer-events-none relative z-20 mt-auto pt-4">
              <h3
                className={`font-heading font-semibold leading-snug !text-white transition-all duration-200 ${expanded
                    ? "text-xl sm:text-2xl"
                    : someoneElseExpanded
                      ? "text-base lg:text-sm"
                      : "text-lg"
                  }`}
              >
                {item.title}
              </h3>

              <div
                className={`overflow-hidden transition-all duration-300 ${expanded
                    ? "mt-3 max-h-56 opacity-100"
                    : "mt-0 max-h-0 opacity-0"
                  }`}
              >
                <p className="max-w-md text-sm leading-relaxed text-white/90">
                  {item.scope}
                </p>

                <div
                  className={`pointer-events-auto mt-5 flex flex-wrap items-center gap-4 border-t pt-4 ${theme.border}`}
                >
                  <Link
                    href={`/services/${item.serviceSlug}`}
                    className="inline-flex min-h-[38px] items-center gap-2 bg-white px-4 py-2 text-xs font-semibold text-navy transition-colors hover:bg-warm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Explore capability</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/project-opportunities?category=${encodeURIComponent(
                      item.serviceSlug === "erp-solutions"
                        ? "erp_implementation"
                        : item.serviceSlug === "web-applications-and-business-portals"
                          ? "web_app_development"
                          : item.serviceSlug === "medical-coding-and-billing"
                            ? "medical_coding_billing"
                            : item.serviceSlug === "banking-kyc-operations"
                              ? "banking_kyc"
                              : "document_processing"
                    )}`}
                    className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-white/90 hover:text-white"
                  >
                    <span>Submit scope</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
