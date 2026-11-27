"use client";

import { useState } from "react";
import {
  FileCheck2,
  Users2,
  Milestone,
  CheckCircle2,
} from "lucide-react";
import type { EngagementStep } from "@/lib/services-data";
export {
  type EngagementStep,
  SERVICE_ENGAGEMENT_TITLES,
  getServiceEngagementSteps,
} from "@/lib/services-data";

function StepIcon({ stepNumber }: { stepNumber: string }) {
  const iconProps = {
    className: "h-7 w-7 text-orange stroke-[1.5] transition-transform duration-300 group-hover:scale-110",
    "aria-hidden": true as const,
  };

  switch (stepNumber) {
    case "01":
      return <FileCheck2 {...iconProps} />;
    case "02":
      return <Users2 {...iconProps} />;
    case "03":
      return <Milestone {...iconProps} />;
    case "04":
    default:
      return <CheckCircle2 {...iconProps} />;
  }
}

/**
 * Interactive 3D flip cards for the Four-step Engagement Approach.
 * Implements the 3D flip card visual pattern:
 * - Front Side: Centered step title with line icon below, subtle border, rounded-2xl (~18px).
 * - Back Side: Smoothly flips 180deg horizontally to reveal centered detailed description.
 * - Uniform dimensions, dark navy theme, smooth 0.6s easing, backface-visibility hidden.
 */
export function EngagementFlipCards({
  steps,
}: {
  steps: readonly EngagementStep[];
}) {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);

  const toggleFlip = (index: number) => {
    setFlippedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div
      role="region"
      aria-label="Four-step engagement approach"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {steps.map((step, idx) => {
        const isFlipped = flippedIndex === idx;

        return (
          <div
            key={step.number}
            tabIndex={0}
            role="button"
            aria-pressed={isFlipped}
            aria-label={`Step ${step.number}: ${step.title}. Press Enter or click to flip for details.`}
            onClick={() => toggleFlip(idx)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleFlip(idx);
              }
            }}
            className="group h-[210px] w-full [perspective:1000px] cursor-pointer rounded-[18px] outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            {/* 3D Flip Card Container */}
            <div
              className={`relative h-full w-full rounded-[18px] transition-transform duration-[600ms] ease-out [transform-style:preserve-3d] ${
                isFlipped
                  ? "[transform:rotateY(180deg)]"
                  : "group-hover:[transform:rotateY(180deg)]"
              }`}
            >
              {/* FRONT SIDE (Uniform light-grey background #F5F6FA) */}
              <div
                className="absolute inset-0 flex h-full w-full flex-col items-center justify-center rounded-[18px] border border-[#E5E7EB] bg-[#F5F6FA] p-6 text-center shadow-xs transition-shadow duration-300 group-hover:shadow-md [backface-visibility:hidden] [transform:rotateY(0deg)]"
              >
                {/* Main Heading centered horizontally and vertically */}
                <h3 className="max-w-[210px] font-heading text-base sm:text-lg font-bold leading-snug tracking-tight text-navy">
                  {step.title}
                </h3>

                {/* Minimal line icon below the heading */}
                <div className="mt-4 flex items-center justify-center text-orange">
                  <StepIcon stepNumber={step.number} />
                </div>
              </div>

              {/* BACK SIDE (Uniform light-grey background #F5F6FA) */}
              <div
                className="absolute inset-0 flex h-full w-full flex-col items-center justify-center rounded-[18px] border border-[#E5E7EB] bg-[#F5F6FA] p-6 text-center shadow-xs [backface-visibility:hidden] [transform:rotateY(180deg)]"
              >
                {/* Centered readable supporting description in dark navy typography */}
                <p className="text-balance text-xs sm:text-sm leading-relaxed text-navy2">
                  {step.description}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
