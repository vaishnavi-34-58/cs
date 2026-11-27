"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ServiceDetail } from "@/lib/services-data";
import { getServiceImage } from "@/lib/services-data";

/**
 * Editorial card strip inspired by Accenture's "What's trending" horizontal
 * card carousel with directional prev/next controls and full-bleed imagery.
 * On mobile, follows the Tech Mahindra carousel pattern (controls below, aspect-[0.85]).
 * On desktop (>= md), displays a 3-column grid with controls above.
 */
export function AdjacentCapabilitiesCarousel({
  services,
}: {
  services: readonly ServiceDetail[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollTrack(dir: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 16 : 320;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  return (
    <div>
      {/* Desktop navigation controls above carousel */}
      <div className="mb-6 hidden items-center justify-end gap-2 md:flex">
        <button
          type="button"
          onClick={() => scrollTrack(-1)}
          aria-label="Scroll adjacent capabilities left"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/20 bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => scrollTrack(1)}
          aria-label="Scroll adjacent capabilities right"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/20 bg-navy text-white transition-colors hover:bg-magenta"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-1 touch-pan-x md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:pb-0"
        style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}
      >
        {services.map((service) => {
          const img = getServiceImage(service.slug);

          return (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              data-card
              className="group relative isolate flex w-[82vw] max-w-[340px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-xl bg-navy p-6 text-white outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-orange aspect-[0.85] md:aspect-auto md:w-auto md:shrink md:rounded-none md:min-h-[340px]"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 85vw, 33vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-navy/35"
              />

              {/* Top arrow indicator */}
              <div className="relative z-10 flex items-center justify-end">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-navy/70 text-white backdrop-blur-sm transition-all duration-200 group-hover:border-orange group-hover:bg-orange group-hover:text-navy"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>

              <div className="relative z-10 mt-auto pt-6">
                <h4 className="font-heading text-xl font-bold leading-snug !text-white transition-colors duration-200 group-hover:!text-orange">
                  {service.title}
                </h4>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/80 md:text-sm">
                  {service.shortSummary}
                </p>
                <span className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-orange transition-all duration-200 group-hover:translate-x-1 group-hover:text-white">
                  <span>Explore capability</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Mobile navigation controls below carousel */}
      <div className="mt-4 flex items-center justify-end gap-2 pr-1 md:hidden">
        <button
          type="button"
          onClick={() => scrollTrack(-1)}
          aria-label="Scroll adjacent capabilities left"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-navy/20 bg-white text-navy shadow-xs transition-colors hover:border-navy hover:bg-navy hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => scrollTrack(1)}
          aria-label="Scroll adjacent capabilities right"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-navy/20 bg-navy text-white shadow-xs transition-colors hover:bg-magenta"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
