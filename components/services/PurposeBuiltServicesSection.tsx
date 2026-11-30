"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getServicePresentationData } from "@/lib/services-presentation-data";

interface PurposeBuiltServicesSectionProps {
  slug: string;
  enquiryHref: string;
}

export function PurposeBuiltServicesSection({
  slug,
  enquiryHref,
}: PurposeBuiltServicesSectionProps) {
  const presentation = getServicePresentationData(slug);
  const categories = presentation?.categories;

  // Active category state
  const [activeId, setActiveId] = useState<string>(
    categories?.[0]?.id ?? ""
  );

  if (!presentation || !categories) {
    return null;
  }

  const activeCategory =
    categories.find((c) => c.id === activeId) ?? categories[0];

  const [featureCard, ...stackedCards] = activeCategory.cards;

  return (
    <section
      aria-label="Purpose-Built Services"
      className="bg-[#F8F6F0] py-12 sm:py-16 lg:py-18 border-t border-[#EAE4D9]/60"
    >
      <div className="shell max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading: Bodoni Moda typography direction */}
        <div className="max-w-3xl">
          <h2 className="font-heading font-serif text-3xl sm:text-4xl lg:text-[40px] font-bold text-navy tracking-tight leading-tight">
            {presentation.heading ?? "Our Purpose-Built Services for Impact"}
          </h2>
        </div>

        {/* Horizontal Category Navigation Tabs */}
        <div className="mt-6 sm:mt-8 mb-6 sm:mb-8 border-b border-[#EAE4D9]">
          <nav
            role="tablist"
            aria-label="Service Categories"
            className="flex items-center gap-6 sm:gap-10 overflow-x-auto scrollbar-none py-1 -mb-px"
          >
            {categories.map((cat) => {
              const isActive = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`tabpanel-${cat.id}`}
                  id={`tab-${cat.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveId(cat.id)}
                  className="group relative pb-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange/50 transition-colors"
                >
                  <span
                    className={`font-heading font-serif text-base sm:text-lg whitespace-nowrap transition-colors ${
                      isActive
                        ? "font-bold text-navy border-b-2 border-orange pb-2.5 -mb-[2px] inline-block"
                        : "font-medium text-navy/70 hover:text-navy pb-2.5 inline-block"
                    }`}
                  >
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Asymmetric Editorial Layout: 1 Featured Capability (Left) + 2 Supporting Capabilities (Right) */}
        <div
          role="tabpanel"
          id={`tabpanel-${activeCategory.id}`}
          aria-labelledby={`tab-${activeCategory.id}`}
          className="mt-6"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Featured Capability: Controlled height, natural content fit, no artificial stretch */}
            {featureCard && (
              <div className="lg:col-span-7">
                <div className="group relative flex flex-col overflow-hidden rounded-sm bg-white border border-[#E7E2D6] shadow-[0_2px_12px_-2px_rgba(8,11,46,0.05)] transition-all duration-300 hover:border-navy/30 hover:shadow-[0_8px_24px_-4px_rgba(8,11,46,0.1)]">
                  {/* Controlled, fixed image height — impactful without dominating */}
                  <div className="relative w-full h-[220px] sm:h-[260px] lg:h-[280px] overflow-hidden bg-navy/5">
                    <Image
                      src={featureCard.image.src}
                      alt={featureCard.image.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>

                  {/* Card Editorial Content: Fitted naturally without excessive whitespace */}
                  <div className="p-6 sm:p-7 flex flex-col">
                    <h3 className="font-heading font-serif text-xl sm:text-2xl font-bold text-navy leading-snug tracking-tight">
                      {featureCard.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-[14.5px] leading-relaxed text-navy2/80 max-w-xl font-sans">
                      {featureCard.description}
                    </p>

                    <div className="mt-4 pt-1">
                      <Link
                        href={enquiryHref}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy hover:text-orange transition-colors"
                      >
                        <span>LEARN MORE</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Right Supporting Capabilities: Two vertically stacked blocks with controlled compact heights */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {stackedCards.map((card, idx) => (
                <div
                  key={`${card.title}-${idx}`}
                  className="group relative flex flex-col overflow-hidden rounded-sm bg-white border border-[#E7E2D6] shadow-[0_2px_12px_-2px_rgba(8,11,46,0.05)] transition-all duration-300 hover:border-navy/30 hover:shadow-[0_8px_24px_-4px_rgba(8,11,46,0.1)]"
                >
                  {/* Controlled compact image height */}
                  <div className="relative w-full h-[135px] sm:h-[145px] overflow-hidden bg-navy/5">
                    <Image
                      src={card.image.src}
                      alt={card.image.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>

                  {/* Card Editorial Content: Balanced padding and spacing */}
                  <div className="p-5 sm:p-6 flex flex-col">
                    <h3 className="font-heading font-serif text-lg sm:text-xl font-bold text-navy leading-snug tracking-tight">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-navy2/80 font-sans">
                      {card.description}
                    </p>

                    <div className="mt-4 pt-1">
                      <Link
                        href={enquiryHref}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy hover:text-orange transition-colors"
                      >
                        <span>LEARN MORE</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
