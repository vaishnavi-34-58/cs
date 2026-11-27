import type { Metadata } from "next";
import Image from "next/image";
import { AboutPrinciplesCards } from "@/components/about/AboutPrinciplesCards";
import { FlipDimensionCards } from "@/components/about/FlipDimensionCards";
import { CrossBorderDeliveryCorridor } from "@/components/partnerships/CrossBorderDeliveryCorridor";
import { Cta } from "@/components/ui";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Coral Swift's vision, mission, disciplined operating model, and cross-border IT and Non-IT project delivery platform.",
  openGraph: {
    title: "About Coral Swift | Disciplined Cross-Border Delivery",
    description:
      "A platform built on disciplined delivery: connecting international enterprise requirements with qualified delivery organizations.",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <>
      {/* 1. Accenture-Inspired Dark Editorial Split Hero */}
      <section
        id="overview"
        className="relative overflow-hidden bg-[#061028] text-white"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-orange/10 blur-3xl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-magenta/10 blur-3xl"
        />

        <div className="shell relative z-10 min-h-[500px] lg:min-h-[540px] xl:min-h-[560px] flex items-center py-16 sm:py-20 lg:py-24 xl:py-28">
          <div className="grid w-full gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">
                Coral Swift · Cross-Border Platform
              </p>
              <h1 className="mt-3 text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight !text-white sm:text-4xl lg:text-[46px]">
                A platform built on disciplined cross-border delivery
              </h1>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Cta href="/services" variant="light" arrow>
                  Explore solutions
                </Cta>
                <Cta href="/partnerships" variant="light-line">
                  Review partnerships
                </Cta>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-[360px] xl:h-[400px] w-full overflow-hidden rounded-2xl border border-white/15 bg-navy shadow-2xl">
                <Image
                  src={IMAGES.aboutHero.src}
                  alt={IMAGES.aboutHero.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#061028]/70 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Vision, Mission & Core Values — Three-Column Reference Layout */}
      <section id="purpose" className="scroll-mt-32 bg-white py-14 sm:py-16 lg:py-20 border-t border-gray-100">
        <div className="shell max-w-7xl mx-auto">
          {/* Section Heading Area */}
          <div className="max-w-4xl">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-navy">
              The foundation we stand on
            </h2>
          </div>

          {/* Three-Column Grid with Vertical Dividers */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 divide-y divide-gray-200 md:grid-cols-3 md:divide-y-0 md:divide-x md:divide-gray-200">
            {/* Column 1 – Vision */}
            <div className="flex flex-col justify-between py-8 md:py-0 md:px-8 first:md:pl-0 last:md:pr-0 text-center">
              <div>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-navy">
                  Vision
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-navy2/90 min-h-[48px]">
                  A trusted international ecosystem for qualified delivery.
                </p>
              </div>

              <div className="mt-8 relative aspect-[16/10] w-full overflow-hidden border border-gray-200 bg-slate-100">
                <Image
                  src="/images/delivery-corridor-globe.jpg"
                  alt="Coral Swift Vision — Global business connectivity and international enterprise network"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Column 2 – Mission */}
            <div className="flex flex-col justify-between py-8 md:py-0 md:px-8 first:md:pl-0 last:md:pr-0 text-center">
              <div>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-navy">
                  Mission
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-navy2/90 min-h-[48px]">
                  Disciplined execution, from screening to delivery.
                </p>
              </div>

              <div className="mt-8 relative aspect-[16/10] w-full overflow-hidden border border-gray-200 bg-slate-100">
                <Image
                  src="/images/it-engineering.jpg"
                  alt="Coral Swift Mission — Professional technology engineering and operations"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Column 3 – Core Values */}
            <div className="flex flex-col justify-between py-8 md:py-0 md:px-8 first:md:pl-0 last:md:pr-0 text-center">
              <div>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-navy">
                  Core Values
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-navy2/90 min-h-[48px]">
                  Mutual cross-border accountability.
                </p>
              </div>

              <div className="mt-8 relative aspect-[16/10] w-full overflow-hidden border border-gray-200 bg-slate-100">
                <Image
                  src="/images/about-team.jpg"
                  alt="Coral Swift Core Values — Corporate teamwork and professional collaboration"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Core Principles & Commitments (Five-Column Numbered Process Cards) */}
      <section
        id="principles"
        className="relative scroll-mt-32 overflow-hidden border-y border-line/60 bg-gradient-to-b from-[#F8F9FE] via-[#FCFCFE] to-[#F5F6FC] text-navy"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full bg-[#635BFF]/5 blur-3xl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-orange/5 blur-3xl"
        />

        <div className="shell relative z-10 py-12 sm:py-14 lg:py-16">
          {/* Centered Section Header */}
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-3xl lg:text-4xl">
              Disciplined standards governing every engagement
            </h2>

            <p className="mt-3.5 text-[15px] sm:text-base leading-relaxed text-navy2">
              Five foundational commitments that guide how requirements are
              clarified, partners are qualified, and outcomes are delivered.
            </p>
          </div>

          {/* Five-Column Numbered Process Cards */}
          <div className="mt-10 sm:mt-12 lg:mt-14">
            <AboutPrinciplesCards />
          </div>
        </div>
      </section>

      {/* 6. Operating Model & 4 Assessment Dimensions */}
      <section
        id="operating-model"
        className="scroll-mt-32 border-t border-navy/10 bg-white"
      >
        <div className="shell py-10 sm:py-12 lg:py-14">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Validation before engagement, governance throughout execution
            </h2>
          </div>

          <div className="mt-8 sm:mt-10">
            <FlipDimensionCards />
          </div>
        </div>
      </section>

      {/* 7. Cross-Border Delivery Corridor & Transparent Disclosures */}
      <CrossBorderDeliveryCorridor />
    </>
  );
}
