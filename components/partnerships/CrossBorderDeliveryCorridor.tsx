import Link from "next/link";
import { ArrowDown, ArrowRight, Globe, Workflow, type LucideIcon } from "lucide-react";

type CorridorPanel = {
  id: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  icon: LucideIcon;
  tone: "navy" | "orange";
};

const CORRIDOR_PANELS: readonly CorridorPanel[] = [
  {
    id: "international-demand",
    title: "International Demand",
    description:
      "Coral Swift sources and scopes international client project requirements, allocating structured work packages to capable delivery teams.",
    href: "/collaborate",
    ctaLabel: "Review our collaboration model",
    icon: Globe,
    tone: "navy",
  },
  {
    id: "project-scoping-allocation",
    title: "Project Scoping & Allocation",
    description:
      "Once requirements are understood and scoped, Coral Swift allocates suitable project work to capable delivery teams and coordinates the agreed delivery expectations.",
    href: "/collaborate/apply",
    ctaLabel: "Collaboration Application",
    icon: Workflow,
    tone: "orange",
  },
];

export function CrossBorderDeliveryCorridor() {
  const [leftPanel, rightPanel] = CORRIDOR_PANELS;
  const LeftIcon = leftPanel.icon;
  const RightIcon = rightPanel.icon;

  return (
    <section
      id="corridor"
      aria-label="Global delivery model"
      className="scroll-mt-24 border-t border-navy/10 bg-[#F4F5F7] py-14 text-navy sm:py-16 lg:py-20"
    >
      <div className="shell mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-10 max-w-3xl sm:mb-12">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Global delivery coordination
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-navy2/85 sm:text-base">
            Coral Swift sources international client requirements and allocates
            scoped project work to suitable delivery teams.
          </p>
        </div>

        {/* Connected Two-Panel Outlined Diagram */}
        <div className="flex flex-col md:flex-row md:items-stretch">
          {/* Panel 1 — International Demand (Navy Outline + Central Arrow into Panel 2) */}
          <article
            data-corridor-card={leftPanel.id}
            className="relative flex flex-1 flex-col items-center justify-between rounded-[24px] border-2 border-[#080B2E] px-6 py-9 text-center sm:rounded-[28px] sm:px-9 sm:py-10 md:pr-12 lg:px-12 lg:pr-16"
          >
            {/* Background mask over the middle of the right border where the arrow protrudes */}
            <span
              aria-hidden="true"
              className="pointer-events-none hidden md:block absolute -right-[3px] top-1/2 h-[44px] w-[6px] -translate-y-1/2 bg-[#F4F5F7]"
            />

            {/* Prominent horizontal connector arrow spanning across into the open right panel */}
            <svg
              aria-hidden="true"
              viewBox="0 0 60 80"
              fill="none"
              className="pointer-events-none hidden md:block absolute -right-[41px] top-1/2 z-10 h-[80px] w-[60px] -translate-y-1/2"
            >
              <path
                d="M 20 12 L 20 18 L 34 18 L 34 6 L 58 40 L 34 74 L 34 62 L 20 62 L 20 68"
                stroke="#080B2E"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="flex flex-col items-center">
              <LeftIcon
                className="h-9 w-9 text-[#080B2E]/85 stroke-[1.6]"
                aria-hidden="true"
              />
              <h3 className="mt-5 font-heading text-xl font-bold tracking-tight text-navy sm:text-2xl">
                {leftPanel.title}
              </h3>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-navy2/85">
                {leftPanel.description}
              </p>
            </div>

            <div className="mt-7 pt-2">
              <Link
                href={leftPanel.href}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-[#D8561A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange sm:text-sm"
              >
                <span>{leftPanel.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 text-navy" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Mobile Vertical Connector */}
          <div
            aria-hidden="true"
            className="flex justify-center py-2.5 text-[#080B2E] md:hidden"
          >
            <ArrowDown className="h-6 w-6" />
          </div>

          {/* Panel 2 — Project Scoping & Allocation (Orange Outline, open left edge on desktop/tablet) */}
          <article
            data-corridor-card={rightPanel.id}
            className="relative flex flex-1 flex-col items-center justify-between rounded-[24px] border-2 border-[#E8681C] px-6 py-9 text-center sm:rounded-[28px] sm:px-9 sm:py-10 md:ml-1 md:rounded-l-none md:border-l-0 md:pl-14 lg:px-12 lg:pl-16"
          >
            <div className="flex flex-col items-center">
              <RightIcon
                className="h-9 w-9 text-[#080B2E]/85 stroke-[1.6]"
                aria-hidden="true"
              />
              <h3 className="mt-5 font-heading text-xl font-bold tracking-tight text-[#D8561A] sm:text-2xl">
                {rightPanel.title}
              </h3>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-navy2/85">
                {rightPanel.description}
              </p>
            </div>

            <div className="mt-7 pt-2">
              <Link
                href={rightPanel.href}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-[#D8561A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange sm:text-sm"
              >
                <span>{rightPanel.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 text-[#D8561A]" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default CrossBorderDeliveryCorridor;
