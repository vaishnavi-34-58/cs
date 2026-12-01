"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ClipboardList,
  GitBranch,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { getServiceImage, type ServiceDetail } from "@/lib/services-data";
import { getServicePresentationData } from "@/lib/services-presentation-data";
import { getSolutionDetailCopy } from "@/lib/solution-detail-copy";
import { getServiceCapabilityCards } from "@/components/services/ServiceSplitScreenSection";
import { SolutionDetailHero } from "@/components/services/SolutionDetailHero";

interface SolutionDetailExperienceProps {
  service: ServiceDetail;
}

const DELIVERY_STAGES: ReadonlyArray<{
  title: string;
  icon: LucideIcon;
}> = [
  { title: "Clarify Requirements", icon: ClipboardList },
  { title: "Partner Alignment", icon: Users },
  { title: "Milestone Execution", icon: GitBranch },
  { title: "Quality & Handover", icon: ShieldCheck },
];

export function SolutionDetailExperience({
  service,
}: SolutionDetailExperienceProps) {
  const capabilities = getServiceCapabilityCards(service);
  const presentation = getServicePresentationData(service.slug);
  const detailCopy = getSolutionDetailCopy(service);
  const identityImage = getServiceImage(service.slug);
  const categories = presentation?.categories ?? [];
  const [activeCatId, setActiveCatId] = useState<string>(
    categories[0]?.id ?? ""
  );

  const activeCategory =
    categories.find((c) => c.id === activeCatId) ?? categories[0];

  return (
    <>
      {/* 0. Dark Navy Individual Solution Hero with Centered Overlapping Visual */}
      <SolutionDetailHero
        service={service}
        heroImage={identityImage}
        description={detailCopy.identitySummary}
      />

      {/* 1. Key Capabilities — What This Service Covers */}
      <section
        id="capabilities"
        aria-label="What This Service Covers"
        className="bg-white pt-10 pb-14 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20 text-navy"
      >
        <div className="shell max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-tight text-navy leading-[1.15]">
              What This Service Covers
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-navy2/85">
              {detailCopy.summary}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((card) => {
              const IconComponent = card.icon;
              return (
                <div
                  key={card.title}
                  className="group flex flex-col rounded-2xl border border-navy/10 bg-[#FAFBFD] p-6 transition-all duration-200 hover:border-orange/40 hover:bg-white hover:shadow-md"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange/10 text-orange transition-colors group-hover:bg-orange group-hover:text-navy">
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 font-heading text-base font-bold text-navy leading-snug">
                    {card.title}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-navy2/80">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Specialized Focus Areas — Interactive Tabbed Showcase with Real Imagery */}
      {categories.length > 0 && activeCategory && (
        <section
          id="specialized-tracks"
          aria-label="Specialized delivery areas"
          className="border-t border-navy/10 bg-[#FAF8F4] py-14 sm:py-16 lg:py-20 text-navy"
        >
          <div className="shell max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-navy">
                Key Focus Areas
              </h2>
              <p className="mt-2 text-sm sm:text-base text-navy2/80">
                Explore the specific work and services covered under this solution.
              </p>
            </div>

            {/* Category Tabs */}
            <div className="mt-7 border-b border-navy/15">
              <div
                role="tablist"
                aria-label="Solution focus categories"
                className="flex items-center gap-6 sm:gap-8 overflow-x-auto pb-px"
              >
                {categories.map((cat) => {
                  const isActive = cat.id === activeCategory.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCatId(cat.id)}
                      className={`whitespace-nowrap pb-3 text-sm sm:text-base font-semibold transition-colors border-b-2 -mb-px focus:outline-none ${
                        isActive
                          ? "border-orange text-navy"
                          : "border-transparent text-navy/60 hover:text-navy"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3 Visual Workflow Cards */}
            <div
              role="tabpanel"
              className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3"
            >
              {activeCategory.cards.map((item) => (
                <article
                  key={item.title}
                  className="flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-xs transition-shadow hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full bg-navy/5">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-heading text-base sm:text-lg font-bold text-navy leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-navy2/80">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. How Delivery Works — Continuous Connected Delivery Journey */}
      {detailCopy.workflowSteps.length > 0 && (
        <section
          id="how-it-works"
          aria-label="How Delivery Works"
          className="border-t border-navy/10 bg-white py-14 sm:py-16 lg:py-20 text-navy"
        >
          <div className="shell max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-navy">
                How Delivery Works
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-navy2/80">
                Each project moves through four connected stages, from defining requirements to final handover.
              </p>
            </div>

            {/* Connected 4-Stage Delivery Timeline (Horizontal on Desktop/Tablet, Vertical on Mobile) */}
            <div className="relative mt-10 md:mt-12">
              {/* Desktop & Tablet horizontal connecting line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-6 hidden h-[2px] bg-gradient-to-r from-orange/60 via-orange/40 to-orange/70 md:block"
              />

              <ol className="relative grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-6 lg:gap-8">
                {detailCopy.workflowSteps.map((description, index) => {
                  const stage = DELIVERY_STAGES[index] ?? DELIVERY_STAGES[0];
                  const StageIcon = stage.icon;
                  return (
                    <li
                      key={stage.title}
                      className="group relative flex items-start gap-4 text-left md:flex-col md:items-center md:gap-0 md:text-center"
                    >
                      {/* Mobile vertical connector linking this circle cleanly to the next */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-[19px] top-10 -bottom-8 w-[2px] bg-gradient-to-b from-orange/65 to-orange/35 group-last:hidden md:hidden"
                      />

                      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-orange bg-white text-navy md:h-12 md:w-12">
                        <StageIcon className="h-4 w-4 text-navy md:h-5 md:w-5" aria-hidden="true" />
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-1 right-0 hidden h-2.5 w-2.5 rounded-full border-2 border-white bg-orange md:block"
                        />
                      </div>

                      <div className="pt-0.5 md:mt-5 md:pt-0">
                        <h3 className="font-heading text-base font-bold text-navy lg:text-lg">
                          {stage.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-navy2/85 md:mt-2.5">
                          {description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
