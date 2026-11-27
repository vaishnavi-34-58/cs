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
      "High-volume digitization, XML conversion, document indexing, metadata tagging, and multi-pass verification workflows.",
  },
  {
    num: "02",
    slug: "back-office-support",
    title: "Back-office Support",
    shortSummary:
      "Structured administrative processing, order management, vendor coordination, billing reconciliation, and ongoing operational queues.",
  },
] as const;

export function DocumentProcessingTwoColumnCards() {
  return (
    <div
      className={`w-full ${SANS} [&_h3]:![font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] [&_h4]:![font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] [&_p]:![font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] [&_span]:![font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif]`}
    >
      {/* Centered Section Header Matching Reference Layout */}
      <div className="mx-auto max-w-3xl text-center mb-10 sm:mb-12">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">
          High-Volume Digitization &amp; Operational Support
        </p>
        <h3 className="mt-2 text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-navy">
          Document processing &amp; corporate back-office
        </h3>
        <p className="mt-3 text-[14.5px] sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          High-volume data capture, document indexing, schema-compliant format conversion, and structured corporate back-office administration workflows.
        </p>
      </div>

      {/* Two-Column Responsive Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-8 items-stretch">
        {CARDS_DATA.map((card) => {
          const image = getServiceImage(card.slug);

          return (
            <Link
              key={card.slug}
              href={`/services/${card.slug}`}
              className="group relative isolate flex flex-col justify-between overflow-hidden rounded-[28px] sm:rounded-[34px] border border-slate-200/80 bg-gradient-to-br from-[#F7FAFE] via-[#FFFFFF] to-[#EFF4FB] p-7 sm:p-9 lg:p-10 shadow-xs transition-all duration-300 hover:border-orange/60 hover:shadow-xl hover:-translate-y-1 min-h-[340px] sm:min-h-[360px]"
            >
              {/* Soft Pastel Iridescent Ambient Gradient Layers Matching Reference */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-50 bg-[linear-gradient(115deg,transparent_20%,rgba(255,255,255,0.95)_45%,rgba(224,242,254,0.45)_50%,transparent_75%)]"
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
              <div className="relative z-10 max-w-[62%] sm:max-w-[60%]">
                <div className="flex items-baseline gap-2.5 sm:gap-3">
                  <span className="text-xl sm:text-2xl font-bold text-slate-900 shrink-0">
                    {card.num}
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 leading-snug group-hover:text-orange transition-colors">
                    {card.title}
                  </h4>
                </div>

                <p className="mt-3.5 text-xs sm:text-[14px] leading-relaxed text-slate-600 line-clamp-3 sm:line-clamp-4">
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

              {/* Lower-Right Visual: Circular Masked Asset with White Border & Subtle Shadow */}
              <div className="absolute -bottom-6 -right-6 sm:-bottom-8 sm:-right-8 h-40 w-40 sm:h-52 sm:w-52 lg:h-56 lg:w-56 overflow-hidden rounded-full border-[5px] border-white shadow-xl shadow-slate-300/40 ring-1 ring-slate-200/60 transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-translate-x-1 group-hover:-translate-y-1">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 160px, (max-width: 1024px) 210px, 230px"
                  className="object-cover"
                  loading="eager"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#080B2E]/15 via-transparent to-transparent"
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
