"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getServiceImage } from "@/lib/services-data";

const SANS =
  "font-[system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif]";

const CARDS_DATA = [
  {
    num: "01",
    slug: "data-entry-and-document-processing",
    title: "Data Entry and Document Processing",
    shortSummary:
      "High-volume data digitization, XML conversion, document indexing, metadata tagging, and multi-pass verification workflows.",
  },
  {
    num: "02",
    slug: "back-office-support",
    title: "Back-office Support",
    shortSummary:
      "Structured corporate administration, order management, vendor coordination, billing reconciliation, and operational queues.",
  },
] as const;

export function DocumentProcessingTwoColumnCards() {
  return (
    <div
      className={`w-full ${SANS} [&_h3]:![font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] [&_h4]:![font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] [&_p]:![font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] [&_span]:![font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif]`}
    >
      {/* Centered Section Header Matching Reference Layout */}
      <div className="mx-auto max-w-3xl text-center mb-10 sm:mb-14">
        <div className="flex items-center justify-center gap-2 sm:gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-magenta mb-2.5">
          <span>Operational Workflows</span>
          <span className="text-slate-300 font-light select-none" aria-hidden="true">⇢</span>
          <span>Enterprise Execution</span>
        </div>
        <h3 className="text-2xl sm:text-3xl lg:text-[38px] font-bold tracking-tight text-navy flex items-center justify-center gap-2.5 sm:gap-3.5 flex-wrap">
          <span>Document processing</span>
          <span className="text-slate-300 font-light text-xl sm:text-2xl select-none" aria-hidden="true">⇢</span>
          <span>Corporate back-office</span>
        </h3>
        <p className="mt-3 text-[14.5px] sm:text-base text-navy2/80 max-w-2xl mx-auto leading-relaxed">
          High-volume data capture, document indexing, schema-compliant format conversion, and structured corporate back-office administration workflows.
        </p>
      </div>

      {/* Two-Column Responsive Card Grid: Desktop 2 cols, Tablet 2 cols, Mobile 1 col */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-8 items-stretch">
        {CARDS_DATA.map((card) => {
          const image = getServiceImage(card.slug);

          return (
            <Link
              key={card.slug}
              href={`/services/${card.slug}`}
              className="group relative isolate flex flex-col justify-between overflow-hidden rounded-[28px] sm:rounded-[34px] border border-slate-200/80 bg-gradient-to-br from-[#F6FAFE] via-[#FFFFFF] to-[#EFF5FC] p-6 sm:p-8 lg:p-10 shadow-xs transition-all duration-300 hover:border-orange/60 hover:shadow-xl hover:-translate-y-1 min-h-[380px] sm:min-h-[410px] md:min-h-[430px] lg:min-h-[390px]"
            >
              {/* Soft Pastel Iridescent Diagonal Gradient Layers Matching Reference */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-45 bg-[linear-gradient(125deg,transparent_15%,rgba(224,242,254,0.6)_35%,rgba(240,253,244,0.5)_55%,rgba(245,243,255,0.6)_75%,transparent_90%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -left-16 h-52 w-52 rounded-full bg-gradient-to-br from-cyan-200/25 via-blue-200/20 to-transparent blur-2xl opacity-70 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-10 h-64 w-64 rounded-full bg-gradient-to-tl from-purple-200/30 via-cyan-200/20 to-transparent blur-2xl"
              />

              {/* Top-Left Content: Number, Service Title, Description & Action */}
              <div className="relative z-10 max-w-[56%] sm:max-w-[54%] md:max-w-[52%] lg:max-w-[56%]">
                <div className="flex items-baseline gap-2 sm:gap-2.5">
                  <span className="text-xl sm:text-2xl font-bold text-slate-900 shrink-0">
                    {card.num}
                  </span>
                  <h4 className="text-lg sm:text-xl lg:text-2xl font-bold tracking-tight text-slate-900 leading-snug group-hover:text-orange transition-colors">
                    {card.title}
                  </h4>
                </div>

                <p className="mt-3 text-xs sm:text-[13.5px] lg:text-[14px] leading-relaxed text-slate-600 line-clamp-3 sm:line-clamp-4">
                  {card.shortSummary}
                </p>

                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-orange group-hover:text-navy transition-colors">
                  <span>Explore capability</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Lower-Right Visual: Sleek Rounded Visual perfectly proportioned to avoid text overlap */}
              <div className="absolute bottom-0 right-0 h-36 w-36 sm:h-44 sm:w-44 md:h-44 md:w-44 lg:h-56 lg:w-56 overflow-hidden rounded-tl-[36px] sm:rounded-tl-[44px] rounded-br-[28px] sm:rounded-br-[34px] border-t border-l border-white/80 shadow-lg shadow-slate-200/50 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 150px, (max-width: 1024px) 180px, 230px"
                  className="object-cover"
                  loading="eager"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#080B2E]/10 via-transparent to-white/10"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export { DocumentProcessingTwoColumnCards as DocumentProcessingAlternatingRows };
