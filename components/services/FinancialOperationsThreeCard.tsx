"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Editorial-style 3-card layout for Banking, Mortgage & Fund Operations:
 * - Reduced card dimensions for a balanced, premium editorial presentation.
 * - Single horizontal row on desktop with equal dimensions.
 * - All three cards have soft cream background by default (#FAF7F2).
 * - Individual card transitions smoothly to pure white on hover; returns to cream on mouse leave.
 * - Solution names only: Banking Operations, Mortgage Operations, Mutual Fund Operations.
 * - Small navigation arrow alongside the solution name / bottom-right.
 * - Entire card clickable.
 * - No descriptions, subtitles, numbering, or extra content.
 */

const FINANCIAL_CARDS = [
  {
    name: "Banking Operations",
    href: "/services/banking-kyc-operations",
  },
  {
    name: "Mortgage Operations",
    href: "/services/mortgage-operations",
  },
  {
    name: "Mutual Fund Operations",
    href: "/services/mutual-fund-operations",
  },
] as const;

export function FinancialOperationsThreeCard() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3 lg:gap-6">
      {FINANCIAL_CARDS.map((card) => (
        <Link
          key={card.name}
          href={card.href}
          className="group flex min-h-[160px] sm:min-h-[175px] lg:min-h-[185px] flex-col justify-between rounded-xl border border-[#EFECE5] bg-[#FAF7F2] p-6 sm:p-7 transition-all duration-200 hover:border-[#E2E5F0] hover:bg-white hover:shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-magenta"
        >
          <h4 className="font-heading text-xl font-semibold leading-[1.25] tracking-tight text-navy transition-colors duration-200 group-hover:text-magenta sm:text-2xl lg:text-[24px]">
            {card.name}
          </h4>

          <div className="flex items-center justify-end pt-3">
            <ArrowRight
              className="h-5 w-5 text-navy/50 transition-all duration-200 group-hover:translate-x-1 group-hover:text-magenta"
              aria-hidden="true"
            />
          </div>
        </Link>
      ))}
    </div>
  );
}
