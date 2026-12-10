"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

export type AccountabilityPanelItem = {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  cta: string;
  image: { src: string; alt: string };
};

/**
 * Full-height expandable horizontal image panels.
 * Hovering smoothly expands the active card horizontally, revealing its descriptive text,
 * while sibling cards remain visible but proportionally narrower.
 * Moving away restores the balanced 3-card layout.
 */
export function AccountabilityPanels({
  items,
}: {
  items: readonly AccountabilityPanelItem[];
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className="flex flex-col gap-1 bg-navy md:h-[460px] md:flex-row md:gap-0.5"
      onMouseLeave={() => setHoveredIndex(null)}
    >
      {items.map((item, idx) => {
        const expanded = hoveredIndex === idx;
        const siblingExpanded = hoveredIndex !== null && hoveredIndex !== idx;

        return (
          <div
            key={item.title}
            onMouseEnter={() => setHoveredIndex(idx)}
            onFocus={() => setHoveredIndex(idx)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setHoveredIndex(null);
              }
            }}
            className={`group relative isolate flex flex-col justify-end overflow-hidden bg-navy text-white transition-all duration-500 ease-in-out ${
              expanded
                ? "min-h-[300px] md:min-h-0 md:flex-[2]"
                : siblingExpanded
                  ? "min-h-[210px] md:min-h-0 md:flex-[0.75]"
                  : "min-h-[230px] md:min-h-0 md:flex-1"
            }`}
          >
            {/* Full-area interactive element for mobile tap & keyboard navigation */}
            <button
              type="button"
              aria-expanded={expanded}
              aria-label={`${expanded ? "Collapse" : "Expand"} ${item.title}`}
              onMouseEnter={() => setHoveredIndex(idx)}
              onFocus={() => setHoveredIndex(idx)}
              onClick={() =>
                setHoveredIndex((prev) => (prev === idx ? null : idx))
              }
              className="absolute inset-0 z-10 cursor-pointer bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-orange"
            />

            <Image
              src={item.image.src}
              alt={item.image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="pointer-events-none object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Subtle dark scrim for crisp white typography contrast */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                expanded
                  ? "bg-gradient-to-t from-navy/95 via-navy/60 to-navy/25"
                  : "bg-gradient-to-t from-navy/90 via-navy/40 to-navy/15"
              }`}
            />

            <div className="pointer-events-none relative z-20 p-6 sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
                {item.eyebrow}
              </p>

              <h3
                className={`mt-2 font-heading font-semibold leading-snug !text-white transition-all duration-300 ${
                  expanded ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                }`}
              >
                {item.title}
              </h3>

              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  expanded
                    ? "mt-3 max-h-60 opacity-100"
                    : "mt-0 max-h-0 opacity-0 pointer-events-none"
                }`}
              >
                <p className="max-w-md text-sm leading-relaxed text-white/85">
                  {item.description}
                </p>

                <div className="pointer-events-auto mt-5">
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-orange transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
                  >
                    <span>{item.cta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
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

