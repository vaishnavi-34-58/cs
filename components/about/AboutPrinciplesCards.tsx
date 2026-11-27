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
    heading: "Discover and prioritize value",
    description:
      "Identify high-value opportunities and prioritize solutions based on business impact.",
  },
  {
    step: "02",
    icon: Building2,
    heading: "Ground and architect solutions",
    description:
      "Translate business requirements into clear technical blueprints and implementation strategies.",
  },
  {
    step: "03",
    icon: Code2,
    heading: "Engineer and validate models",
    description:
      "Develop, test, and validate secure, reliable AI solutions and intelligent systems.",
  },
  {
    step: "04",
    icon: Cpu,
    heading: "Integrate and operationalize AI",
    description:
      "Connect AI capabilities with enterprise applications, data platforms, and operational workflows.",
  },
  {
    step: "05",
    icon: TrendingUp,
    heading: "Scale and optimize delivery",
    description:
      "Monitor performance, adoption, and outcomes to continuously improve delivery.",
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
          key={card.step}
          className={`group relative flex h-full flex-col rounded-2xl border border-[#E7E9F2] bg-white p-5 sm:p-6 shadow-[0_2px_10px_rgba(8,11,46,0.03)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#635BFF]/45 hover:shadow-[0_14px_30px_-6px_rgba(99,91,255,0.13)] ${
            idx === cards.length - 1
              ? "sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-md lg:col-span-1 lg:max-w-none"
              : ""
          }`}
        >
          {/* Top Row: Large Step Number & Subtle Accent Icon */}
          <div className="flex items-center justify-between">
            <div>
              <span className="font-heading text-3xl font-extrabold tracking-tight text-[#635BFF] sm:text-4xl">
                {card.step}
              </span>
              <span
                aria-hidden="true"
                className="mt-2 block h-[2.5px] w-6 rounded-full bg-[#635BFF]/35 transition-colors duration-300 group-hover:bg-[#635BFF]"
              />
            </div>

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E6E2FB] bg-[#F2F0FD] text-[#635BFF] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#EAE6FC]">
              <card.icon className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>

          {/* Heading */}
          <h3 className="mt-6 font-heading text-[16px] font-bold leading-snug text-navy transition-colors duration-200 group-hover:text-[#635BFF] sm:text-[17px]">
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

