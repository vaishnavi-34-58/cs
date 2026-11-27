"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Info, X } from "lucide-react";
import { useState } from "react";

export type StageBoxProps = {
  href: string;
  image: { src: string; alt: string; position?: string };
  title: string;
  description: string;
  step: string;
  gate?: string;
  outputs?: readonly string[];
};

/**
 * Compact stage tile designed for 3x2 desktop / 2x3 tablet / 1x6 mobile grids.
 * Fixed height guarantees hover/focus/tap expansion swaps strictly within the
 * tile frame with zero layout shift, zero page jumps, and zero animations.
 */
export function StageBox({
  href,
  image,
  title,
  description,
  step,
  gate,
  outputs,
}: StageBoxProps) {
  const [hovered, setHovered] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(false);

  const showDetails = pinnedOpen || hovered;
  const gateText = gate || "Documented stage verification";
  const outputsList = outputs || [];

  return (
    <div
      className="group relative flex h-[250px] w-full min-w-0 flex-col justify-end overflow-hidden border border-white/15 bg-navy sm:h-[300px]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setHovered(false);
        }
      }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover"
        style={image.position ? { objectPosition: image.position } : undefined}
      />

      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-navy via-navy/75 to-navy/25"
      />

      {/* Always-visible compact stage header + short summary */}
      <div className="relative z-10 flex h-full flex-col justify-between p-5">
        <div className="flex items-start justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 bg-navy/90 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-orange">
            Stage {step.padStart(2, "0")}
          </span>

          <button
            type="button"
            aria-expanded={showDetails}
            aria-label={
              pinnedOpen
                ? `Hide Stage ${step} gate details`
                : `Show Stage ${step} gate details`
            }
            onClick={() => setPinnedOpen((prev) => !prev)}
            className="inline-flex items-center gap-1 border border-white/30 bg-navy/85 px-2.5 py-1 text-[11px] font-semibold text-white hover:border-orange hover:text-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange"
          >
            <Info className="h-3 w-3" aria-hidden="true" />
            <span>Gate details</span>
          </button>
        </div>

        <div>
          <h3 className="font-heading text-lg font-semibold leading-snug !text-white">
            <Link
              href={href}
              className="hover:text-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange"
            >
              {title}
            </Link>
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-white/80">
            {description}
          </p>
          <Link
            href={href}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-orange hover:text-white"
          >
            <span>Inspect stage</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Instant in-place reveal overlay (no animation, fixed tile bounds) */}
      {showDetails && (
        <div className="absolute inset-0 z-20 flex flex-col justify-between border border-orange/50 bg-navy/[0.97] p-5 text-white">
          <div>
            <div className="flex items-start justify-between gap-2 border-b border-white/15 pb-3">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-orange">
                  Stage {step.padStart(2, "0")} · Verification Gate
                </p>
                <h4 className="mt-0.5 font-heading text-base font-semibold leading-snug !text-white">
                  {title}
                </h4>
              </div>
              {pinnedOpen && (
                <button
                  type="button"
                  onClick={() => setPinnedOpen(false)}
                  aria-label={`Close Stage ${step} details`}
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-white/25 text-white hover:border-orange hover:text-orange"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <p className="mt-3 text-xs font-medium text-white">{gateText}</p>

            {outputsList.length > 0 && (
              <ul className="mt-3 space-y-1.5 text-xs text-white/80">
                {outputsList.slice(0, 3).map((out) => (
                  <li key={out} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{out}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border-t border-white/15 pt-3">
            <Link
              href={href}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange hover:text-white"
            >
              <span>Review delivery governance</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
