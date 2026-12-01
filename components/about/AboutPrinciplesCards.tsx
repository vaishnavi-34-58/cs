"use client";

import { useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Building2, Code2, Cpu, Target, TrendingUp } from "lucide-react";

export type PrincipleProcessCard = {
  step: string;
  icon: LucideIcon;
  heading: string;
  description: string;
};

export const PRINCIPLE_PROCESS_CARDS: readonly PrincipleProcessCard[] = [
  {
    step: "01",
    icon: Target,
    heading: "Understand business goals",
    description:
      "Identify key priorities and focus on solutions that create the greatest business impact.",
  },
  {
    step: "02",
    icon: Building2,
    heading: "Plan the technical approach",
    description:
      "Turn business needs into clear technical plans and straightforward implementation roadmaps.",
  },
  {
    step: "03",
    icon: Code2,
    heading: "Build and test systems",
    description:
      "Develop, test, and verify secure, dependable software and smart tools.",
  },
  {
    step: "04",
    icon: Cpu,
    heading: "Connect and launch systems",
    description:
      "Connect new tools with company applications, databases, and daily workflows.",
  },
  {
    step: "05",
    icon: TrendingUp,
    heading: "Support and improve results",
    description:
      "Track system performance, user adoption, and results to keep improving delivery.",
  },
] as const;

export function AboutPrinciplesCards({
  cards = PRINCIPLE_PROCESS_CARDS,
}: {
  cards?: readonly PrincipleProcessCard[];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const lastTouchTimeRef = useRef<number>(0);

  return (
    <div
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4"
      onMouseLeave={() => {
        if (Date.now() - lastTouchTimeRef.current > 600) {
          setActiveIndex(null);
        }
      }}
    >
      {cards.map((card, idx) => {
        const IconComponent = card.icon;
        const isActive = activeIndex === idx;

        return (
          <article
            key={card.heading}
            data-principle-card={card.step}
            data-expanded={isActive ? "true" : "false"}
            tabIndex={0}
            onTouchStart={() => {
              lastTouchTimeRef.current = Date.now();
            }}
            onMouseEnter={() => {
              if (Date.now() - lastTouchTimeRef.current > 600) {
                setActiveIndex(idx);
              }
            }}
            onFocus={() => setActiveIndex(idx)}
            onBlur={() => setActiveIndex(null)}
            onClick={() => {
              if (Date.now() - lastTouchTimeRef.current <= 600) {
                setActiveIndex((prev) => (prev === idx ? null : idx));
              } else {
                setActiveIndex((prev) => (prev === idx ? null : idx));
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex((prev) => (prev === idx ? null : idx));
              }
            }}
            className={`group flex cursor-pointer flex-col overflow-hidden rounded-xl border p-6 transition-colors duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange sm:h-[300px] lg:h-[320px] ${isActive
              ? "border-navy/25 bg-[#EFECE3]"
              : "border-[#E8E5DC] bg-[#F7F5EE]"
              } ${idx === cards.length - 1
                ? "sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-md lg:col-span-1 lg:max-w-none"
                : ""
              }`}
          >
            {/* Top-left subtle brand icon badge */}
            <div className="flex items-center justify-between">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${isActive
                  ? "bg-orange text-navy"
                  : "bg-navy text-orange"
                  }`}
              >
                <IconComponent className="h-4 w-4" aria-hidden="true" />
              </div>
            </div>

            {/* Flexible spacer shifts heading smoothly upward when active on desktop */}
            <div
              aria-hidden="true"
              className={`hidden sm:block transition-[flex-grow] duration-300 ease-out ${isActive ? "flex-grow-0 h-5" : "flex-grow"
                }`}
            />

            {/* Prominent Heading */}
            <h3 className="mt-4 sm:mt-0 font-heading text-[18px] font-bold leading-snug text-navy sm:text-[19px]">
              {card.heading}
            </h3>

            {/* Description: readable by default on mobile; smoothly revealed on hover/focus/tap on desktop */}
            <div
              className={`overflow-hidden transition-[max-height,opacity,margin] duration-300 ease-out ${isActive
                ? "mt-3 max-h-44 opacity-100"
                : "mt-2.5 max-h-44 opacity-100 sm:mt-0 sm:max-h-0 sm:opacity-0"
                }`}
            >
              <p className="text-[13px] leading-relaxed text-navy2/90 sm:text-[13.5px]">
                {card.description}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default AboutPrinciplesCards;
