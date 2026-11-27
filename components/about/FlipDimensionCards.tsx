"use client";

import { useState } from "react";
import { Award, Cpu, ShieldCheck, Scale } from "lucide-react";

export type DimensionItem = {
  number: string;
  title: string;
  detail: string;
  iconName: "award" | "cpu" | "shield" | "scale";
};

export const DIMENSIONS: readonly DimensionItem[] = [
  {
    number: "01",
    title: "Verified delivery history",
    detail:
      "Demonstrated track record across relevant IT engineering or business-process workflows, supported by two verifiable client references.",
    iconName: "award",
  },
  {
    number: "02",
    title: "Technical & operational depth",
    detail:
      "Staffing strength, leadership maturity, documented quality assurance practices, and validated infrastructure readiness.",
    iconName: "cpu",
  },
  {
    number: "03",
    title: "Information security & data hygiene",
    detail:
      "Strict access containment, data minimization, and alignment with client-specified operational controls without PHI or financial exposure.",
    iconName: "shield",
  },
  {
    number: "04",
    title: "Commercial & legal fit",
    detail:
      "Clear milestone definitions, transparent pricing frameworks, and formal contractual responsibility boundaries.",
    iconName: "scale",
  },
] as const;

function DimensionIcon({ name }: { name: DimensionItem["iconName"] }) {
  const iconProps = {
    className: "h-7 w-7 text-black stroke-[1.5] transition-transform duration-300 group-hover:scale-105",
    "aria-hidden": true as const,
  };

  switch (name) {
    case "award":
      return <Award {...iconProps} />;
    case "cpu":
      return <Cpu {...iconProps} />;
    case "shield":
      return <ShieldCheck {...iconProps} />;
    case "scale":
      return <Scale {...iconProps} />;
  }
}

export function FlipDimensionCards({
  items = DIMENSIONS,
}: {
  items?: readonly DimensionItem[];
}) {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);

  const toggleFlip = (index: number) => {
    setFlippedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div
      role="region"
      aria-label="Capability Assessment Dimensions"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {items.map((item, idx) => {
        const isFlippedByTouch = flippedIndex === idx;

        return (
          <div
            key={item.number}
            tabIndex={0}
            role="button"
            aria-pressed={isFlippedByTouch}
            aria-label={`${item.title}. Press to flip for assessment criteria.`}
            onClick={() => toggleFlip(idx)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleFlip(idx);
              }
            }}
            className="group h-[195px] w-full [perspective:1000px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4 rounded-[18px]"
          >
            {/* 3D Flip Inner Card */}
            <div
              className={`relative h-full w-full rounded-[18px] transition-transform duration-[600ms] ease-out [transform-style:preserve-3d] ${
                isFlippedByTouch
                  ? "[transform:rotateY(180deg)]"
                  : "group-hover:[transform:rotateY(180deg)]"
              }`}
            >
              {/* FRONT SIDE (Default View - Matching Reference Image Card 1, 3, 4) */}
              <div
                className="absolute inset-0 flex h-full w-full flex-col items-center justify-center rounded-[18px] border border-black bg-white p-6 text-center shadow-[0_2px_8px_rgba(0,0,0,0.04)] [backface-visibility:hidden] [transform:rotateY(0deg)]"
              >
                {/* Main Heading centered horizontally and vertically */}
                <h3 className="max-w-[210px] font-heading text-base font-bold leading-snug tracking-tight text-black sm:text-lg">
                  {item.title}
                </h3>

                {/* Relevant minimal line icon below the heading */}
                <div className="mt-3.5 flex items-center justify-center">
                  <DimensionIcon name={item.iconName} />
                </div>
              </div>

              {/* BACK SIDE (Hover Interaction - Matching Reference Image Card 2: Borderless with elevated soft drop shadow) */}
              <div
                className="absolute inset-0 flex h-full w-full flex-col items-center justify-center rounded-[18px] border border-transparent bg-white p-6 text-center shadow-[0_16px_36px_rgba(0,0,0,0.12),0_4px_12px_rgba(0,0,0,0.06)] [backface-visibility:hidden] [transform:rotateY(180deg)]"
              >
                {/* Centered readable supporting sub-content */}
                <p className="text-balance text-sm leading-relaxed text-neutral-700">
                  {item.detail}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

