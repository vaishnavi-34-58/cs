import Image from "next/image";
import type { ServiceDetail } from "@/lib/services-data";

interface SolutionDetailHeroProps {
  service: ServiceDetail;
  heroImage: { src: string; alt: string };
  description: string;
}

function splitTitleParts(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) return { primary: title, highlight: "" };
  const twoWordSuffixes = new Set(["Business Portals", "Document Processing"]);
  const lastTwo = words.slice(-2).join(" ");
  if (twoWordSuffixes.has(lastTwo) && words.length > 2) {
    return {
      primary: words.slice(0, -2).join(" "),
      highlight: lastTwo,
    };
  }
  return {
    primary: words.slice(0, -1).join(" "),
    highlight: words[words.length - 1] ?? "",
  };
}

/**
 * Full-width dark-navy hero for individual solution pages inspired by clean architectural
 * technical grids, pairing left-aligned editorial typography with a centered landscape
 * image overlapping the navy-to-white section transition.
 */
export function SolutionDetailHero({
  service,
  heroImage,
  description,
}: SolutionDetailHeroProps) {
  const { primary, highlight } = splitTitleParts(service.title);

  return (
    <section
      id="solution-identity"
      aria-label={service.title}
      className="relative bg-white text-navy"
    >
      {/* Full-width Coral Swift Midnight Navy upper canvas */}
      <div className="relative overflow-hidden bg-[#080B2E] pt-14 pb-28 text-white sm:pt-20 sm:pb-40 lg:pt-24 lg:pb-52">
        {/* Subtle low-contrast geometric architectural grid & restrained crosshair lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:96px_96px]"
        />
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
          viewBox="0 0 1440 620"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Top-right subtle intersection crosshair accent */}
          <line x1="1080" y1="0" x2="1080" y2="210" stroke="rgba(45,212,191,0.22)" strokeWidth="1" />
          <line x1="940" y1="120" x2="1440" y2="120" stroke="rgba(45,212,191,0.22)" strokeWidth="1" />
          <circle cx="1080" cy="120" r="3" fill="rgba(45,212,191,0.45)" />

          {/* Lower-left subtle intersection crosshair accent */}
          <line x1="160" y1="300" x2="160" y2="540" stroke="rgba(241,130,45,0.2)" strokeWidth="1" />
          <line x1="0" y1="420" x2="320" y2="420" stroke="rgba(241,130,45,0.2)" strokeWidth="1" />
          <circle cx="160" cy="420" r="2.5" fill="rgba(241,130,45,0.4)" />
        </svg>

        <div className="shell relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-3xl text-left">
            <h1 className="font-heading text-3xl font-bold leading-[1.12] tracking-[-0.02em] !text-white sm:text-4xl lg:text-[48px] xl:text-[52px]">
              <span>{primary}</span>
              {highlight && (
                <>
                  {" "}
                  <span className="text-orange">{highlight}</span>
                </>
              )}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-[1.65] text-white/80 sm:mt-6 sm:text-lg">
              {description}
            </p>
          </div>
        </div>
      </div>

      {/* Centered landscape image (~84% container width on desktop) overlapping onto white */}
      <div className="shell relative z-10 mx-auto -mt-20 max-w-6xl px-5 pb-4 sm:-mt-32 sm:px-8 sm:pb-6 lg:-mt-40">
        <div className="mx-auto w-full sm:w-[88%] lg:w-[84%]">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-navy/10 bg-[#0B1038] shadow-[0_24px_60px_rgba(8,11,46,0.16)] sm:rounded-2xl">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              fill
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 88vw, 960px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
