"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceCapability, ServiceDetail } from "@/lib/services-data";
import { getServiceImage } from "@/lib/services-data";

export type AsymmetricGridLayout =
  | "it"
  | "healthcare"
  | "financial"
  | "backoffice"
  | "auto";

/**
 * Approved asymmetric image-grid for service cards:
 * - Large card on the left: occupying full height of grid.
 * - Two-column area on the right: smaller cards arranged in a balanced grid.
 * - Wide bottom card / horizontal stretched card: spanning appropriate columns.
 * - Card content: ONLY service name and circular navigation arrow.
 * - Full-bleed photographs with dark gradient overlay for high contrast and readability.
 * - Controlled CSS Grid auto-rows preventing oversized stretching.
 */
export function AsymmetricServiceGrid({
  services,
  layoutVariant = "auto",
}: {
  services: readonly ServiceDetail[];
  layoutVariant?: AsymmetricGridLayout;
}) {
  const count = services.length;

  const getPlacementClass = (
    index: number
  ): { container: string; isFeatured: boolean; isWide: boolean } => {
    // 6 services (e.g. IT & Technology Solutions): 3-column asymmetric editorial layout
    if (count === 6 || layoutVariant === "it") {
      switch (index) {
        case 0:
          return {
            container:
              "sm:col-span-2 lg:col-span-1 lg:col-start-1 lg:row-start-1 lg:row-span-3 min-h-[220px] sm:min-h-[260px] lg:min-h-0",
            isFeatured: true,
            isWide: false,
          };
        case 1:
          return {
            container:
              "sm:col-span-1 lg:col-span-1 lg:col-start-2 lg:row-start-1 min-h-[140px] sm:min-h-[150px] lg:min-h-0",
            isFeatured: false,
            isWide: false,
          };
        case 2:
          return {
            container:
              "sm:col-span-1 lg:col-span-1 lg:col-start-3 lg:row-start-1 min-h-[140px] sm:min-h-[150px] lg:min-h-0",
            isFeatured: false,
            isWide: false,
          };
        case 3:
          return {
            container:
              "sm:col-span-1 lg:col-span-1 lg:col-start-2 lg:row-start-2 min-h-[140px] sm:min-h-[150px] lg:min-h-0",
            isFeatured: false,
            isWide: false,
          };
        case 4:
          return {
            container:
              "sm:col-span-1 lg:col-span-1 lg:col-start-3 lg:row-start-2 min-h-[140px] sm:min-h-[150px] lg:min-h-0",
            isFeatured: false,
            isWide: false,
          };
        case 5:
          return {
            container:
              "sm:col-span-2 lg:col-span-2 lg:col-start-2 lg:row-start-3 min-h-[140px] sm:min-h-[150px] lg:min-h-0",
            isFeatured: false,
            isWide: true,
          };
        default:
          return {
            container: "min-h-[140px] sm:min-h-[150px] lg:min-h-0",
            isFeatured: false,
            isWide: false,
          };
      }
    }

    // 3 services (e.g. Banking, Mortgage & Fund operations):
    // Left: Tall 2-row card; Right: 2 stacked wide cards spanning 2 columns
    if (count === 3 || layoutVariant === "financial") {
      switch (index) {
        case 0:
          return {
            container:
              "sm:col-span-2 lg:col-span-1 lg:col-start-1 lg:row-start-1 lg:row-span-2 min-h-[200px] sm:min-h-[240px] lg:min-h-0",
            isFeatured: true,
            isWide: false,
          };
        case 1:
          return {
            container:
              "sm:col-span-1 lg:col-span-2 lg:col-start-2 lg:row-start-1 min-h-[140px] sm:min-h-[150px] lg:min-h-0",
            isFeatured: false,
            isWide: true,
          };
        case 2:
          return {
            container:
              "sm:col-span-1 lg:col-span-2 lg:col-start-2 lg:row-start-2 min-h-[140px] sm:min-h-[150px] lg:min-h-0",
            isFeatured: false,
            isWide: true,
          };
        default:
          return {
            container: "min-h-[140px] sm:min-h-[150px] lg:min-h-0",
            isFeatured: false,
            isWide: false,
          };
      }
    }

    // 2 services with Back-office variant:
    // Left: Wide card spanning 2 columns; Right: Tall 1-column card
    if (layoutVariant === "backoffice") {
      switch (index) {
        case 0:
          return {
            container:
              "sm:col-span-1 lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:row-span-2 min-h-[200px] sm:min-h-[240px] lg:min-h-0",
            isFeatured: true,
            isWide: true,
          };
        case 1:
          return {
            container:
              "sm:col-span-1 lg:col-span-1 lg:col-start-3 lg:row-start-1 lg:row-span-2 min-h-[200px] sm:min-h-[240px] lg:min-h-0",
            isFeatured: false,
            isWide: false,
          };
        default:
          return {
            container: "min-h-[140px] sm:min-h-[150px] lg:min-h-0",
            isFeatured: false,
            isWide: false,
          };
      }
    }

    // 2 services (Healthcare administration & coding or default 2-card):
    // Left: Tall 1-column card; Right: Wide card spanning 2 columns
    if (count === 2 || layoutVariant === "healthcare") {
      switch (index) {
        case 0:
          return {
            container:
              "sm:col-span-1 lg:col-span-1 lg:col-start-1 lg:row-start-1 lg:row-span-2 min-h-[200px] sm:min-h-[240px] lg:min-h-0",
            isFeatured: true,
            isWide: false,
          };
        case 1:
          return {
            container:
              "sm:col-span-1 lg:col-span-2 lg:col-start-2 lg:row-start-1 lg:row-span-2 min-h-[200px] sm:min-h-[240px] lg:min-h-0",
            isFeatured: false,
            isWide: true,
          };
        default:
          return {
            container: "min-h-[140px] sm:min-h-[150px] lg:min-h-0",
            isFeatured: false,
            isWide: false,
          };
      }
    }

    // Fallback for 1 card
    return {
      container: "col-span-full min-h-[200px]",
      isFeatured: true,
      isWide: true,
    };
  };

  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid lg:grid-cols-3 lg:auto-rows-[140px]">
      {services.map((service, index) => {
        const image = getServiceImage(service.slug);
        const { container, isFeatured, isWide } = getPlacementClass(index);

        return (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-xl bg-navy p-4 outline-none transition-all duration-300 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 sm:p-5 ${container}`}
          >
            {/* Full-bleed background photograph */}
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={
                isFeatured || isWide
                  ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
                  : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              }
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />

            {/* Consistent dark navy gradient overlay ensuring high text readability */}
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#061028]/95 via-[#061028]/50 to-transparent transition-opacity duration-300 group-hover:opacity-90"
            />

            {/* Bottom-left title and subtle hover arrow indicator — SERVICE NAME ONLY */}
            <div className="relative z-10 mt-auto flex items-end justify-between gap-3">
              <h4
                className={`font-heading font-semibold leading-snug !text-white transition-colors duration-200 group-hover:!text-orange ${
                  isFeatured
                    ? "text-lg sm:text-xl lg:text-2xl"
                    : isWide
                    ? "text-base sm:text-lg"
                    : "text-sm sm:text-base"
                }`}
              >
                {service.title}
              </h4>

              <span
                aria-hidden="true"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-xs transition-all duration-200 group-hover:border-orange group-hover:bg-orange group-hover:text-navy group-hover:translate-x-0.5"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export const AccentureDomainMasonry = AsymmetricServiceGrid;

/**
 * Clean capability and governance checklist cards used on service detail pages
 * displaying clear, assessed criteria in a balanced 2-column layout.
 */
export function CapabilityAccordion({
  capabilities,
}: {
  capabilities: readonly ServiceCapability[];
  useCases?: readonly string[];
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {capabilities.map((cap) => (
        <div
          key={cap.title}
          className="border border-line bg-white p-6 sm:p-7 shadow-xs transition-colors duration-200 hover:border-navy/40"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-magenta">
            Assessed Capability
          </p>
          <h3 className="mt-1.5 font-heading text-xl font-bold text-navy">
            {cap.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-navy2">
            {cap.description}
          </p>
        </div>
      ))}
    </div>
  );
}
