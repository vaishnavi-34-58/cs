import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { isExternalImageUrl } from "@/lib/cms";
import { IMAGES } from "@/lib/images";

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
      className="relative overflow-hidden bg-[#061028] text-white min-h-[540px] sm:min-h-[600px] lg:min-h-[calc(100vh-80px)] flex items-center pt-28 pb-12 sm:pt-36 sm:pb-16 lg:pt-44 lg:pb-16"
    >
      {/* Full-bleed background corporate team photograph */}
      <div className="absolute inset-0 z-0">
        {isExternalImageUrl(heroSrc) ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={heroSrc}
            alt={heroAlt}
            className="h-full w-full object-cover object-[center_30%] brightness-[1.06] contrast-[1.04]"
          />
        ) : (
          <Image
            src={heroSrc}
            alt={heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_30%] brightness-[1.06] contrast-[1.04]"
          />
        )}
        {/* Subtle navy readability scrim concentrated behind left text while letting the photo stand out */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#061028]/75 via-[#061028]/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#061028]/35 via-transparent to-[#061028]/15"
        />
      </div>

      {/* Main Content Area */}
      <div className="shell relative z-10 w-full">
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
                "International business initiatives are linked with competent delivery teams by explicit standards, realistic checks, and step-by-step progress monitoring."}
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
    </section>
  );
}
