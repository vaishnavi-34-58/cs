"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type FinancialOperationItem = {
  name: string;
  href: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

const FINANCIAL_OPERATIONS: readonly FinancialOperationItem[] = [
  {
    name: "Banking Operations",
    href: "/services/banking-kyc-operations",
    description:
      "Structured Know Your Customer file reviews, identity document verification, screening checks, and periodic account refresh workflows aligned with client compliance standards.",
    imageSrc: "/images/banking-kyc.jpg",
    imageAlt:
      "Compliance analyst verifying banking KYC identity documentation against a structured checklist",
  },
  {
    name: "Mortgage Operations",
    href: "/services/mortgage-operations",
    description:
      "Loan file indexing, income and bank statement verification, pre-underwriting support, title tracking, and post-closing quality review workflows for lending teams.",
    imageSrc: "/images/mortgage-operations.jpg",
    imageAlt:
      "Mortgage operations specialist reviewing residential loan file documents",
  },
  {
    name: "Mutual Fund Operations",
    href: "/services/mutual-fund-operations",
    description:
      "Fund administration back-office support covering investor account upkeep, daily transaction and cash matching, and regular operational reporting.",
    imageSrc: "/images/mutual-fund-operations.jpg",
    imageAlt:
      "Mutual fund operations analyst presenting account matching and reporting records",
  },
];

export function FinancialOperationsThreeCard() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const syncScrollControls = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    syncScrollControls();
    window.addEventListener("resize", syncScrollControls);
    return () => window.removeEventListener("resize", syncScrollControls);
  }, [syncScrollControls]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(320, Math.round(el.clientWidth * 0.62));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div>
      {/* Header bar aligned flush with page container: bold left heading, circular top-right prev/next arrows */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-t border-navy/15 pt-6">
        <h3 className="font-heading text-2xl font-bold leading-[1.15] tracking-tight text-navy sm:text-3xl lg:text-[34px]">
          Banking, mortgage &amp; fund operations
        </h3>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label="Previous financial operation"
            disabled={!canScrollPrev}
            onClick={() => scrollByStep(-1)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/20 bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange disabled:cursor-not-allowed disabled:opacity-35 sm:h-11 sm:w-11"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next financial operation"
            disabled={!canScrollNext}
            onClick={() => scrollByStep(1)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/20 bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange disabled:cursor-not-allowed disabled:opacity-35 sm:h-11 sm:w-11"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#EBE6DC] bg-[#FAF7F2] py-8 sm:rounded-3xl sm:py-10 lg:py-12">
        {/* Horizontal image-led carousel: alternating content card + prominent image card */}
        <div
          ref={scrollerRef}
          onScroll={syncScrollControls}
          role="region"
          aria-label="Banking, mortgage, and fund operations carousel"
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-1 sm:gap-5 sm:px-10 lg:px-12 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
        {FINANCIAL_OPERATIONS.map((item) => (
          <Fragment key={item.name}>
            {/* Alternating Content Card */}
            <Link
              href={item.href}
              className="group flex h-[280px] w-[265px] shrink-0 snap-start flex-col justify-between rounded-2xl bg-[#EBE9E3] p-6 transition-colors duration-200 hover:bg-[#E4E1D8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange sm:h-[310px] sm:w-[295px] sm:rounded-[20px] sm:p-7 lg:h-[330px] lg:w-[310px]"
            >
              <h4 className="font-heading text-xl font-bold leading-snug tracking-tight text-navy transition-colors group-hover:text-magenta sm:text-2xl">
                {item.name}
              </h4>

              <p className="text-xs leading-relaxed text-navy2/90 sm:text-sm">
                {item.description}
              </p>
            </Link>

            {/* Alternating Image Card */}
            <Link
              href={item.href}
              aria-label={`View ${item.name}`}
              className="relative h-[280px] w-[300px] shrink-0 snap-start overflow-hidden rounded-2xl border border-navy/10 bg-navy/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange sm:h-[310px] sm:w-[390px] sm:rounded-[20px] lg:h-[330px] lg:w-[440px]"
            >
              <Image
                src={item.imageSrc}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 640px) 300px, (max-width: 1024px) 390px, 440px"
                className="object-cover"
              />
            </Link>
          </Fragment>
        ))}
        </div>
      </div>
    </div>
  );
}
