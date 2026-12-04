import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IMAGES } from "@/lib/images";

/**
 * Clean light split-screen hero for the main Solutions page pairing left-aligned
 * typography and action buttons with a layered two-image enterprise composition
 * and floating capability indicator badge.
 */
export function ServicesNewfrontHero() {
  return (
    <section
      aria-label="Enterprise solutions overview"
      className="relative overflow-hidden border-b border-navy/10 bg-[#FAFBFD] py-12 text-navy sm:py-16 lg:py-20"
    >
      <div className="shell relative z-10 w-full">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Left Section: Prominent Headline, Supporting Copy & CTAs */}
          <div className="lg:col-span-6">
            <h1 className="font-bodoni text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-navy sm:text-4xl sm:leading-[1.15] lg:text-[46px] lg:leading-[1.15] xl:text-[52px] xl:leading-[1.12]">
              Enterprise IT &amp;{" "}
              <span className="text-[#1D4ED8]">business operations</span>{" "}
              built for execution.
            </h1>

            <p className="mt-5 max-w-lg font-sans text-sm leading-relaxed text-navy2/85 sm:text-base">
              Dependable software engineering and specialized business
              operations connecting global company needs with reviewed delivery
              teams through clear management.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact?enquiry=services&solution=General+%2F+Multiple+Solutions"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-navy px-6 py-3 text-xs font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#D8561A] sm:text-sm"
              >
                <span>Discuss a requirement</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href="#it-solutions"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-navy/20 bg-white px-6 py-3 text-xs font-semibold text-navy transition-colors duration-200 hover:border-navy hover:bg-soft sm:text-sm"
              >
                <span>Browse all capabilities</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Section: Main Rounded Image + Bottom-Left Overlapping Card */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto w-full max-w-[540px] pb-10 pl-4 sm:pb-12 sm:pl-10">
              {/* Primary Enterprise Photograph */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-navy/10 bg-navy/5 shadow-elevated">
                <Image
                  src={IMAGES.servicesHero.src}
                  alt={IMAGES.servicesHero.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 540px"
                  className="object-cover object-center"
                />
              </div>

              {/* Complementary Overlapping Bottom-Left Card */}
              <div className="absolute bottom-0 left-0 z-20 aspect-[16/10] w-[48%] overflow-hidden rounded-xl border-4 border-white bg-white shadow-xl sm:w-[45%] sm:rounded-2xl">
                <Image
                  src={IMAGES.financialOps.src}
                  alt={IMAGES.financialOps.alt}
                  fill
                  sizes="(max-width: 640px) 45vw, 240px"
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
