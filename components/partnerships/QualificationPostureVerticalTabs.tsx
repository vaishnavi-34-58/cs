"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { ArrowRight } from "lucide-react";
import { IMAGES } from "@/lib/images";

export type QualificationTrack = {
  key: string;
  index: string;
  tag?: string;
  title: string;
  shortSummary: string;
  detailsParagraph: string;
  supportingLabel: string;
  href: string;
  cta: string;
  image: {
    src: string;
    alt: string;
  };
};

export const DEFAULT_QUALIFICATION_TRACKS: readonly QualificationTrack[] = [
  {
    key: "direct_project_engagement",
    index: "01",
    tag: "",
    title: "Direct Project Delivery",
    shortSummary: "End-to-end delivery coordination for established teams.",
    detailsParagraph:
      "Built for financially established delivery organizations ready to execute complete client engagements from scoping through handover. Standard criteria apply: 3+ operating years, 50+ staff, and an INR 2 crore annual revenue benchmark.",
    supportingLabel: "",
    href: "/collaborate/apply?pathway=direct_project_engagement",
    cta: "Collaborate on direct delivery",
    image: {
      src: IMAGES.partnershipDirect.src,
      alt: IMAGES.partnershipDirect.alt,
    },
  },
  {
    key: "vendor_subcontracting",
    index: "02",
    tag: "",
    title: "Vendor / Specialist Collaboration",
    shortSummary: "Focused project modules for specialized delivery teams.",
    detailsParagraph:
      "Suited to specialized technical teams and operational units executing focused project modules with clear service standards. Engagements operate under structured service agreements based on technical capability review and agreed service levels.",
    supportingLabel: "",
    href: "/collaborate/apply?pathway=vendor_subcontracting",
    cta: "Collaborate with us",
    image: {
      src: IMAGES.partnershipVendor.src,
      alt: IMAGES.partnershipVendor.alt,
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

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, index: number) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((index + 1) % tracks.length);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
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
      id="criteria"
      aria-label="Collaboration models"
      className="scroll-mt-24 border-y border-navy/10 bg-[#FAF9F6] pt-5 pb-12 sm:pt-7 sm:pb-14 lg:pt-8 lg:pb-16 text-navy"
    >
      <div className="shell max-w-7xl mx-auto">
        {/* Horizontal Two-Model Selector */}
        <div
          role="tablist"
          aria-label="Collaboration models"
          className="grid grid-cols-1 border-b border-navy/15 sm:grid-cols-2"
        >
          {tracks.map((track, idx) => {
            const isSelected = idx === selectedIndex;
            const tabId = `track-tab-${track.key}`;
            const panelId = `track-panel-${track.key}`;

            return (
              <button
                key={track.key}
                id={tabId}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={panelId}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedIndex(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`relative border-b-2 px-2 py-4 text-left sm:text-center transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange sm:px-4 sm:py-5 ${
                  isSelected
                    ? "border-orange text-navy"
                    : "border-transparent text-navy/80 hover:text-navy"
                }`}
              >
                <span
                  className={`block font-heading text-[17px] tracking-tight sm:text-[18px] lg:text-[20px] ${
                    isSelected ? "font-bold text-navy" : "font-semibold text-navy/80"
                  }`}
                >
                  {track.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Pathway Two-Column Content */}
        <div
          id={`track-panel-${activeTrack.key}`}
          role="tabpanel"
          aria-labelledby={`track-tab-${activeTrack.key}`}
          className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-12 lg:items-center lg:gap-12"
        >
          {/* Left Column: Heading, Intro, Cohesive Paragraph & CTA */}
          <div className="lg:col-span-6">
            {activeTrack.supportingLabel && (
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-orange">
                {activeTrack.supportingLabel}
              </p>
            )}

            <h3 className="font-heading text-2xl font-bold leading-snug tracking-tight text-navy sm:text-3xl lg:text-[34px]">
              {activeTrack.title}
            </h3>

            <p className="mt-3 text-base font-medium leading-relaxed text-navy sm:text-lg">
              {activeTrack.shortSummary}
            </p>

            <p className="mt-4 max-w-xl text-sm leading-[1.75] text-navy2 sm:text-[15.5px]">
              {activeTrack.detailsParagraph}
            </p>

            <div className="mt-8">
              <Link
                href={activeTrack.href}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-orange px-7 py-2.5 text-sm font-semibold text-navy transition-colors duration-200 hover:bg-navy hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
              >
                <span>{activeTrack.cta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column: Supporting Photograph */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-navy/10 bg-navy/5">
              <Image
                key={activeTrack.key}
                src={activeTrack.image.src}
                alt={activeTrack.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
