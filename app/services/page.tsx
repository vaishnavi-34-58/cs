import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServicesNewfrontHero } from "@/components/services/ServicesNewfrontHero";
import { ItSolutionsAutoCarousel } from "@/components/services/ItSolutionsAutoCarousel";
import { FinancialOperationsThreeCard } from "@/components/services/FinancialOperationsThreeCard";
import { HealthcareAngledPanels } from "@/components/services/HealthcareAngledPanels";
import { DocumentProcessingTwoColumnCards } from "@/components/services/DocumentProcessingTwoColumnCards";
import { Cta } from "@/components/ui";
import { getProjectCategories } from "@/lib/api";
import { getPublishedCmsList } from "@/lib/cms";
import { PROJECT_CATEGORY_META } from "@/lib/content";
import { IT_SERVICES, SERVICES } from "@/lib/services-data";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore Coral Swift's IT solutions, Non-IT business operations, and delivery management services provided through qualified partner teams.",
  openGraph: {
    title: "IT & Non-IT Solutions | Coral Swift",
    description:
      "6 IT engineering fields, 7 business operations workflows, and clear delivery management.",
    type: "website",
  },
};

export default async function ServicesPage() {
  const [categoriesRes, publishedServices] = await Promise.all([
    getProjectCategories(),
    getPublishedCmsList("service"),
  ]);
  const cmsServiceBySlug = new Map(publishedServices.map((s) => [s.slug, s]));
  const staticSlugs = new Set(SERVICES.map((s) => s.slug));
  const mergedItServices = IT_SERVICES.map((svc) => {
    const cms = cmsServiceBySlug.get(svc.slug);
    return cms
      ? {
          ...svc,
          title: cms.title || svc.title,
          shortSummary: cms.summary?.trim() || svc.shortSummary,
        }
      : svc;
  });
  const extraCmsServices = publishedServices.filter(
    (svc) => !staticSlugs.has(svc.slug)
  );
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
      {/* NEWFRONT-inspired dark minimal technology hero */}
      <ServicesNewfrontHero />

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

          <ItSolutionsAutoCarousel services={mergedItServices} />
        </div>
      </section>

      {/* Non-IT & Business Operations: Custom layouts per section */}
      <section
        id="non-it-operations"
        className="scroll-mt-32 overflow-hidden bg-[#FAFBFD] text-navy"
      >
        <div className="shell py-10 sm:py-12 lg:py-14">
          <div className="mb-8 max-w-3xl sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
              Back-Office &amp; Operational Workflows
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

            {/* 3. Document processing & corporate back-office (modern two-column pastel cards) */}
            <div>
              <div className="mb-6 border-t border-navy/15 pt-6">
                <h3 className="font-heading text-2xl font-bold text-navy">
                  Document processing &amp; corporate back-office
                </h3>
              </div>
              <DocumentProcessingTwoColumnCards hideHeader />
            </div>
          </div>
        </div>
      </section>

      {/* Dynamically Published CMS Solutions (only rendered when new CMS services exist) */}
      {extraCmsServices.length > 0 && (
        <section id="published-solutions" className="scroll-mt-32 bg-white border-t border-line">
          <div className="shell py-10 sm:py-12">
            <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
              Additional Published Solutions
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {extraCmsServices.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="group flex flex-col justify-between border border-line bg-soft/40 p-6 transition-colors hover:border-navy hover:bg-white"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      {svc.category || "Solution"}
                    </p>
                    <h3 className="mt-2 font-heading text-lg font-bold text-navy group-hover:text-magenta">
                      {svc.title}
                    </h3>
                    {svc.summary && (
                      <p className="mt-2 text-sm leading-relaxed text-navy2">
                        {svc.summary}
                      </p>
                    )}
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-navy group-hover:text-magenta">
                    View details
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Illustrative Project Opportunity Categories */}
      <section id="opportunities" className="scroll-mt-32 bg-white">
        <div className="shell py-10 sm:py-12 lg:py-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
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
