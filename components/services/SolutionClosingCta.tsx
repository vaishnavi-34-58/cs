import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceDetail } from "@/lib/services-data";

interface SolutionClosingCtaProps {
  service: ServiceDetail;
  image: { src: string; alt: string };
  enquiryHref: string;
  closingCopy: string;
}

export function SolutionClosingCta({
  service,
  image,
  enquiryHref,
  closingCopy,
}: SolutionClosingCtaProps) {
  return (
    <section
      aria-label="Discuss requirements"
      className="bg-white pt-2 pb-12 sm:pt-4 sm:pb-16 lg:pt-4 lg:pb-20"
    >
      <div className="shell max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl"
          style={{
            background:
              "linear-gradient(135deg, #0E2250 0%, #0A1638 55%, #071029 100%)",
          }}
        >
          {/* Restrained ambient blue highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#2563EB]/20 blur-3xl"
          />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Concise Heading, Solution-Specific Sentence, Dual CTAs */}
            <div className="lg:col-span-6 px-6 pt-8 pb-2 sm:px-10 sm:pt-12 sm:pb-4 lg:p-14">
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[38px] font-bold tracking-tight text-white leading-[1.15]">
                Ready to move your project forward?
              </h2>
              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-white/80 font-sans">
                {closingCopy}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href={enquiryHref}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3 text-xs sm:text-sm font-semibold text-navy shadow-md transition-all duration-200 hover:bg-[#F05E47] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
                >
                  <span>Discuss This Service</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/partnerships/apply"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-xs sm:text-sm font-semibold text-white transition-all duration-200 hover:border-white/60 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Deliver as a Partner
                </Link>
              </div>
            </div>

            {/* Right Column: Large Subject-Matched Photograph (~45-50% of banner) */}
            <div className="lg:col-span-6 p-4 sm:p-6 lg:py-8 lg:pr-8 lg:pl-2">
              <div className="relative aspect-[16/10] sm:aspect-[16/11] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#081028] shadow-xl">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#071029]/45 via-transparent to-transparent"
                />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  <span className="inline-flex items-center rounded-full border border-white/20 bg-[#081029]/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                    {service.title}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
