"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceDetail } from "@/lib/services-data";
import { getServiceImage } from "@/lib/services-data";

/**
 * Clean, symmetrical image grid for Healthcare Administration & Coding
 * and Document Processing & Corporate Back-office:
 * - Equal-sized images with consistent, symmetrical aspect ratio.
 * - Matching heights and widths, consistent alignment and spacing across both sections.
 * - Balanced, uniform grid layout (2 equal columns on tablet/desktop, stacked on mobile).
 * - Full-bleed photographs with dark navy gradient overlay ensuring high text contrast.
 * - Bottom-left service title and subtle circular navigation arrow.
 */
export function SymmetricalServiceGrid({
  services,
}: {
  services: readonly ServiceDetail[];
}) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:gap-7">
      {services.map((service) => {
        const image = getServiceImage(service.slug);

        return (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="group relative isolate flex w-full flex-col justify-end overflow-hidden rounded-xl bg-navy p-5 sm:p-6 outline-none transition-all duration-300 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 h-[220px] sm:h-[240px] lg:h-[260px]"
          >
            {/* Full-bleed background photograph with cover object-fit */}
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />

            {/* Consistent dark navy gradient overlay for text readability */}
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#061028]/95 via-[#061028]/45 to-transparent transition-opacity duration-300 group-hover:opacity-90"
            />

            {/* Bottom-left title and subtle hover arrow indicator */}
            <div className="relative z-10 mt-auto flex items-end justify-between gap-3">
              <h4 className="font-heading font-semibold leading-snug !text-white transition-colors duration-200 group-hover:!text-orange text-lg sm:text-xl lg:text-2xl">
                {service.title}
              </h4>

              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-xs transition-all duration-200 group-hover:border-orange group-hover:bg-orange group-hover:text-navy group-hover:translate-x-0.5"
              >
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
