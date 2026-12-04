import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IMAGES } from "@/lib/images";

export function PartnershipsReinhartHero() {
  return (
    <section
      aria-label="Collaboration overview"
      className="relative flex min-h-[calc(100vh-76px)] items-center overflow-hidden bg-[#080B2E] pt-16 pb-14 text-white sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Full-width, full-height corporate photograph */}
      <div className="absolute inset-0 z-0">
        <Image
          src={IMAGES.partnershipsHero.src}
          alt={IMAGES.partnershipsHero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center sm:object-[62%_center]"
        />
        {/* Deep navy overlay preserving photograph clarity while ensuring strong text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#080B2E]/60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080B2E]/88 via-[#080B2E]/62 to-[#080B2E]/30"
        />
      </div>

      {/* Left-aligned content vertically positioned slightly below exact midpoint */}
      <div className="shell relative z-10 w-full">
        <div className="max-w-xl lg:max-w-2xl">
          <h1 className="font-bodoni max-w-[14ch] text-4xl font-bold leading-[1.08] tracking-[-0.02em] !text-white sm:text-5xl lg:text-[56px] lg:leading-[1.08] xl:text-[62px]">
            Collaborating for Stronger Delivery
          </h1>

          <p className="mt-5 max-w-lg font-sans text-sm leading-relaxed text-white/85 sm:text-base sm:leading-relaxed">
            Connecting business requirements with qualified technology and
            operations capabilities through structured collaboration.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/collaborate/apply"
              className="inline-flex min-h-[46px] items-center gap-2.5 rounded-md bg-orange px-6 py-3 text-xs font-semibold text-[#080B2E] shadow-md transition-colors duration-200 hover:bg-white hover:text-[#080B2E] sm:text-sm"
            >
              <span>Collaboration Application</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#pathways"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/30 bg-white/5 px-6 py-3 text-xs font-semibold text-white transition-colors duration-200 hover:border-white/70 hover:bg-white/15 sm:text-sm"
            >
              <span>Explore Collaboration</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
