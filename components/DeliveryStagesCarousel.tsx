"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export type DeliveryStageItem = {
  step: string;
  title: string;
  summary: string;
  gate: string;
  outputs: readonly string[];
  href: string;
};

/**
 * Custom geometric line-art icons with subtle Coral diagonal-hatch accents,
 * inspired by enterprise industry-expertise carousels.
 */
function StageLineIcon({ index, idSuffix }: { index: number; idSuffix: string }) {
  const hatchId = `coral-hatch-${index}-${idSuffix}`;
  const props = {
    viewBox: "0 0 48 48",
    fill: "none",
    className: "h-10 w-10 text-navy",
    "aria-hidden": true as const,
  };

  return (
    <svg {...props}>
      <defs>
        <pattern
          id={hatchId}
          width="4"
          height="4"
          patternTransform="rotate(45 0 0)"
          patternUnits="userSpaceOnUse"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="4"
            stroke="#F25C2A"
            strokeWidth="1.5"
          />
        </pattern>
      </defs>

      {index === 0 && (
        <>
          <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="24" cy="24" rx="7" ry="16" fill={`url(#${hatchId})`} stroke="currentColor" strokeWidth="1.5" />
          <line x1="8" y1="24" x2="40" y2="24" stroke="currentColor" strokeWidth="1.5" />
        </>
      )}
      {index === 1 && (
        <>
          <rect x="10" y="7" width="24" height="34" stroke="currentColor" strokeWidth="1.6" />
          <rect x="15" y="13" width="14" height="10" fill={`url(#${hatchId})`} stroke="currentColor" strokeWidth="1.4" />
          <line x1="15" y1="28" x2="29" y2="28" stroke="currentColor" strokeWidth="1.5" />
          <line x1="15" y1="33" x2="25" y2="33" stroke="currentColor" strokeWidth="1.5" />
        </>
      )}
      {index === 2 && (
        <>
          <path
            d="M24 7L38 13V24C38 33 31.8 39.2 24 42C16.2 39.2 10 33 10 24V13L24 7Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <rect x="17" y="18" width="14" height="12" fill={`url(#${hatchId})`} stroke="currentColor" strokeWidth="1.4" />
        </>
      )}
      {index === 3 && (
        <>
          <rect x="8" y="11" width="22" height="28" stroke="currentColor" strokeWidth="1.6" />
          <rect x="20" y="16" width="18" height="22" fill={`url(#${hatchId})`} stroke="currentColor" strokeWidth="1.6" />
          <line x1="13" y1="18" x2="18" y2="18" stroke="currentColor" strokeWidth="1.5" />
        </>
      )}
      {index === 4 && (
        <>
          <rect x="9" y="9" width="30" height="20" stroke="currentColor" strokeWidth="1.6" />
          <rect x="14" y="14" width="20" height="10" fill={`url(#${hatchId})`} stroke="currentColor" strokeWidth="1.4" />
          <rect x="9" y="33" width="30" height="7" stroke="currentColor" strokeWidth="1.6" />
        </>
      )}
      {index === 5 && (
        <>
          <line x1="8" y1="38" x2="40" y2="38" stroke="currentColor" strokeWidth="1.6" />
          <rect x="11" y="25" width="6" height="13" stroke="currentColor" strokeWidth="1.5" />
          <rect x="21" y="19" width="6" height="19" fill={`url(#${hatchId})`} stroke="currentColor" strokeWidth="1.5" />
          <rect x="31" y="11" width="6" height="27" fill={`url(#${hatchId})`} stroke="currentColor" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
}

export function DeliveryStagesCarousel({
  stages,
}: {
  stages: readonly DeliveryStageItem[];
  ctaHref?: string;
  ctaLabel?: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollPosRef = useRef<number>(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    scrollPosRef.current = el.scrollLeft;
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;

      const maxHalf = el.scrollWidth / 2;
      if (maxHalf > 0) {
        scrollPosRef.current += (dt / 1000) * 18;
        if (scrollPosRef.current >= maxHalf) {
          scrollPosRef.current -= maxHalf;
        }
        el.scrollLeft = scrollPosRef.current;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused]);

  function moveStage(delta: number) {
    const next = (activeIndex + delta + stages.length) % stages.length;
    setActiveIndex(next);
    const track = trackRef.current;
    if (track) {
      const targetCard = track.children[next] as HTMLElement | undefined;
      if (targetCard) {
        const nextLeft = Math.max(0, targetCard.offsetLeft - 8);
        scrollPosRef.current = nextLeft;
        track.scrollTo({ left: nextLeft, behavior: "smooth" });
      }
    }
  }

  return (
    <div>
      {/* Controls bar (clean navigation arrows) */}
      <div className="mb-6 flex items-center justify-end">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => moveStage(-1)}
            aria-label="Previous delivery stage"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/20 bg-white text-navy transition-colors duration-200 hover:border-navy hover:bg-navy hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => moveStage(1)}
            aria-label="Next delivery stage"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/20 bg-navy text-white transition-colors duration-200 hover:bg-magenta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Continuous auto-scrolling track: primary 6 cards + cloned 6 cards for seamless loop */}
      <div
        ref={trackRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setIsPaused(false);
          }
        }}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        className="flex gap-4 overflow-x-auto pb-2"
        style={{ scrollbarWidth: "none" }}
      >
        {[0, 1].map((pass) =>
          stages.map((stage, idx) => {
            const isClone = pass === 1;
            const isActive = !isClone && idx === activeIndex;
            return (
              <div
                key={`${pass}-${stage.step}`}
                aria-hidden={isClone || undefined}
                data-primary-stage={!isClone ? "true" : undefined}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`group relative flex min-h-[296px] w-[264px] shrink-0 flex-col justify-between overflow-hidden border bg-white p-6 transition-all duration-300 sm:w-[285px] lg:w-[295px] ${
                  isActive
                    ? "-translate-y-0.5 border-magenta/60 shadow-elevated"
                    : "border-line hover:-translate-y-0.5 hover:border-navy/35 hover:shadow-card"
                }`}
              >
                {/* Subtle bottom-right diagonal line decoration */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 -right-2 h-24 w-28 opacity-75"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(-35deg, rgba(11, 25, 61, 0.08) 0 1px, transparent 1px 7px)",
                  }}
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-2">
                    <StageLineIcon index={idx} idSuffix={`${pass}-${stage.step}`} />
                    <span
                      className={`font-mono text-[11px] font-semibold tracking-[0.14em] tabular-nums ${
                        isActive ? "text-magenta" : "text-muted"
                      }`}
                    >
                      {stage.step.padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-sm font-bold uppercase leading-snug tracking-[0.02em] text-navy">
                    {stage.title}
                  </h3>

                  <p className="mt-2.5 text-[13px] leading-relaxed text-navy2">
                    {stage.summary}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
