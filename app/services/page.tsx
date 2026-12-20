import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServicesNewfrontHero } from "@/components/services/ServicesNewfrontHero";
import { ItSolutionsAutoCarousel } from "@/components/services/ItSolutionsAutoCarousel";
import { FinancialOperationsThreeCard } from "@/components/services/FinancialOperationsThreeCard";
import { HealthcareAngledPanels } from "@/components/services/HealthcareAngledPanels";
import { DocumentProcessingTwoColumnCards } from "@/components/services/DocumentProcessingTwoColumnCards";
import { getPublishedCmsList } from "@/lib/cms";
import { IT_SERVICES, SERVICES } from "@/lib/services-data";
import { DEFAULT_OG_IMAGE } from "@/lib/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore Coral Swift's IT solutions, Non-IT business operations, and delivery management services provided through qualified collaboration teams.",
  openGraph: {
    title: "Solutions | Coral Swift",
    description:
      "6 IT engineering fields, 7 business operations workflows, and clear delivery management.",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Solutions | Coral Swift",
    description:
      "6 IT engineering fields, 7 business operations workflows, and clear delivery management.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default async function ServicesPage() {
  const publishedServices = await getPublishedCmsList("service");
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

  return (
    <>
      {/* NEWFRONT-inspired dark minimal technology hero */}
      <ServicesNewfrontHero />

      {/* IT & Technology Solutions: Clean horizontal card-carousel with slow automatic scrolling */}
      <section id="it-solutions" className="scroll-mt-32 overflow-hidden bg-white">
        <div className="shell py-10 sm:py-12 lg:py-14">
          <ItSolutionsAutoCarousel
            services={mergedItServices}
            heading="IT & Technology Solutions"
          />
        </div>
      </section>

      {/* Non-IT & Business Operations: Custom layouts per section */}
      <section
        id="non-it-operations"
        className="scroll-mt-32 overflow-hidden bg-[#FAFBFD] text-navy"
      >
        <div className="shell py-10 sm:py-12 lg:py-14">
          <div className="mb-8 max-w-3xl sm:mb-10">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Non&#8209;IT &amp; business operations
            </h2>
          </div>

          <div className="space-y-14 sm:space-y-16 lg:space-y-20">
            {/* 1. Healthcare administration & coding (3 connected angled panels) */}
            <div>
              <HealthcareAngledPanels />
            </div>

            {/* 2. Banking, mortgage & fund operations (image-led editorial carousel) */}
            <div>
              <FinancialOperationsThreeCard />
            </div>

            {/* 3. Document processing & corporate back-office (modern two-column pastel cards) */}
            <div>
              <div className="mb-6 border-t border-navy/15 pt-6">
                <h3 className="font-heading text-2xl font-bold leading-[1.15] tracking-tight text-navy sm:text-3xl lg:text-[34px]">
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

      {/* Bottom Consultative CTA Banner */}
      <section aria-label="Consultative guidance" className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="shell">
          <div className="flex flex-col items-start justify-between gap-8 rounded-[24px] bg-[#080B2E] px-7 py-10 text-white sm:px-12 sm:py-14 lg:flex-row lg:items-center lg:gap-12 lg:px-16 lg:py-16">
            <div className="max-w-xl">
              <h2 className="font-bodoni text-3xl font-bold leading-[1.15] tracking-tight !text-white sm:text-4xl sm:leading-[1.15] lg:text-[42px] lg:leading-[1.15]">
                Have a requirement in mind?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                Share your project needs with Coral Swift. We&apos;ll review the requirements and identify an appropriate solution and delivery approach.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/contact?enquiry=services&solution=General+%2F+Multiple+Solutions"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#080B2E] shadow-sm transition-colors duration-200 hover:bg-orange hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B2E]"
              >
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
