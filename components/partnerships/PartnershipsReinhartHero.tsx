import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IMAGES } from "@/lib/images";

export function PartnershipsReinhartHero() {
  return (
    <section
      aria-label="Partnership ecosystem overview"
      className="relative overflow-hidden bg-[#061028] text-white min-h-[calc(100vh-80px)] flex items-center py-16 sm:py-20 lg:py-24"
    >
      {/* Full-bleed background corporate team photograph */}
      <div className="absolute inset-0 z-0">
        <Image
          src={IMAGES.deliveryCorridor.src}
          alt={IMAGES.deliveryCorridor.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Deep Navy-Blue Overlay allowing the photograph to remain subtly visible */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#061028]/95 via-[#061028]/85 to-[#061028]/60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#061028] via-transparent to-[#061028]/50"
        />
      </div>

      {/* Main Content Area */}
      <div className="shell relative z-10 w-full">
        <div className="max-w-2xl">
          {/* Vertical Accent Line Container inspired by Reinhart reference */}
          <div className="border-l-[3px] border-orange pl-6 sm:pl-8 py-2">
            {/* Introductory Label */}
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              PARTNERSHIP ECOSYSTEM
            </p>

            {/* Large Elegant Serif Heading */}
            <h1 className="mt-4 font-heading font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[54px] xl:text-[60px] font-bold leading-[1.12] tracking-tight text-white">
              Partnering for <br />
              <span className="text-orange">Stronger Delivery</span>
            </h1>

            {/* Concise Supporting Description */}
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-white/80 max-w-lg font-sans">
              Connecting enterprise requirements with capable technology and
              business operations partners through structured collaboration.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="#pathways"
                className="inline-flex min-h-[44px] items-center gap-2 rounded bg-orange px-6 py-2.5 text-xs sm:text-sm font-semibold text-navy transition-all duration-200 hover:bg-white hover:text-navy shadow-lg"
              >
                <span>Explore Partnerships</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/partnerships/apply"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded border border-white/30 bg-white/5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all hover:border-orange hover:bg-white/10 hover:text-orange"
              >
                <span>Start a partner application</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
