import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { isExternalImageUrl } from "@/lib/cms";
import { IMAGES } from "@/lib/images";

const BOTTOM_NAV_CARDS = [
  {
    label: "Vision & Mission",
    href: "#purpose",
  },
  {
    label: "Core Principles",
    href: "#principles",
  },
  {
    label: "Operating Model",
    href: "#operating-model",
  },
  {
    label: "Delivery Corridor",
    href: "#corridor",
  },
  {
    label: "Explore Solutions",
    href: "/services",
  },
  {
    label: "Review Partnerships",
    href: "/partnerships",
  },
];

export function AboutWalkerHero({
  cmsTitle,
  cmsLead,
  cmsImageSrc,
  cmsImageAlt,
}: {
  cmsTitle?: string;
  cmsLead?: string;
  cmsImageSrc?: string;
  cmsImageAlt?: string;
} = {}) {
  const heroSrc = cmsImageSrc || IMAGES.aboutHero.src;
  const heroAlt = cmsImageAlt || IMAGES.aboutHero.alt;

  return (
    <section
      id="overview"
      aria-label="About Coral Swift overview"
      className="relative overflow-hidden bg-[#061028] text-white min-h-[calc(100vh-80px)] flex flex-col justify-between pt-8 sm:pt-12 lg:pt-14 pb-8 sm:pb-10"
    >
      {/* Full-bleed background corporate team photograph */}
      <div className="absolute inset-0 z-0">
        {isExternalImageUrl(heroSrc) ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={heroSrc}
            alt={heroAlt}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <Image
            src={heroSrc}
            alt={heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        )}
        {/* Dark Navy-Blue Overlay allowing the image to remain visible beneath */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#061028]/95 via-[#061028]/85 to-[#061028]/70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#061028] via-transparent to-[#061028]/60"
        />
      </div>

      {/* Main Content Area */}
      <div className="shell relative z-10 w-full flex-1 flex flex-col justify-between">
        {/* Top/Middle Section */}
        <div className="pt-4 sm:pt-6">
          <div className="max-w-3xl">
            {/* Main Elegant Heading */}
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[50px] xl:text-[56px] font-bold leading-[1.12] tracking-tight text-white max-w-2xl">
              {cmsTitle ? (
                cmsTitle
              ) : (
                <>
                  A platform built on disciplined{" "}
                  <span className="text-orange">cross-border delivery</span>
                </>
              )}
            </h1>

            {/* Concise Supporting Description */}
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-white/80 max-w-xl">
              {cmsLead ||
                "Connecting international business projects with skilled delivery teams through clear standards, practical checks, and step-by-step progress tracking."}
            </p>

            {/* Primary Action CTA Button */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="#purpose"
                className="inline-flex min-h-[46px] items-center gap-2 rounded bg-orange px-7 py-3 text-xs sm:text-sm font-semibold text-navy transition-all duration-200 hover:bg-white hover:text-navy shadow-lg"
              >
                <span>Explore Our Story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Horizontal Navigation Section */}
        <div className="mt-12 sm:mt-14 lg:mt-16 pt-5">
          {/* Section Label & Thin Horizontal Line */}
          <div className="flex items-center gap-4 mb-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/90 shrink-0">
              About Coral Swift
            </span>
            <div className="h-px bg-white/20 flex-1" />
          </div>

          {/* Compact Horizontal Cards in One Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
            {BOTTOM_NAV_CARDS.map((card) => (
              <Link
                key={card.label}
                href={card.href}
                className="group flex items-center justify-between gap-2 rounded border border-white/15 bg-navy/60 px-3.5 py-3 backdrop-blur-sm transition-all hover:border-orange/60 hover:bg-navy/85 hover:shadow-md"
              >
                <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-white/90 group-hover:text-orange transition-colors">
                  {card.label}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-orange/80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
