import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { isExternalImageUrl, type CmsHeroData } from "@/lib/cms";

type ShowcaseTile = {
  src: string;
  alt: string;
  aspectClass: string;
};

type ShowcaseColumn = {
  id: string;
  directionClass: "animate-hero-marquee-up" | "animate-hero-marquee-down";
  duration: string;
  desktopOnly?: boolean;
  tiles: ShowcaseTile[];
};

/**
 * Exclusive image collection curated solely for the Home page hero showcase.
 * None of these assets are reused in other sections or pages.
 */
const HERO_SHOWCASE_COLUMNS: ShowcaseColumn[] = [
  {
    id: "col-left",
    directionClass: "animate-hero-marquee-up",
    duration: "38s",
    tiles: [
      {
        src: "/images/hero-showcase-01.jpg",
        alt: "Modern enterprise data center corridor with brushed-aluminum and dark-slate server racks",
        aspectClass: "aspect-[4/3]",
      },
      {
        src: "/images/hero-showcase-02.jpg",
        alt: "Dual-monitor software engineering workstation displaying dark-mode code architecture in daylight",
        aspectClass: "aspect-[4/5]",
      },
      {
        src: "/images/hero-showcase-03.jpg",
        alt: "Architectural 3D model of interconnected ceramic and smoked-glass distributed cloud nodes",
        aspectClass: "aspect-[4/3]",
      },
      {
        src: "/images/hero-showcase-04.jpg",
        alt: "Curved ultrawide display in a network operations studio showing global telemetry charts",
        aspectClass: "aspect-[5/4]",
      },
    ],
  },
  {
    id: "col-middle",
    directionClass: "animate-hero-marquee-down",
    duration: "44s",
    tiles: [
      {
        src: "/images/hero-showcase-05.jpg",
        alt: "Structured white and navy fiber-optic patch cables connected to enterprise network switches",
        aspectClass: "aspect-[4/5]",
      },
      {
        src: "/images/hero-showcase-06.jpg",
        alt: "Three systems engineers reviewing cloud architecture diagrams in a sunlit glass technology lab",
        aspectClass: "aspect-[4/3]",
      },
      {
        src: "/images/hero-showcase-07.jpg",
        alt: "Layered frosted glass planes over deep-navy geometric routing traces and copper nodes",
        aspectClass: "aspect-[5/4]",
      },
      {
        src: "/images/hero-showcase-08.jpg",
        alt: "Analyst reviewing enterprise business intelligence charts and operational metrics on a laptop",
        aspectClass: "aspect-[4/3]",
      },
    ],
  },
  {
    id: "col-right",
    directionClass: "animate-hero-marquee-up",
    duration: "50s",
    desktopOnly: true,
    tiles: [
      {
        src: "/images/hero-showcase-09.jpg",
        alt: "Isometric arrangement of modular brushed-aluminum compute blades and navy storage blocks",
        aspectClass: "aspect-[4/3]",
      },
      {
        src: "/images/hero-showcase-10.jpg",
        alt: "Sunlit developer workstation with a vertical test-log display and build pipeline laptop",
        aspectClass: "aspect-[4/5]",
      },
      {
        src: "/images/hero-showcase-11.jpg",
        alt: "Minimalist technology operations corridor with acoustic glass and secure server suite entrance",
        aspectClass: "aspect-[5/4]",
      },
      {
        src: "/images/hero-showcase-12.jpg",
        alt: "Two software systems architects collaborating on a system flow diagram at a wood studio bench",
        aspectClass: "aspect-[4/3]",
      },
    ],
  },
];

function ShowcaseTileMedia({
  tile,
  decorative,
  priority,
}: {
  tile: ShowcaseTile;
  decorative: boolean;
  priority: boolean;
}) {
  const imageAlt = decorative ? "" : tile.alt;

  if (isExternalImageUrl(tile.src)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={tile.src}
        alt={imageAlt}
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <Image
      src={tile.src}
      alt={imageAlt}
      fill
      priority={priority}
      sizes="(max-width: 1024px) 45vw, 20vw"
      quality={85}
      className="object-cover"
    />
  );
}

/**
 * Split-screen Home hero pairing CoralSwift's editorial positioning and CTAs
 * on the left with a multi-column vertical capability showcase on the right.
 */
export function HomeHero({ cmsHero }: { cmsHero?: CmsHeroData | null } = {}) {
  const headlineLine1 =
    cmsHero?.headlineLine1 || "Connecting Global Opportunities";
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

  const columns: ShowcaseColumn[] = cmsHero?.imageSrc
    ? HERO_SHOWCASE_COLUMNS.map((col, idx) =>
        idx === 0
          ? {
              ...col,
              tiles: [
                {
                  src: cmsHero.imageSrc!,
                  alt:
                    cmsHero.imageAlt ||
                    "Enterprise technology infrastructure showcase",
                  aspectClass: "aspect-[4/3]",
                },
                ...col.tiles.slice(1),
              ],
            }
          : col
      )
    : HERO_SHOWCASE_COLUMNS;

  return (
    <section
      aria-label="CoralSwift Overview"
      className="bg-[#080B2E] px-3 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8"
    >
      <div className="mx-auto max-w-[1380px] overflow-hidden rounded-2xl border border-white/10 bg-white shadow-[0_24px_64px_rgba(0,0,0,0.35)] sm:rounded-3xl">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-[minmax(0,45%)_minmax(0,55%)]">
          {/* Left Side (~45%): Static editorial heading, supporting copy, and primary CTAs */}
          <div className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-12 lg:py-14 xl:px-14">
            <h1 className="font-heading text-[2rem] font-bold leading-[1.08] tracking-[-0.03em] text-navy sm:text-[2.65rem] lg:text-[2.85rem] xl:text-[3.35rem]">
              <span className="block">{headlineLine1}</span>
              {headlineLine2 && (
                <span className="mt-1 block bg-gradient-to-r from-[#D8561A] via-[#C83B38] to-[#BC206B] bg-clip-text text-transparent">
                  {headlineLine2}
                </span>
              )}
            </h1>

            <p className="mt-5 max-w-[44ch] text-[15px] leading-[1.65] text-navy2/80 text-pretty sm:mt-6 sm:text-[17px]">
              {supportingText}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-9 sm:gap-4">
              <Link
                href={primaryCta.href}
                className="group inline-flex items-center gap-2.5 rounded-lg bg-navy px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-magenta"
              >
                <span>{primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href={secondaryCta.href}
                className="group inline-flex items-center gap-2.5 rounded-lg border border-navy/20 bg-[#FAF8F4] px-6 py-3.5 text-sm font-semibold text-navy transition-all duration-200 hover:border-orange hover:bg-orange/10"
              >
                <span>{secondaryCta.label}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-navy/75 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right Side (~55%): Multi-column continuously scrolling image showcase */}
          <div
            role="region"
            aria-label="IT and business operations capability showcase"
            className="hero-showcase-group relative h-[320px] overflow-hidden border-t border-navy/10 bg-[#FAF8F4] p-3 sm:h-[400px] sm:p-4 lg:h-[540px] lg:border-l lg:border-t-0 xl:h-[580px]"
          >
            <div className="grid h-full grid-cols-2 gap-3 overflow-hidden sm:gap-3.5 lg:grid-cols-3">
              {columns.map((column, colIdx) => (
                <div
                  key={column.id}
                  className={`relative h-full overflow-hidden ${
                    column.desktopOnly ? "hidden lg:block" : ""
                  }`}
                >
                  <div
                    className={`hero-marquee-track ${column.directionClass} flex flex-col gap-3 pb-3 sm:gap-3.5 sm:pb-3.5`}
                    style={
                      { "--marquee-duration": column.duration } as CSSProperties
                    }
                  >
                    {[false, true].map((isDuplicate) =>
                      column.tiles.map((tile, tileIdx) => (
                        <div
                          key={`${column.id}-${isDuplicate ? "dup" : "src"}-${tileIdx}`}
                          aria-hidden={isDuplicate || undefined}
                          className={`relative w-full shrink-0 overflow-hidden rounded-xl border border-navy/10 bg-white shadow-sm ${tile.aspectClass}`}
                        >
                          <ShowcaseTileMedia
                            tile={tile}
                            decorative={isDuplicate}
                            priority={!isDuplicate && colIdx < 2 && tileIdx < 2}
                          />
                        </div>
                      ))
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
