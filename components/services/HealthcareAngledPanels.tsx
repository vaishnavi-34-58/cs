import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getServiceImage } from "@/lib/services-data";

/**
 * Healthcare administration & coding 3-panel angled composition:
 * Matches reference image (media_1795597324329_4636750a.jpg):
 * - One horizontal composition divided into three connected panels.
 * - Left panel: Heading on solid deep navy background with thin orange accent line.
 * - Middle panel: Existing Medical Coding and Billing image with bottom-left title + orange arrow.
 * - Right panel: Existing Healthcare Support image with bottom-left title + orange arrow.
 * - Angled diagonal separators (parallel slanted cuts) between all three panels.
 * - Subtly rounded corners on the overall container.
 * - Completely static: absolutely no animations, hover effects, transitions, or auto-scrolling.
 */
export function HealthcareAngledPanels() {
  const medicalImg = getServiceImage("medical-coding-and-billing");
  const supportImg = getServiceImage("healthcare-support");

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-navy/15 bg-white shadow-card">
      {/* ============================================================
          1. DESKTOP & TABLET LAYOUT (>= md):
             3 angled panels with diagonal separators and equal images
         ============================================================ */}
      <div className="hidden md:flex md:h-[280px] lg:h-[310px] items-stretch w-full">
        {/* Left Panel: Solid Deep Navy with Heading */}
        <div
          className="relative z-20 flex md:w-[34%] lg:w-[32%] shrink-0 flex-col justify-center bg-[#080B2E] p-6 lg:p-8 pr-12 lg:pr-14"
          style={{
            clipPath: "polygon(0 0, 100% 0, calc(100% - 40px) 100%, 0 100%)",
          }}
        >
          <span
            className="block h-1 w-12 rounded-full bg-orange mb-4"
            aria-hidden="true"
          />
          <h3 className="font-heading text-2xl font-bold leading-[1.15] tracking-tight !text-white lg:text-[28px]">
            Healthcare administration &amp; coding
          </h3>
        </div>

        {/* Middle Panel: Medical Coding and Billing image */}
        <div
          className="relative z-10 flex-1 overflow-hidden bg-navy"
          style={{
            clipPath:
              "polygon(40px 0, 100% 0, calc(100% - 40px) 100%, 0 100%)",
            marginLeft: "-34px",
          }}
        >
          <Image
            src={medicalImg.src}
            alt={medicalImg.alt}
            fill
            sizes="(max-width: 1024px) 35vw, 35vw"
            className="object-cover"
          />
          {/* Subtle dark gradient overlay at bottom for text contrast */}
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#061028]/95 via-[#061028]/35 to-transparent pointer-events-none"
          />
          {/* Service name & small orange arrow */}
          <Link
            href="/services/medical-coding-and-billing"
            className="absolute bottom-5 left-12 lg:left-14 z-20 inline-flex items-center gap-2 text-white font-heading font-semibold text-base lg:text-lg"
          >
            <h4 className="font-heading font-semibold text-base lg:text-lg !text-white">
              Medical Coding and Billing
            </h4>
            <ArrowRight className="h-4 w-4 text-orange shrink-0" aria-hidden="true" />
          </Link>
        </div>

        {/* Right Panel: Healthcare Support image */}
        <div
          className="relative z-10 flex-1 overflow-hidden bg-navy"
          style={{
            clipPath: "polygon(40px 0, 100% 0, 100% 100%, 0 100%)",
            marginLeft: "-34px",
          }}
        >
          <Image
            src={supportImg.src}
            alt={supportImg.alt}
            fill
            sizes="(max-width: 1024px) 35vw, 35vw"
            className="object-cover"
          />
          {/* Subtle dark gradient overlay at bottom for text contrast */}
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#061028]/95 via-[#061028]/35 to-transparent pointer-events-none"
          />
          {/* Service name & small orange arrow */}
          <Link
            href="/services/healthcare-support"
            className="absolute bottom-5 left-12 lg:left-14 z-20 inline-flex items-center gap-2 text-white font-heading font-semibold text-base lg:text-lg"
          >
            <h4 className="font-heading font-semibold text-base lg:text-lg !text-white">
              Healthcare Support
            </h4>
            <ArrowRight className="h-4 w-4 text-orange shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* ============================================================
          2. MOBILE LAYOUT (< md):
             Stacked 3 connected panels retaining exact visual hierarchy
         ============================================================ */}
      <div className="md:hidden flex flex-col w-full divide-y divide-white/15">
        {/* Navy Header Panel */}
        <div className="bg-[#080B2E] p-6 text-white">
          <span
            className="block h-1 w-10 rounded-full bg-orange mb-3"
            aria-hidden="true"
          />
          <h3 className="font-heading text-xl font-bold leading-tight !text-white">
            Healthcare administration &amp; coding
          </h3>
        </div>

        {/* Middle Image Panel */}
        <div className="relative h-[200px] w-full overflow-hidden bg-navy">
          <Image
            src={medicalImg.src}
            alt={medicalImg.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#061028]/95 via-[#061028]/35 to-transparent pointer-events-none"
          />
          <Link
            href="/services/medical-coding-and-billing"
            className="absolute bottom-4 left-5 z-10 inline-flex items-center gap-2 text-white font-heading font-semibold text-base"
          >
            <h4 className="font-heading font-semibold text-base !text-white">
              Medical Coding and Billing
            </h4>
            <ArrowRight className="h-4 w-4 text-orange shrink-0" aria-hidden="true" />
          </Link>
        </div>

        {/* Right Image Panel */}
        <div className="relative h-[200px] w-full overflow-hidden bg-navy">
          <Image
            src={supportImg.src}
            alt={supportImg.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#061028]/95 via-[#061028]/35 to-transparent pointer-events-none"
          />
          <Link
            href="/services/healthcare-support"
            className="absolute bottom-4 left-5 z-10 inline-flex items-center gap-2 text-white font-heading font-semibold text-base"
          >
            <h4 className="font-heading font-semibold text-base !text-white">
              Healthcare Support
            </h4>
            <ArrowRight className="h-4 w-4 text-orange shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
