"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Globe,
  Layers,
  Layout,
  RefreshCw,
  Shield,
  ShieldCheck,
} from "lucide-react";
import type { ServiceDetail } from "@/lib/services-data";

/**
 * Enterprise IT & Technology Solutions horizontal card carousel:
 * - Continuous, smooth, slow auto-scrolling with floating accumulator.
 * - Arrow navigation controls (Prev/Next) work immediately with smooth scroll and boundary wrap.
 * - Hover-to-pause and pointer interaction detection.
 * - Equal-sized rectangular white cards with subtle borders.
 * - Line icons with soft container and subtle accents.
 * - Subtle bottom-right diagonal hatched watermark pattern.
 * - No decorative numbering.
 */

function getServiceIcon(slug: string) {
  switch (slug) {
    case "erp-solutions":
      return <Globe className="h-6 w-6" strokeWidth={1.75} />;
    case "web-applications-and-business-portals":
      return <Layout className="h-6 w-6" strokeWidth={1.75} />;
    case "custom-software-development":
      return <Shield className="h-6 w-6" strokeWidth={1.75} />;
    case "cloud-and-infrastructure":
      return <Layers className="h-6 w-6" strokeWidth={1.75} />;
    case "digital-transformation":
      return <RefreshCw className="h-6 w-6" strokeWidth={1.75} />;
    case "software-testing-and-maintenance":
    default:
      return <ShieldCheck className="h-6 w-6" strokeWidth={1.75} />;
  }
}

export function ItSolutionsAutoCarousel({
  services,
  heading,
}: {
  services: readonly ServiceDetail[];
  heading?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);
  const isInteractingRef = useRef(false);
  const isManualScrollingRef = useRef(false);
  const manualTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const scrollPosRef = useRef<number>(0);

  // Triple the array to enable seamless, infinite looping
  const loopedServices = [...services, ...services, ...services];

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Initial position: center in the middle set for seamless bidirectional scrolling
    const singleSetWidth = el.scrollWidth / 3;
    if (el.scrollLeft === 0 && singleSetWidth > 0) {
      el.scrollLeft = singleSetWidth;
    }
    scrollPosRef.current = el.scrollLeft;

    // Window listener to reset interaction state if pointer released anywhere outside
    const handleGlobalPointerUp = () => {
      isInteractingRef.current = false;
    };
    window.addEventListener("pointerup", handleGlobalPointerUp);
    window.addEventListener("mouseup", handleGlobalPointerUp);

    if (prefersReducedMotion) {
      return () => {
        window.removeEventListener("pointerup", handleGlobalPointerUp);
        window.removeEventListener("mouseup", handleGlobalPointerUp);
      };
    }

    let animationId: number;
    let lastTime = performance.now();
    // Gentle, continuous auto-scroll speed: 16 pixels per second
    const speedPxPerSec = 16;

    const tick = (now: number) => {
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (
        el &&
        !isPausedRef.current &&
        !isInteractingRef.current &&
        !isManualScrollingRef.current
      ) {
        const singleSet = el.scrollWidth / 3;
        if (singleSet > 0) {
          // If el.scrollLeft was altered externally (e.g. native swipe), resync accumulator
          if (Math.abs(scrollPosRef.current - el.scrollLeft) > 8) {
            scrollPosRef.current = el.scrollLeft;
          }

          scrollPosRef.current += speedPxPerSec * delta;

          // Seamless infinite wrap
          if (scrollPosRef.current >= singleSet * 2) {
            scrollPosRef.current -= singleSet;
            el.scrollLeft = scrollPosRef.current;
          } else if (scrollPosRef.current <= 0) {
            scrollPosRef.current += singleSet;
            el.scrollLeft = scrollPosRef.current;
          } else {
            el.scrollLeft = scrollPosRef.current;
          }
        }
      } else if (el && (isPausedRef.current || isInteractingRef.current)) {
        // Keep accumulator in sync while paused or dragged
        scrollPosRef.current = el.scrollLeft;
      }

      animationId = requestAnimationFrame(tick);
    };

    animationId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("pointerup", handleGlobalPointerUp);
      window.removeEventListener("mouseup", handleGlobalPointerUp);
      if (manualTimeoutRef.current) {
        clearTimeout(manualTimeoutRef.current);
      }
    };
  }, [services]);

  const handleManualScroll = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;

    // Pause auto-scroll during manual scroll animation
    isManualScrollingRef.current = true;
    if (manualTimeoutRef.current) {
      clearTimeout(manualTimeoutRef.current);
    }

    const singleSet = el.scrollWidth / 3;
    const card = el.querySelector<HTMLElement>("[data-it-card]");
    const step = card ? card.offsetWidth + 24 : 340;

    // Check boundary wrap before animating
    if (direction === -1 && el.scrollLeft <= singleSet * 0.5) {
      el.scrollLeft += singleSet;
      scrollPosRef.current = el.scrollLeft;
    } else if (direction === 1 && el.scrollLeft >= singleSet * 1.8) {
      el.scrollLeft -= singleSet;
      scrollPosRef.current = el.scrollLeft;
    }

    el.scrollBy({ left: direction * step, behavior: "smooth" });

    // Allow smooth scroll animation to finish, then sync position and resume auto-scroll
    manualTimeoutRef.current = setTimeout(() => {
      if (el) {
        scrollPosRef.current = el.scrollLeft;
      }
      isManualScrollingRef.current = false;
    }, 700);
  };

  return (
    <div className="relative w-full min-w-0 overflow-hidden">
      {/* Top Header / Controls: Heading left, Circular Prev/Next Arrow Buttons right */}
      <div
        className={
          heading
            ? "mb-6 flex items-center justify-between gap-4 border-b border-line pb-5 sm:mb-8"
            : "mb-4 flex items-center justify-end"
        }
      >
        {heading && (
          <h2 className="font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {heading}
          </h2>
        )}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleManualScroll(-1)}
            onPointerEnter={() => {
              isPausedRef.current = true;
            }}
            onPointerLeave={() => {
              isPausedRef.current = false;
            }}
            aria-label="Previous IT solution"
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-navy/20 bg-white text-navy shadow-xs transition-colors duration-200 hover:border-navy hover:bg-navy hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-magenta cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => handleManualScroll(1)}
            onPointerEnter={() => {
              isPausedRef.current = true;
            }}
            onPointerLeave={() => {
              isPausedRef.current = false;
            }}
            aria-label="Next IT solution"
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-navy bg-navy text-white shadow-xs transition-colors duration-200 hover:border-magenta hover:bg-magenta focus-visible:outline focus-visible:outline-2 focus-visible:outline-magenta cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel Track with Edge Peek */}
      <div
        ref={trackRef}
        onPointerEnter={() => {
          isPausedRef.current = true;
        }}
        onPointerLeave={() => {
          isPausedRef.current = false;
        }}
        onPointerDown={() => {
          isInteractingRef.current = true;
        }}
        onPointerUp={() => {
          isInteractingRef.current = false;
        }}
        className="flex w-full min-w-0 max-w-full gap-5 sm:gap-6 overflow-x-auto pb-4 pt-1 touch-pan-x select-none"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          scrollBehavior: "auto",
        }}
      >
        {loopedServices.map((service, loopIndex) => {
          const key = `${service.slug}-${loopIndex}`;

          return (
            <Link
              key={key}
              href={`/services/${service.slug}`}
              data-it-card
              className="group relative flex h-[210px] sm:h-[230px] w-[280px] sm:w-[320px] lg:w-[340px] shrink-0 flex-col justify-between overflow-hidden rounded-xl border border-[#E2E5F0] bg-white p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-magenta/60 hover:shadow-[0_12px_32px_rgba(210,29,97,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-magenta"
            >
              {/* Card Header: Icon container & NO decorative numbering */}
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-navy/10 bg-soft text-navy transition-colors duration-200 group-hover:border-magenta/30 group-hover:bg-magenta/5 group-hover:text-magenta">
                    {getServiceIcon(service.slug)}
                  </div>
                </div>

                {/* Card Title (subcontent/descriptions removed) */}
                <div className="mt-5">
                  <h4 className="font-heading text-base sm:text-lg font-bold uppercase tracking-[0.04em] text-navy transition-colors duration-200 group-hover:text-magenta leading-snug">
                    {service.title}
                  </h4>
                </div>
              </div>

              {/* Card Footer: Subtle explore link with arrow */}
              <div className="relative z-10 flex items-center justify-between pt-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-magenta transition-transform duration-200 group-hover:translate-x-1">
                  <span>Explore capability</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              {/* Subtle bottom-right diagonal hatched watermark pattern */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-24 w-24 opacity-35 transition-opacity duration-300 group-hover:opacity-75"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, rgba(8, 11, 46, 0.12) 0px, rgba(8, 11, 46, 0.12) 1.5px, transparent 1.5px, transparent 7.5px)",
                  maskImage:
                    "linear-gradient(to top left, black 30%, transparent 95%)",
                  WebkitMaskImage:
                    "linear-gradient(to top left, black 30%, transparent 95%)",
                }}
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
