import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ItSolutionsAutoCarousel } from "@/components/services/ItSolutionsAutoCarousel";
import { FinancialOperationsThreeCard } from "@/components/services/FinancialOperationsThreeCard";
import { HealthcareAngledPanels } from "@/components/services/HealthcareAngledPanels";
import { DocumentProcessingAlternatingRows } from "@/components/services/DocumentProcessingAlternatingRows";
import { InteractiveCapabilityExplorer } from "@/components/services/InteractiveCapabilityExplorer";
import { Cta } from "@/components/ui";
import { getProjectCategories } from "@/lib/api";
import { PROJECT_CATEGORY_META } from "@/lib/content";
import { IMAGES } from "@/lib/images";
import {
  IT_SERVICES,
  SERVICES,
} from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore Coral Swift's IT solutions, Non-IT business operations, and partnership governance services delivered through vetted partner organizations.",
  openGraph: {
    title: "IT & Non-IT Solutions | Coral Swift",
    description:
      "6 IT delivery disciplines, 7 Non-IT operational workflows, and structured partnership governance services.",
    type: "website",
  },
};

export default async function ServicesPage() {
  const categoriesRes = await getProjectCategories();
  const sampleCategories =
    categoriesRes.ok && categoriesRes.data.length > 0
      ? categoriesRes.data.slice(0, 6)
      : Object.keys(PROJECT_CATEGORY_META)
        .slice(0, 6)
        .map((value) => ({
          value,
          group: (
            [
              "erp_implementation",
              "web_app_development",
              "custom_software",
              "cloud_infrastructure",
              "testing_maintenance",
            ].includes(value)
              ? "it"
              : "non_it"
          ) as "it" | "non_it",
          illustrative: true,
          label_note:
            "Illustrative category only: not a live, awarded or guaranteed project.",
        }));


  return (
    <>
      {/* Accenture-inspired dark editorial split hero */}
      <section className="relative overflow-hidden bg-[#061028] text-white">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-magenta/15 blur-3xl"
        />
        <div className="shell relative z-10 min-h-[500px] lg:min-h-[540px] xl:min-h-[560px] flex items-center py-16 sm:py-20 lg:py-24 xl:py-28">
          <div className="grid w-full gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">
                Coral Swift · Enterprise Solutions
              </p>
              <h1 className="mt-3 text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight !text-white sm:text-4xl lg:text-[46px]">
                IT and Non&#8209;IT solutions coordinated for predictable execution
              </h1>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Cta href="/project-opportunities" variant="light" arrow>
                  Submit a requirement
                </Cta>
                <a
                  href="#capability-explorer"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-orange hover:text-orange"
                >
                  <span>Browse all 13 capabilities</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-[360px] xl:h-[400px] w-full overflow-hidden rounded-xl sm:rounded-2xl border border-white/15 bg-navy shadow-2xl">
                <Image
                  src={IMAGES.servicesHero.src}
                  alt={IMAGES.servicesHero.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#061028]/60 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 13-Capability Index & Live Spotlight */}
      <InteractiveCapabilityExplorer services={SERVICES} />

      {/* IT & Technology Solutions: Clean horizontal card-carousel with slow automatic scrolling */}
      <section id="it-solutions" className="scroll-mt-32 overflow-hidden bg-white">
        <div className="shell py-10 sm:py-12 lg:py-14">
          <div className="mb-6 sm:mb-8 border-b border-line pb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-magenta">
              Engineering &amp; Platforms
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              IT &amp; Technology Solutions
            </h2>
          </div>

          <ItSolutionsAutoCarousel services={IT_SERVICES} />
        </div>
      </section>

      {/* Non-IT & Business Operations: Bespoke editorial layouts per section */}
      <section
        id="non-it-operations"
        className="scroll-mt-32 overflow-hidden bg-[#FAFBFD] text-navy"
      >
        <div className="shell py-10 sm:py-12 lg:py-14">
          <div className="mb-8 max-w-3xl sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
              Regulated-Adjacent &amp; Back-Office Workflows
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Non&#8209;IT &amp; business operations
            </h2>
          </div>

          <div className="space-y-14 sm:space-y-16 lg:space-y-20">
            {/* 1. Healthcare administration & coding (3 connected angled panels) */}
            <div>
              <HealthcareAngledPanels />
            </div>

            {/* 2. Banking, mortgage & fund operations (reduced 3-card layout, cream default, white hover) */}
            <div>
              <div className="mb-6 border-t border-navy/15 pt-6">
                <h3 className="font-heading text-2xl font-bold text-navy">
                  Banking, mortgage &amp; fund operations
                </h3>
              </div>
              <FinancialOperationsThreeCard />
            </div>

            {/* 3. Document processing & corporate back-office (alternating left/right rows) */}
            <div>
              <div className="mb-8 border-t border-navy/15 pt-6">
                <h3 className="font-heading text-2xl font-bold text-navy">
                  Document processing &amp; corporate back-office
                </h3>
              </div>
              <DocumentProcessingAlternatingRows />
            </div>
          </div>
        </div>
      </section>

      {/* Illustrative Project Opportunity Categories */}
      <section id="opportunities" className="scroll-mt-32 bg-white">
        <div className="shell py-10 sm:py-12 lg:py-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-magenta">
                Representative Scopes
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">
                Illustrative project opportunity categories
              </h2>
              <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-navy2">
                Representative project categories only—these are not live
                tenders, confirmed contracts, or guaranteed allocations.
              </p>
            </div>

            <Cta href="/project-opportunities" arrow>
              Submit a requirement
            </Cta>
          </div>

          <div className="border-y border-navy/20 bg-white">
            <ul className="divide-y divide-line">
              {sampleCategories.map((item) => {
                const meta = PROJECT_CATEGORY_META[item.value];
                return (
                  <li
                    key={item.value}
                    className="grid items-baseline gap-3 px-4 py-5 hover:bg-soft/60 md:grid-cols-12 md:px-6"
                  >
                    <div className="md:col-span-4">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                        {item.group === "it" ? "IT" : "Non-IT Operations"} ·
                        Illustrative
                      </span>
                      <h3 className="mt-1 font-heading text-base font-bold text-navy">
                        {meta?.title ?? item.value}
                      </h3>
                    </div>
                    <p className="text-[14.5px] leading-relaxed text-navy2 md:col-span-6">
                      {meta?.scope ?? item.label_note}
                    </p>
                    <div className="md:col-span-2 md:text-right">
                      {meta?.serviceSlug && (
                        <Link
                          href={`/services/${meta.serviceSlug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-magenta"
                        >
                          <span>Inspect service</span>
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
