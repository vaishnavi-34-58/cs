import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocumentProcessingTwoColumnCards } from "@/components/services/DocumentProcessingTwoColumnCards";
import { ServiceSplitScreenSection } from "@/components/services/ServiceSplitScreenSection";
import { SolutionDetailHero } from "@/components/services/SolutionDetailHero";
import { Cta } from "@/components/ui";
import {
  SERVICES,
  getServiceBySlug,
  getServiceImage,
} from "@/lib/services-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} | ${service.categoryLabel}`,
    description: service.shortSummary,
    openGraph: {
      title: `${service.title} | Coral Swift`,
      description: service.heroLead,
      type: "article",
    },
  };
}

const SERVICE_TO_PROJECT_CATEGORY: Record<string, string> = {
  "erp-solutions": "erp_implementation",
  "web-applications-and-business-portals": "web_app_development",
  "custom-software-development": "custom_software",
  "cloud-and-infrastructure": "cloud_infrastructure",
  "software-testing-and-maintenance": "testing_maintenance",
  "digital-transformation": "custom_software",
  "medical-coding-and-billing": "medical_coding_billing",
  "healthcare-support": "healthcare_support",
  "data-entry-and-document-processing": "document_processing",
  "banking-kyc-operations": "banking_kyc",
  "mortgage-operations": "mortgage_processing",
  "mutual-fund-operations": "mutual_fund_operations",
  "back-office-support": "back_office",
};

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const isDocumentProcessingCategory =
    service.slug === "data-entry-and-document-processing" ||
    service.slug === "back-office-support";

  const categoryKey = SERVICE_TO_PROJECT_CATEGORY[service.slug];
  const enquiryHref = categoryKey
    ? `/project-opportunities?category=${encodeURIComponent(categoryKey)}`
    : "/project-opportunities";

  const heroImage = getServiceImage(service.slug);

  return (
    <>
      {/* Full-width, full-screen hero section inspired by reference design */}
      <SolutionDetailHero
        service={service}
        heroImage={heroImage}
        enquiryHref={enquiryHref}
      />

      {/* Clean, Modern Split-Screen Capabilities Section inspired by reference */}
      <ServiceSplitScreenSection
        service={service}
        heroImage={heroImage}
        enquiryHref={enquiryHref}
      />

      {/* Relevant Solution Detail: Document processing & corporate back-office two-column pastel cards */}
      {isDocumentProcessingCategory && (
        <section
          id="document-processing-back-office"
          className="border-t border-navy/10 bg-white py-14 sm:py-18"
        >
          <div className="shell">
            <DocumentProcessingTwoColumnCards />
          </div>
        </section>
      )}

      {/* Structured Engagement CTA Banner */}
      <section className="border-t border-navy/10 bg-warm py-10 sm:py-12 lg:py-14">
        <div className="shell flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
              Ready to structure an engagement?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-navy2">
              Submit scope parameters for confidential partner matching or apply to join our delivery network.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Cta href={enquiryHref} arrow>
              Submit a requirement for {service.title}
            </Cta>
            <Cta href="/partnerships/apply" variant="line">
              Apply as a delivery partner
            </Cta>
          </div>
        </div>
      </section>
    </>
  );
}
