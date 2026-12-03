import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IMAGES } from "@/lib/images";

export function PartnershipsReinhartHero() {
  return (
    <section
      aria-label="Collaboration overview"
      className="bg-white pb-10 pt-6 sm:pb-14 sm:pt-8 lg:pb-16 lg:pt-10"
    >
      <div className="shell">
        <div className="relative">
          {/* Rounded deep navy hero container spanning upper two-column text and upper image half */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 bottom-[16%] rounded-[24px] border border-white/10 bg-[#080B2E] shadow-xl sm:bottom-[26%] sm:rounded-[32px] lg:bottom-[30%]"
          />

          <div className="relative z-10 px-6 pt-10 sm:px-10 sm:pt-14 lg:px-14 lg:pt-16">
            {/* Upper Content Area — Two-Column Layout */}
            <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start lg:gap-12">
              <div className="lg:col-span-7">
                <h1 className="font-heading text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[52px]">
                  Collaborating for <br />
                  <span className="text-orange">Stronger Delivery</span>
                </h1>
              </div>

              <div className="lg:col-span-5 lg:pt-1">
                <p className="font-sans text-sm leading-relaxed text-white/80 sm:text-base">
                  Connecting business requirements with qualified technology and
                  operations capabilities through structured collaboration.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="#pathways"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded bg-orange px-6 py-2.5 text-xs font-semibold text-navy shadow-md transition-colors hover:bg-white hover:text-navy sm:text-sm"
                  >
                    <span>Explore Collaboration</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <Link
                    href="/contact"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded border border-white/30 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-orange hover:bg-white/10 hover:text-orange sm:text-sm"
                  >
                    <span>Collaborate with us</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Large Wide Collaboration Photograph Overlapping Lower Light Backdrop */}
            <div className="mt-10 sm:mt-12 lg:mt-14">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-navy/10 shadow-[0_24px_60px_rgba(8,11,46,0.16)] sm:aspect-[16/9] sm:rounded-xl lg:aspect-[16/8.2]">
                <Image
                  src={IMAGES.partnershipsHero.src}
                  alt={IMAGES.partnershipsHero.alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 94vw, (max-width: 1280px) 92vw, 1200px"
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
