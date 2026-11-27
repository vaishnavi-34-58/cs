import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe, ShieldCheck } from "lucide-react";
import { AboutPrinciplesCards } from "@/components/about/AboutPrinciplesCards";
import { FlipDimensionCards } from "@/components/about/FlipDimensionCards";
import { ServicesMetricRow } from "@/components/services/ServicesMetricRow";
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

const ABOUT_METRICS = [
  {
    value: "13",
    label:
      "Delivery disciplines spanning enterprise IT engineering and specialized operational workflows.",
    accent: "orange" as const,
  },
  {
    value: "06",
    label:
      "Documented delivery stages with mandatory verification gates from initial scoping to continuous QA.",
    accent: "magenta" as const,
  },
  {
    value: "03",
    label:
      "Structured qualification pathways tailored for executive integration, direct allocation, and vendor scopes.",
    accent: "orange" as const,
  },
  {
    value: "02",
    label:
      "Connected international corridors linking enterprise project demand with vetted delivery organizations.",
    accent: "magenta" as const,
  },
] as const;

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

      {/* 3. Company Highlights / Factual Metrics Row */}
      <div id="highlights" className="scroll-mt-32 border-t border-white/10">
        <ServicesMetricRow
          eyebrow="Platform Scale &amp; Governance"
          heading="Operating highlights built on verifiable delivery architecture"
          metrics={ABOUT_METRICS}
          tone="dark"
        />
      </div>

      {/* 4. Purpose, Vision & Mission (Accenture-Inspired 3-Card Value Grid) */}
      <section id="purpose" className="scroll-mt-32 bg-white">
        <div className="shell py-10 sm:py-12 lg:py-14">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-magenta">
              Foundational Focus
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Vision, mission, and operating pillars
            </h2>
            <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-navy2">
              Our business model separates requirement validation, capability due
              diligence, and milestone QA into disciplined operational stages.
            </p>
          </div>

          <div className="mt-8 sm:mt-10 grid gap-6 md:grid-cols-3">
            {/* Vision Card */}
            <div className="flex h-full flex-col justify-between rounded-xl border-t-2 border-orange bg-[#0B142B] p-7 text-white shadow-card transition-all duration-300 hover:-translate-y-1 sm:p-8">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                  Vision
                </span>
                <h3 className="mt-3 font-heading text-2xl font-bold !text-white">
                  A trusted international ecosystem for qualified delivery.
                </h3>
              </div>
              <div className="mt-8 border-t border-white/15 pt-4">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-orange">
                  Scalable Opportunity
                </span>
              </div>
            </div>

            {/* Mission Card */}
            <div className="flex h-full flex-col justify-between rounded-xl border-t-2 border-orange bg-[#0B142B] p-7 text-white shadow-card transition-all duration-300 hover:-translate-y-1 sm:p-8">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                  Mission
                </span>
                <h3 className="mt-3 font-heading text-2xl font-bold !text-white">
                  Disciplined execution, from screening to delivery.
                </h3>
              </div>
              <div className="mt-8 border-t border-white/15 pt-4">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-orange">
                  Disciplined Governance
                </span>
              </div>
            </div>

            {/* Core Values Card */}
            <div className="flex h-full flex-col justify-between rounded-xl border-t-2 border-orange bg-[#0B142B] p-7 text-white shadow-card transition-all duration-300 hover:-translate-y-1 sm:p-8">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                  Core Values
                </span>
                <h3 className="mt-3 font-heading text-2xl font-bold !text-white">
                  Mutual cross-border accountability.
                </h3>
              </div>
              <div className="mt-8 border-t border-white/15 pt-4">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-orange">
                  Mutual Protection
                </span>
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
          {/* Centered Section Header with Orange Line Flanking Accents */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
                Core Principles &amp; Commitments
              </p>
            </div>

            <h2 className="mt-3.5 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-3xl lg:text-4xl">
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
            <span
              aria-hidden="true"
              className="block h-[3px] w-10 bg-magenta"
            />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-magenta">
              Due Diligence Architecture
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Validation before engagement, governance throughout execution
            </h2>
          </div>

          <div className="mt-8 sm:mt-10">
            <FlipDimensionCards />
          </div>
        </div>
      </section>

      {/* 7. Cross-Border Delivery Corridor & Transparent Disclosures */}
      <section
        id="corridor"
        className="scroll-mt-32 border-t border-line bg-[#FAFBFD]"
      >
        <div className="shell py-10 sm:py-12 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-6 sm:space-y-8 lg:col-span-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-magenta">
                  Ecosystem Alignment
                </p>
                <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                  Cross-border delivery corridor
                </h2>
                <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-navy2">
                  Coral Swift focuses on connecting international project
                  requirements with qualified delivery capacity through structured
                  corridors.
                </p>
              </div>

              <div className="grid gap-6 border-t border-navy/15 pt-6 sm:grid-cols-2">
                <div className="border border-line bg-soft p-6">
                  <div className="flex items-center gap-2 text-navy">
                    <Globe className="h-5 w-5 text-orange" aria-hidden="true" />
                    <h3 className="font-heading text-base font-bold">
                      International Demand
                    </h3>
                  </div>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-navy2">
                    Enterprise technology and operational scopes originating from
                    international buyers across the US, UK, and Europe.
                  </p>
                </div>

                <div className="border border-line bg-soft p-6">
                  <div className="flex items-center gap-2 text-navy">
                    <ShieldCheck className="h-5 w-5 text-magenta" aria-hidden="true" />
                    <h3 className="font-heading text-base font-bold">
                      India Delivery Ecosystem
                    </h3>
                  </div>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-navy2">
                    Hyderabad is positioned as a proposed partner and delivery
                    ecosystem for qualified technology engineering and operations firms.
                  </p>
                </div>
              </div>

              <div>
                <Link
                  href="/partnerships"
                  className="inline-flex min-h-[42px] items-center gap-2 text-[15px] font-semibold text-navy hover:text-magenta"
                >
                  <span>Review the partnership qualification model</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-navy/20 bg-[#0a1226] p-7 text-white shadow-lg sm:p-8">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                  Compliance &amp; Governance
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold !text-white">
                  Entity &amp; reference disclosures
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-white/80">
                  Company registration identifiers, legal entity spelling,
                  verified corporate addresses, and confirmed partner names are
                  documented through formal business channels upon documentary
                  sign-off.
                </p>
                <div className="mt-6 flex flex-wrap gap-3 border-t border-white/15 pt-6">
                  <Cta href="/contact" variant="light" arrow>
                    Contact our team
                  </Cta>
                  <Cta href="/partnerships/apply" variant="light-line">
                    Apply as a partner
                  </Cta>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. High-Impact Closing Section */}
      <section
        id="contact-cta"
        className="scroll-mt-32 border-t border-white/10 bg-[#061028] text-white"
      >
        <div className="shell py-10 sm:py-12 lg:py-14">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl font-bold leading-tight !text-white sm:text-3xl lg:text-4xl">
                Start with a defined requirement or capability conversation
              </h2>
              <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-white/80">
                Our team reviews each submission through a structured qualification
                path and responds with the appropriate next step.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Cta href="/project-opportunities" variant="light" arrow>
                Submit a requirement
              </Cta>
              <Cta href="/contact" variant="light-line">
                Contact Coral Swift
              </Cta>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
