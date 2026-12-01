import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { isExternalImageUrl, type CmsHeroData } from "@/lib/cms";
import { IMAGES } from "@/lib/images";

export function HomeHero({ cmsHero }: { cmsHero?: CmsHeroData | null } = {}) {
  const headlineLine1 = cmsHero?.headlineLine1 || "Connecting Global Opportunities";
  const headlineLine2 = cmsHero
    ? cmsHero.headlineLine2
    : "with Delivery Excellence";
  const supportingText =
    cmsHero?.supportingText ||
    "CoralSwift connects project requirements with delivery expertise through strategic collaboration.";
  const primaryCta = cmsHero?.primaryCta ?? {
    label: "Discuss a Project",
    href: "/project-opportunities",
  };
  const secondaryCta = cmsHero?.secondaryCta ?? {
    label: "Become a Partner",
    href: "/partnerships/apply",
  };
  const heroSrc = cmsHero?.imageSrc || IMAGES.homeHero.src;
  const heroAlt = cmsHero?.imageAlt || IMAGES.homeHero.alt;

  return (
    <section
      aria-label="CoralSwift Overview"
      className="relative isolate flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#06081B] text-white"
    >
      {/* Background Corporate Collaboration Photograph */}
      {isExternalImageUrl(heroSrc) ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={heroSrc}
          alt={heroAlt}
          className="absolute inset-0 h-full w-full object-cover object-[center_30%] pointer-events-none select-none"
        />
      ) : (
        <Image
          src={heroSrc}
          alt={heroAlt}
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-[center_30%] pointer-events-none select-none"
        />
      )}

      {/* Layered Sophisticated Overlays — Denara Group Cinematic Reference */}
      {/* 1. Base dark tone */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#06081B]/60 pointer-events-none"
      />

      {/* 2. Directional horizontal gradient for left-aligned text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#06081B]/95 via-[#06081B]/75 to-[#06081B]/30 pointer-events-none"
      />

      {/* 3. Subtle vertical gradient for nav clearance and bottom transition */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#06081B]/70 via-transparent to-[#06081B]/90 pointer-events-none"
      />

      {/* Top spacer for transparent navigation clearance */}
      <div aria-hidden="true" className="h-20 sm:h-24 lg:h-28 shrink-0" />

      {/* Hero Content Container */}
      <div className="relative shell my-auto w-full py-12 sm:py-16 lg:py-20">
        <div className="max-w-5xl xl:max-w-6xl">
          {/* Headline in Plus Jakarta Sans with intentional editorial line breaks */}
          <h1
            className="font-heading font-bold text-white text-[2.25rem] xs:text-[2.65rem] sm:text-[3.25rem] md:text-[3.75rem] lg:text-[4.25rem] xl:text-[4.75rem] 2xl:text-[5.25rem] leading-[1.08] tracking-[-0.02em] drop-shadow-[0_2px_18px_rgba(0,0,0,0.6)]"
          >
            <span className="block whitespace-normal lg:whitespace-nowrap">{headlineLine1}</span>
            {headlineLine2 && (
              <span className="block font-medium text-white/95">{headlineLine2}</span>
            )}
          </h1>

          {/* Supporting text in Manrope */}
          <p className="mt-6 sm:mt-8 max-w-xl text-base sm:text-lg lg:text-[1.125rem] font-sans font-normal leading-relaxed text-white/85 text-pretty drop-shadow-[0_1px_8px_rgba(0,0,0,0.5)]">
            {supportingText}
          </p>

          {/* Minimal, restrained CTA treatment */}
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4 sm:gap-5">
            <Link
              href={primaryCta.href}
              className="group inline-flex items-center gap-2.5 bg-white px-6 py-3.5 text-sm font-medium text-navy transition-all duration-200 hover:bg-white/90 hover:shadow-[0_4px_24px_rgba(255,255,255,0.18)]"
            >
              <span>{primaryCta.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href={secondaryCta.href}
              className="group inline-flex items-center gap-2.5 border border-white/40 bg-white/5 backdrop-blur-sm px-6 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:border-white hover:bg-white/15"
            >
              <span>{secondaryCta.label}</span>
              <ArrowUpRight
                className="h-4 w-4 text-white/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom breathing space */}
      <div aria-hidden="true" className="h-8 sm:h-12 lg:h-16 shrink-0" />
    </section>
  );
}
