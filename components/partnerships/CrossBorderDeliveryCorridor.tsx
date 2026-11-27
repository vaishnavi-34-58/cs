import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CrossBorderDeliveryCorridor() {
  return (
    <section id="corridor" className="border-t border-gray-100 bg-[#FAFBFD] py-14 sm:py-16 lg:py-20">
      <div className="shell max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-navy">
            Cross-border delivery corridor
          </h2>
          <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-navy2">
            Coral Swift focuses on connecting international project requirements with qualified delivery capacity through structured corridors.
          </p>
        </div>

        {/* Three-Column Overlapping Image-and-Card Layout (Peak Frameworks inspired) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-stretch">
          {/* Card 1 – International Demand */}
          <div className="flex flex-col h-full">
            {/* Top Corporate Photograph */}
            <div className="relative aspect-[16/11] sm:aspect-[4/3] md:aspect-[16/11] w-full overflow-hidden rounded-md border border-slate-200/70 bg-navy/5">
              <Image
                src="/images/delivery-corridor.jpg"
                alt="International Demand — enterprise technology and operational scopes"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>

            {/* Overlapping Content Panel */}
            <div className="relative z-10 -mt-20 sm:-mt-24 md:-mt-20 lg:-mt-24 mx-4 sm:mx-5 md:mx-3 lg:mx-5 flex-1 flex flex-col justify-between rounded-md border border-[#E5E3DC] bg-[#F8F7F4] p-6 sm:p-7 lg:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.05)]">
              <div>
                <h3 className="font-heading text-xl sm:text-[22px] font-bold tracking-tight text-navy leading-snug">
                  International Demand
                </h3>
                <p className="mt-3.5 text-sm sm:text-[14.5px] leading-relaxed text-navy2/90">
                  Enterprise technology and operational scopes originating from international buyers across the US, UK, and Europe.
                </p>
              </div>

              {/* Understated In-Card Navigation Link */}
              <div className="mt-6 pt-4 border-t border-navy/10">
                <Link
                  href="/partnerships"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy hover:text-orange"
                >
                  <span className="text-orange font-bold font-mono text-sm" aria-hidden="true">&gt;</span>
                  <span>Review the partnership qualification model</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Card 2 – India Delivery Ecosystem */}
          <div className="flex flex-col h-full">
            {/* Top Corporate Photograph */}
            <div className="relative aspect-[16/11] sm:aspect-[4/3] md:aspect-[16/11] w-full overflow-hidden rounded-md border border-slate-200/70 bg-navy/5">
              <Image
                src="/images/business-operations.jpg"
                alt="India Delivery Ecosystem — Hyderabad technology engineering and operations firms"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>

            {/* Overlapping Content Panel */}
            <div className="relative z-10 -mt-20 sm:-mt-24 md:-mt-20 lg:-mt-24 mx-4 sm:mx-5 md:mx-3 lg:mx-5 flex-1 flex flex-col justify-between rounded-md border border-[#E5E3DC] bg-[#F8F7F4] p-6 sm:p-7 lg:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.05)]">
              <div>
                <h3 className="font-heading text-xl sm:text-[22px] font-bold tracking-tight text-navy leading-snug">
                  India Delivery Ecosystem
                </h3>
                <p className="mt-3.5 text-sm sm:text-[14.5px] leading-relaxed text-navy2/90">
                  Hyderabad is positioned as a proposed partner and delivery ecosystem for qualified technology engineering and operations firms.
                </p>
              </div>

              {/* Understated In-Card Navigation Link */}
              <div className="mt-6 pt-4 border-t border-navy/10">
                <Link
                  href="/partnerships/apply"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy hover:text-orange"
                >
                  <span className="text-orange font-bold font-mono text-sm" aria-hidden="true">&gt;</span>
                  <span>Apply as a partner</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Card 3 – Entity & Reference Disclosures */}
          <div className="flex flex-col h-full">
            {/* Top Corporate Photograph */}
            <div className="relative aspect-[16/11] sm:aspect-[4/3] md:aspect-[16/11] w-full overflow-hidden rounded-md border border-slate-200/70 bg-navy/5">
              <Image
                src="/images/governance-oversight.jpg"
                alt="Entity & Reference Disclosures — formal documentary sign-off and verification"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>

            {/* Overlapping Content Panel */}
            <div className="relative z-10 -mt-20 sm:-mt-24 md:-mt-20 lg:-mt-24 mx-4 sm:mx-5 md:mx-3 lg:mx-5 flex-1 flex flex-col justify-between rounded-md border border-[#E5E3DC] bg-[#F8F7F4] p-6 sm:p-7 lg:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.05)]">
              <div>
                <h3 className="font-heading text-xl sm:text-[22px] font-bold tracking-tight text-navy leading-snug">
                  Entity &amp; Reference Disclosures
                </h3>
                <p className="mt-3.5 text-sm sm:text-[14.5px] leading-relaxed text-navy2/90">
                  Company registration identifiers, legal entity spelling, verified corporate addresses, and confirmed partner names are documented through formal business channels upon documentary sign-off.
                </p>
              </div>

              {/* Understated In-Card Navigation Link */}
              <div className="mt-6 pt-4 border-t border-navy/10">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy hover:text-orange"
                >
                  <span className="text-orange font-bold font-mono text-sm" aria-hidden="true">&gt;</span>
                  <span>Contact our team</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Supporting CTA Placement Below Cards */}
        <div className="mt-14 sm:mt-16 flex flex-wrap items-center justify-center gap-4 text-center">
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-navy/25 bg-white px-6 py-2.5 text-sm font-semibold text-navy shadow-xs"
          >
            Contact our team
          </Link>
          <Link
            href="/partnerships/apply"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-orange bg-orange px-6 py-2.5 text-sm font-semibold text-white shadow-xs"
          >
            <span>Apply as a partner</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CrossBorderDeliveryCorridor;
