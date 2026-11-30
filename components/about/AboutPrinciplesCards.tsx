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
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4 xl:gap-5">
      {cards.map((card, idx) => (
        <div
          key={card.heading}
          className={`group relative flex h-full flex-col rounded-2xl border border-[#E7E9F2] bg-white p-5 sm:p-6 shadow-[0_2px_10px_rgba(8,11,46,0.03)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#635BFF]/45 hover:shadow-[0_14px_30px_-6px_rgba(99,91,255,0.13)] ${
            idx === cards.length - 1
              ? "sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-md lg:col-span-1 lg:max-w-none"
              : ""
          }`}
        >
          {/* Icon */}
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E6E2FB] bg-[#F2F0FD] text-[#635BFF] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#EAE6FC]">
            <card.icon className="h-5 w-5" aria-hidden="true" />
          </div>

          {/* Heading */}
          <h3 className="mt-5 font-heading text-[16px] font-bold leading-snug text-navy transition-colors duration-200 group-hover:text-[#635BFF] sm:text-[17px]">
            {card.heading}
          </h3>

          {/* Description */}
          <p className="mt-3 flex-1 text-[13px] leading-relaxed text-navy2/85 sm:text-[13.5px]">
            {card.description}
          </p>
        </div>
      ))}
    </div>
  );
}

export default AboutPrinciplesCards;

