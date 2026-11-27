"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export type CountUpNumberProps = {
  value: string | number;
  duration?: number;
  className?: string;
};

type ParsedMetric =
  | {
      isNumeric: true;
      raw: string;
      prefix: string;
      target: number;
      suffix: string;
      decimals: number;
      hasLeadingZero: boolean;
      padLength: number;
    }
  | {
      isNumeric: false;
      raw: string;
    };

function parseMetricValue(raw: string | number): ParsedMetric {
  const str = String(raw).trim();
  // Match optional prefix, integer or float, and optional suffix
  const match = str.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  if (!match) {
    return { isNumeric: false, raw: str };
  }

  const prefix = match[1] || "";
  const numStr = match[2];
  const suffix = match[3] || "";
  const target = parseFloat(numStr);
  const isFloat = numStr.includes(".");
  const decimals = isFloat ? (numStr.split(".")[1]?.length ?? 0) : 0;
  const hasLeadingZero = numStr.length > 1 && numStr.startsWith("0") && !isFloat;
  const padLength = numStr.length;

  return {
    isNumeric: true,
    raw: str,
    prefix,
    target,
    suffix,
    decimals,
    hasLeadingZero,
    padLength,
  };
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function CountUpNumber({
  value,
  duration = 1400,
  className,
}: CountUpNumberProps) {
  const parsed = useMemo(() => parseMetricValue(value), [value]);
  const containerRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);

  // Default to original string for initial SSR render
  const [display, setDisplay] = useState<string>(String(value));

  useEffect(() => {
    // If not numeric, no animation needed
    if (!parsed.isNumeric) {
      setDisplay(parsed.raw);
      return;
    }

    // Check prefers-reduced-motion accessibility
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || hasAnimatedRef.current) {
      setDisplay(parsed.raw);
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setDisplay(parsed.raw);
      return;
    }

    // Initialize starting count representation (e.g., "00" or "0")
    const startNumStr = parsed.hasLeadingZero
      ? "0".repeat(parsed.padLength)
      : parsed.decimals > 0
      ? (0).toFixed(parsed.decimals)
      : "0";
    setDisplay(`${parsed.prefix}${startNumStr}${parsed.suffix}`);

    const startAnimation = () => {
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const eased = easeOutCubic(progress);
        const currentVal = eased * parsed.target;

        if (progress < 1) {
          let formattedNum: string;
          if (parsed.decimals > 0) {
            formattedNum = currentVal.toFixed(parsed.decimals);
          } else {
            const intVal = Math.floor(currentVal);
            formattedNum = parsed.hasLeadingZero
              ? String(intVal).padStart(parsed.padLength, "0")
              : String(intVal);
          }

          setDisplay(`${parsed.prefix}${formattedNum}${parsed.suffix}`);
          rafIdRef.current = requestAnimationFrame(step);
        } else {
          // Snap cleanly to exact original value to guarantee precision
          setDisplay(parsed.raw);
          rafIdRef.current = null;
        }
      };

      rafIdRef.current = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          observer.disconnect();
          startAnimation();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [parsed, duration]);

  return (
    <span ref={containerRef} className={className}>
      {display}
    </span>
  );
}
