import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildContactHref } from "@/lib/forms";
import type { ServiceDetail } from "@/lib/services-data";

interface SolutionDetailHeroProps {
  service: ServiceDetail;
  heroImage: { src: string; alt: string };
  description: string;
}

function splitHeadlineEmphasis(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) return { leading: title, emphasis: "" };
  const twoWordSuffixes = new Set(["Business Portals", "Document Processing"]);
  const lastTwo = words.slice(-2).join(" ");
  if (twoWordSuffixes.has(lastTwo) && words.length > 2) {
    return {
      leading: words.slice(0, -2).join(" "),
      emphasis: lastTwo,
    };
  }
  return {
    leading: words.slice(0, -1).join(" "),
    emphasis: words[words.length - 1] ?? "",
  };
}

/**
 * Full-width vibrant warm gradient hero for individual solution detail pages,
 * pairing prominent white Bodoni-Moda-styled typography and CTAs on the left
 * with a clean framed solution visual composition on the right.
 */
export function SolutionDetailHero({
  service,
  heroImage,
  description,
}: SolutionDetailHeroProps) {
  const { leading, emphasis } = splitHeadlineEmphasis(service.title);

  return (
    <section
      id="solution-identity"
      aria-label={service.title}
      className="relative overflow-hidden bg-[linear-gradient(125deg,#A52414_0%,#D8441F_36%,#F2762A_72%,#F8B43C_100%)] py-14 text-white sm:py-16 lg:py-20 xl:py-24"
    >
      {/* Subtle architectural radial starburst behind right visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/2 h-[640px] w-[640px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,230,140,0.34)_0%,rgba(255,180,70,0.08)_55%,transparent_72%)]"
      />

      <div className="shell relative z-10 w-full">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-14">
          {/* Left Column: Prominent White Headline, Concise Summary & Two Pill CTAs */}
          <div className="lg:col-span-6">
            <h1 className="font-bodoni text-3xl font-bold leading-[1.14] tracking-[-0.02em] !text-white sm:text-4xl sm:leading-[1.14] lg:text-[46px] lg:leading-[1.14] xl:text-[54px] xl:leading-[1.12]">
              <span>{leading}</span>
              {emphasis && (
                <>
                  {" "}
                  <span className="text-[#FFF3D1]">{emphasis}</span>
                </>
              )}
            </h1>

            <p className="mt-5 max-w-lg text-base leading-[1.65] text-white/90 sm:text-[17px]">
              {description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href={buildContactHref({
                  enquiry: "services",
                  solution: service.title,
                })}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#9E2414] shadow-md transition-colors duration-200 hover:bg-[#FFF5E0] hover:text-navy"
              >
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href="#capabilities"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-white/60 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors duration-200 hover:border-white hover:bg-white/20"
              >
                <span>Explore Capabilities</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Framed Solution Visual with Layered Geometric Accent */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto w-full max-w-[580px] p-2 sm:p-3">
              {/* Subtle geometric secondary architectural frame behind the main photo */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-white/30 bg-white/10 sm:rounded-3xl"
              />
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/35 bg-[#080B2E] shadow-[0_24px_60px_rgba(90,20,8,0.32)] sm:rounded-3xl">
                <Image
                  src={heroImage.src}
                  alt={heroImage.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
