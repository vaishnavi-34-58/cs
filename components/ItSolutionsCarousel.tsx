"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ServiceDetail } from "@/lib/services-data";
import { getServiceImage } from "@/lib/services-data";

/**
 * Horizontal scrollable IT Solutions showcase.
 * - Mobile (< sm): Tech Mahindra inspired card carousel with aspect-[0.85],
 *   full-bleed image, dark gradient overlay, top pill, bottom title/action, and controls below.
 * - Desktop/Tablet (>= sm): Preserved white card carousel with top image,
 *   title below, and header navigation controls.
 */
export function ItSolutionsCarousel({
  services,
  showHeader = false,
}: {
  services: readonly ServiceDetail[];
  showHeader?: boolean;
}) {
  const desktopTrackRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  function scrollDesktop(direction: -1 | 1) {
    const el = desktopTrackRef.current;
    if (!el) return;
    const step = Math.min(380, Math.max(280, Math.round(el.clientWidth * 0.72)));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  function scrollMobile(direction: -1 | 1) {
    const el = mobileTrackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-carousel-item]");
    const cardWidth = card?.offsetWidth ?? 300;
    const scrollAmount = cardWidth + 16;
    el.scrollBy({ left: direction * scrollAmount, behavior: "smooth" });
  }

  function handleHeaderArrowClick(direction: -1 | 1) {
    if (
      mobileTrackRef.current &&
      mobileTrackRef.current.offsetParent !== null
    ) {
      scrollMobile(direction);
      return;
    }
    scrollDesktop(direction);
  }

  return (
    <div id={showHeader ? "it-solutions-section" : undefined} className="relative">
      {showHeader && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-t border-navy/15 pt-5">
          <h3 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
            IT Solutions
          </h3>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleHeaderArrowClick(-1)}
              aria-label="Scroll IT solutions left"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-navy/20 bg-white text-navy transition-colors duration-200 hover:border-navy hover:bg-navy hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleHeaderArrowClick(1)}
              aria-label="Scroll IT solutions right"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-navy/20 bg-navy text-white transition-colors duration-200 hover:bg-magenta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* ============================================================
          1. MOBILE PRESENTATION (< sm):
             Tech Mahindra inspired full-bleed image card carousel
         ============================================================ */}
      <div className="sm:hidden">
        <div
          ref={mobileTrackRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-1 touch-pan-x"
          style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}
        >
          {services.map((service, index) => {
            const image = getServiceImage(service.slug);
            const indexLabel = String(index + 1).padStart(2, "0");

            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                data-carousel-item
                className="group relative isolate flex w-[82vw] max-w-[340px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-xl bg-navy p-6 text-white outline-none transition-all duration-300 hover:shadow-elevated focus-visible:ring-2 focus-visible:ring-magenta aspect-[0.85]"
              >
                {/* Full-bleed background photograph */}
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 85vw, 340px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />

                {/* Dark gradient overlay for text readability */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#061028] via-[#061028]/65 to-transparent transition-opacity duration-300 group-hover:opacity-95"
                />

                {/* Top metadata pill & arrow indicator */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/20 bg-[#061028]/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-magenta backdrop-blur-sm">
                    {indexLabel} · IT Solutions
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#061028]/70 text-white backdrop-blur-sm transition-all duration-200 group-hover:border-magenta group-hover:bg-magenta group-hover:text-white"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>

                {/* Bottom title & action link */}
                <div className="relative z-10 mt-auto pt-6">
                  <h4 className="font-heading text-xl font-bold leading-snug !text-white transition-colors duration-200 group-hover:!text-magenta">
                    {service.title}
                  </h4>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/80">
                    {service.shortSummary}
                  </p>

                  <span className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-magenta transition-all duration-200 group-hover:translate-x-1 group-hover:text-white">
                    <span>Explore capability</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Circular Prev/Next Controls below carousel when standalone */}
        {!showHeader && (
          <div className="mt-4 flex items-center justify-end gap-2 pr-1">
            <button
              type="button"
              onClick={() => scrollMobile(-1)}
              aria-label="Previous IT solution"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-navy/20 bg-white text-navy shadow-xs transition-all duration-200 hover:border-navy hover:bg-navy hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollMobile(1)}
              aria-label="Next IT solution"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-navy/20 bg-navy text-white shadow-xs transition-all duration-200 hover:bg-magenta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* ============================================================
          2. DESKTOP & TABLET PRESENTATION (>= sm):
             Preserved original desktop carousel layout
         ============================================================ */}
      <div className="hidden sm:block">
        {!showHeader && (
          <div className="mb-4 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => scrollDesktop(-1)}
              aria-label="Scroll IT solutions left"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-navy/20 bg-white text-navy transition-colors duration-200 hover:border-navy hover:bg-navy hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollDesktop(1)}
              aria-label="Scroll IT solutions right"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-navy/20 bg-navy text-white transition-colors duration-200 hover:bg-magenta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <div
          ref={desktopTrackRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 touch-pan-x"
          style={{ scrollbarWidth: "none" }}
        >
          {services.map((service) => {
            const image = getServiceImage(service.slug);
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex w-[320px] shrink-0 snap-start flex-col overflow-hidden rounded-lg border border-line/80 bg-white shadow-card outline-none transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated focus-visible:ring-2 focus-visible:ring-magenta focus-visible:ring-offset-2 lg:w-[350px]"
              >
                <div className="relative h-[205px] w-full overflow-hidden bg-navy2">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 1024px) 320px, 350px"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex min-h-[128px] flex-1 items-start justify-between gap-3 bg-white p-5 sm:p-6">
                  <div className="min-w-0">
                    <h4 className="font-heading text-lg font-semibold leading-snug text-navy transition-colors duration-200 group-hover:text-magenta sm:text-xl">
                      {service.title}
                    </h4>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-navy2/80 sm:text-[13px]">
                      {service.shortSummary}
                    </p>
                  </div>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-navy/40 transition-all duration-200 group-hover:translate-x-1 group-hover:text-magenta"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
