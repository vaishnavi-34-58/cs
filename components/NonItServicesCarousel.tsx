"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceDetail } from "@/lib/services-data";
import { getServiceImage } from "@/lib/services-data";

/**
 * Non-IT Business Operations 3-Column Asymmetrical Masonry Grid:
 * Matches the reference composition precisely:
 *
 * Left column:
 * - Row 1 & 2 (tall): Medical Coding and Billing
 * - Row 3 (regular): Mortgage Operations
 *
 * Middle column:
 * - Row 1 (regular): Healthcare Support
 * - Row 2 (regular): Banking KYC Operations
 * - Row 3 (regular): Mutual Fund Operations
 *
 * Right column:
 * - Row 1 (regular): Data Entry and Document Processing
 * - Row 2 & 3 (tall): Back-office Support
 *
 * Spacing and proportions:
 * - 3 rows of 190px with 18px gutters (total column height = 606px).
 * - All 3 columns terminate at the exact same bottom line.
 * - Minimal top-right arrow icon and bottom-left title with Coral Swift orange hover accent.
 * - Full-bleed photographs with dark navy gradient overlay.
 */

const ORDERED_SLUGS = [
  "medical-coding-and-billing", // 0: Left col, rows 1-2 (tall)
  "mortgage-operations", // 1: Left col, row 3 (regular)
  "healthcare-support", // 2: Mid col, row 1 (regular)
  "banking-kyc-operations", // 3: Mid col, row 2 (regular)
  "mutual-fund-operations", // 4: Mid col, row 3 (regular)
  "data-entry-and-document-processing", // 5: Right col, row 1 (regular)
  "back-office-support", // 6: Right col, rows 2-3 (tall)
] as const;

const GRID_PLACEMENT = [
  // 0: Medical Coding and Billing (Left col, tall: spans rows 1-2)
  "sm:col-span-2 lg:col-start-1 lg:col-span-1 lg:row-start-1 lg:row-span-2 min-h-[220px] sm:min-h-[260px] lg:min-h-0",
  // 1: Mortgage Operations (Left col, regular: row 3)
  "sm:col-span-1 lg:col-start-1 lg:col-span-1 lg:row-start-3 lg:row-span-1 min-h-[160px] sm:min-h-[170px] lg:min-h-0",
  // 2: Healthcare Support (Mid col, regular: row 1)
  "sm:col-span-1 lg:col-start-2 lg:col-span-1 lg:row-start-1 lg:row-span-1 min-h-[160px] sm:min-h-[170px] lg:min-h-0",
  // 3: Banking KYC Operations (Mid col, regular: row 2)
  "sm:col-span-1 lg:col-start-2 lg:col-span-1 lg:row-start-2 lg:row-span-1 min-h-[160px] sm:min-h-[170px] lg:min-h-0",
  // 4: Mutual Fund Operations (Mid col, regular: row 3)
  "sm:col-span-1 lg:col-start-2 lg:col-span-1 lg:row-start-3 lg:row-span-1 min-h-[160px] sm:min-h-[170px] lg:min-h-0",
  // 5: Data Entry and Document Processing (Right col, regular: row 1)
  "sm:col-span-1 lg:col-start-3 lg:col-span-1 lg:row-start-1 lg:row-span-1 min-h-[160px] sm:min-h-[170px] lg:min-h-0",
  // 6: Back-office Support (Right col, tall: spans rows 2-3)
  "sm:col-span-1 lg:col-start-3 lg:col-span-1 lg:row-start-2 lg:row-span-2 min-h-[220px] sm:min-h-[170px] lg:min-h-0",
] as const;

export function NonItServicesCarousel({
  services,
}: {
  services: readonly ServiceDetail[];
}) {
  const serviceMap = new Map(services.map((s) => [s.slug, s]));
  const displayServices = ORDERED_SLUGS.map((slug) => serviceMap.get(slug)).filter(
    (s): s is ServiceDetail => Boolean(s)
  );

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid lg:grid-cols-3 lg:grid-rows-[190px_190px_190px] lg:auto-rows-[190px] lg:gap-[18px]">
      {displayServices.map((service, index) => {
        const image = getServiceImage(service.slug);
        const isTall = index === 0 || index === 6;

        return (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-xl bg-navy p-4 outline-none transition-all duration-300 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 active:scale-[0.99] sm:p-5 ${
              GRID_PLACEMENT[index] ?? "min-h-[160px]"
            }`}
          >
            {/* Full-bleed background photograph */}
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={
                isTall
                  ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 33vw"
                  : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              }
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />

            {/* Dark navy gradient overlay ensuring high text readability */}
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#061028]/95 via-[#061028]/45 to-transparent transition-opacity duration-300 group-hover:opacity-90"
            />

            {/* Clean top-right arrow matching reference screenshot */}
            <span
              aria-hidden="true"
              className="absolute top-3.5 right-3.5 z-10 text-white/70 transition-all duration-200 group-hover:text-orange group-hover:translate-x-0.5 sm:top-4 sm:right-4"
            >
              <ArrowRight className="h-4 w-4" />
            </span>

            {/* Bottom-left title only — no badges, tags, or descriptions */}
            <div className="relative z-10 mt-auto text-left">
              <h4
                className={`font-heading font-semibold leading-snug !text-white transition-colors duration-200 group-hover:!text-orange ${
                  isTall ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
                }`}
              >
                {service.title}
              </h4>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
