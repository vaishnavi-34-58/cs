import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionDetailExperience } from "@/components/services/SolutionDetailExperience";
import { SolutionClosingCta } from "@/components/services/SolutionClosingCta";
import {
  buildDynamicCmsService,
  getPublishedCmsItem,
  mergeCmsService,
  readCmsString,
} from "@/lib/cms";
import {
  SERVICES,
  getServiceBySlug,
  getServiceImage,
} from "@/lib/services-data";
import { DEFAULT_OG_IMAGE } from "@/lib/site";

export const dynamicParams = true;
export const revalidate = 60;

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const staticService = getServiceBySlug(params.slug);
  const cmsService = await getPublishedCmsItem(params.slug, "service");
  const service = cmsService
    ? staticService
      ? mergeCmsService(staticService, cmsService)
      : buildDynamicCmsService(cmsService)
    : staticService;

  if (!service) return { title: "Service Not Found" };

  return {
    title: cmsService?.seo_title?.trim() || `${service.title} | ${service.categoryLabel}`,
    description: cmsService?.seo_description?.trim() || service.shortSummary,
    openGraph: {
      title: cmsService?.og_title?.trim() || `${service.title} | Coral Swift`,
      description: cmsService?.og_description?.trim() || service.heroLead,
      type: "article",
      images: [DEFAULT_OG_IMAGE],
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

const SERVICE_CLOSING_COPY: Record<string, string> = {
  "erp-solutions":
    "Connect your finance, payroll, and supply chain needs with tested ERP implementation teams and software specialists.",
  "web-applications-and-business-portals":
    "Plan and build secure client portals, team dashboards, and web apps built for smooth daily business use.",
  "custom-software-development":
    "Build custom workflow tools, database links, and web services designed around your exact business processes.",
  "cloud-and-infrastructure":
    "Move your systems to the cloud, automate software updates, and protect your servers with experienced cloud specialists.",
  "software-testing-and-maintenance":
    "Protect your applications with automated tests, speed checks, and ongoing software maintenance.",
  "digital-transformation":
    "Switch manual paper and spreadsheet steps to simple digital tools with clear rollout plans and team training.",
  "medical-coding-and-billing":
    "Improve billing speed and coding accuracy with trained medical coding and claims review specialists.",
  "healthcare-support":
    "Simplify patient scheduling, insurance approvals, and medical record handling with trained healthcare support teams.",
  "data-entry-and-document-processing":
    "Speed up data entry, document scanning, and record organization with fast, double-checked accuracy.",
  "banking-kyc-operations":
    "Keep customer accounts compliant with thorough identity checks, watchlist screening, and clear audit records.",
  "mortgage-operations":
    "Speed up loan file setup, income checks, title reviews, and closing file reviews with dedicated mortgage support teams.",
  "mutual-fund-operations":
    "Keep fund accounts accurate with daily bank balancing, share trade processing, and regular investor statements.",
  "back-office-support":
    "Handle daily office work, supplier bill checks, and database cleanup with organized back-office support.",
};

export default async function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const staticService = getServiceBySlug(params.slug);
  const cmsService = await getPublishedCmsItem(params.slug, "service");
  const service = cmsService
    ? staticService
      ? mergeCmsService(staticService, cmsService)
      : buildDynamicCmsService(cmsService)
    : staticService;

  if (!service) notFound();

  const categoryKey = SERVICE_TO_PROJECT_CATEGORY[service.slug];
  const enquiryHref = `/contact?enquiry=services&${
    categoryKey ? `topic=${encodeURIComponent(categoryKey)}&` : ""
  }solution=${encodeURIComponent(service.title)}`;

  const heroImage = getServiceImage(service.slug);
  const closingCopy =
    readCmsString(cmsService?.data ?? undefined, "closing_copy", "closingCopy") ??
    SERVICE_CLOSING_COPY[service.slug] ??
    "Share your project requirements with us to collaborate with reviewed delivery teams.";

  return (
    <>
      <SolutionDetailExperience service={service} />

      <SolutionClosingCta
        service={service}
        image={heroImage}
        enquiryHref={enquiryHref}
        closingCopy={closingCopy}
      />
    </>
  );
}
