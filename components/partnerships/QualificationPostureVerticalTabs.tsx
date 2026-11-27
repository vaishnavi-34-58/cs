"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export type QualificationTrack = {
  key: string;
  index: string; // e.g. "01"
  tag: string; // e.g. "Executive Track"
  title: string;
  shortSummary: string;
  supportingLabel: string;
  href: string;
  cta: string;
  matrix: {
    profile: string;
    governance: string;
    reviewFocus: string;
  };
};

export const DEFAULT_QUALIFICATION_TRACKS: readonly QualificationTrack[] = [
  {
    key: "strategic_merger_integration",
    index: "01",
    tag: "Executive Track",
    title: "Strategic merger / integration",
    shortSummary: "Confidential executive review for structural alignment.",
    supportingLabel: "CONFIDENTIAL EXECUTIVE REVIEW",
    href: "/strategic-discussions",
    cta: "Start a confidential discussion",
    matrix: {
      profile:
        "Established IT or operational firms exploring structural alignment, international scale, or strategic integration.",
      governance:
        "Restricted executive leadership review under formal mutual NDA, legal diligence, and financial verification.",
      reviewFocus:
        "Leadership alignment, market footprint compatibility, operational depth, and corporate governance posture.",
    },
  },
  {
    key: "direct_project_engagement",
    index: "02",
    tag: "Direct Track",
    title: "Direct project engagement",
    shortSummary: "Direct delivery allocation for established partners.",
    supportingLabel: "PROPOSED CRITERIA APPLY",
    href: "/partnerships/apply",
    cta: "Apply for direct engagement",
    matrix: {
      profile:
        "Financially established delivery partners ready to assume end-to-end milestone accountability on allocated client programs.",
      governance:
        "Proposed criteria apply: 3+ operating years, 50+ personnel, and INR 2 crore turnover benchmark.",
      reviewFocus:
        "Audited scale indicators, two client references, dedicated capacity, and infrastructure/security readiness.",
    },
  },
  {
    key: "vendor_subcontracting",
    index: "03",
    tag: "Specialized Track",
    title: "Vendor / subcontracting",
    shortSummary: "Scoped package allocation for specialized domain teams.",
    supportingLabel: "DOMAIN & SLA APPROVAL",
    href: "/partnerships/apply",
    cta: "Apply as a vendor partner",
    matrix: {
      profile:
        "Specialized domain teams and operational delivery units seeking scoped package allocations under SLA discipline.",
      governance:
        "Scoped commercial subcontracting subject to technical capability validation and operational SLA sign-off.",
      reviewFocus:
        "Technical depth in targeted stacks or back-office queues, turnaround consistency, and QA controls.",
    },
  },
] as const;

export function QualificationPostureVerticalTabs({
  tracks = DEFAULT_QUALIFICATION_TRACKS,
}: {
  tracks?: readonly QualificationTrack[];
}) {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const activeTrack = tracks[selectedIndex] ?? tracks[0];

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
  }, [tracks.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev + 1) % tracks.length);
  }, [tracks.length]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, index: number) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        setSelectedIndex((index + 1) % tracks.length);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        setSelectedIndex((index - 1 + tracks.length) % tracks.length);
      } else if (e.key === "Home") {
        e.preventDefault();
        setSelectedIndex(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setSelectedIndex(tracks.length - 1);
      }
    },
    [tracks.length]
  );

  return (
    <section
      id="compare-posture"
      aria-label="Compare qualification posture across tracks"
      className="bg-white text-navy"
    >
      <div className="shell py-10 sm:py-12 lg:py-14">
        {/* Two-Column Balanced Layout: Left Tracks (~40%) + Right Details Panel (~60%) */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* LEFT SIDE: Minimal vertical tracks on light background */}
          <div
            aria-label="Partnership qualification tracks"
            className="flex flex-col justify-between border-y border-navy/15 lg:col-span-5"
          >
            {tracks.map((track, idx) => {
              const isSelected = idx === selectedIndex;
              const tabId = `track-tab-${track.key}`;
              const panelId = `track-panel-${track.key}`;

              return (
                <div
                  key={track.key}
                  className="border-b border-navy/15 last:border-b-0"
                >
                  <button
                    id={tabId}
                    type="button"
                    aria-pressed={isSelected}
                    aria-controls={panelId}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onFocus={() => setSelectedIndex(idx)}
                    onClick={() => setSelectedIndex(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={`group relative flex w-full items-start gap-4 py-7 sm:py-8 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange cursor-pointer ${
                      isSelected ? "opacity-100" : "opacity-60 hover:opacity-90"
                    }`}
                  >
                    {/* Content Block */}
                    <div className="pl-5 sm:pl-6 w-full">
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors duration-200 ${
                            isSelected
                              ? "text-orange"
                              : "text-navy/50 group-hover:text-navy/70"
                          }`}
                        >
                          {track.tag}
                        </span>
                      </div>

                      {/* Main Title */}
                      <h3
                        className={`mt-2 font-heading text-xl sm:text-2xl font-bold transition-colors duration-200 ${
                          isSelected
                            ? "text-navy"
                            : "text-navy/40 group-hover:text-navy/70"
                        }`}
                      >
                        {track.title}
                      </h3>

                      {/* Short Summary */}
                      <p
                        className={`mt-1.5 text-xs sm:text-sm leading-relaxed transition-colors duration-200 ${
                          isSelected
                            ? "text-navy2"
                            : "text-navy/40 group-hover:text-navy/60"
                        }`}
                      >
                        {track.shortSummary}
                      </p>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* RIGHT SIDE: Qualification details panel on clean page background */}
          <div className="lg:col-span-7">
            <div
              id={`track-panel-${activeTrack.key}`}
              role="region"
              aria-live="polite"
              aria-labelledby={`track-tab-${activeTrack.key}`}
              className="flex min-h-[440px] lg:min-h-[460px] h-full flex-col justify-between overflow-hidden rounded-2xl border border-navy/15 bg-[#FAFBFD] p-6 sm:p-8 shadow-sm transition-all duration-300"
            >
              {/* Top Controls Row */}
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous qualification track"
                  className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-navy/20 bg-white text-navy shadow-xs transition-colors duration-200 hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next qualification track"
                  className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-navy bg-navy text-white shadow-xs transition-colors duration-200 hover:border-orange hover:bg-orange hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Center Content: Title & 2 Supporting Information Blocks */}
              <div className="my-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange">
                  {activeTrack.supportingLabel}
                </span>

                <h3 className="mt-1.5 font-heading text-2xl sm:text-3xl font-bold text-navy">
                  {activeTrack.title}
                </h3>

                {/* Two Supporting Information Blocks: Intended Profile & Governance */}
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-navy/10 bg-white p-5 shadow-xs">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
                      Intended Profile
                    </p>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-navy2">
                      {activeTrack.matrix.profile}
                    </p>
                  </div>

                  <div className="rounded-xl border border-navy/10 bg-white p-5 shadow-xs">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-magenta">
                      Qualification &amp; Governance
                    </p>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-navy2">
                      {activeTrack.matrix.governance}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Row: Action Button */}
              <div className="flex justify-end border-t border-navy/10 pt-5 mt-2">
                <Link
                  href={activeTrack.href}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-orange px-5 py-2.5 text-xs sm:text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
                >
                  <span>{activeTrack.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
