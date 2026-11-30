import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { SolutionDetailHero } from "@/components/services/SolutionDetailHero";
import { ServiceSplitScreenSection } from "@/components/services/ServiceSplitScreenSection";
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

const SERVICE_CLOSING_COPY: Record<string, string> = {
  "erp-solutions":
    "Connect your finance, payroll, and supply chain needs with tested ERP implementation teams and software specialists.",
  "web-applications-and-business-portals":
    "Plan and build secure client portals, internal work dashboards, and responsive web applications built for daily business use.",
  "custom-software-development":
    "Build custom automation tools, database links, and web services designed around your exact business processes.",
  "cloud-and-infrastructure":
    "Move your systems to the cloud, automate software updates, and protect your servers with experienced cloud architects.",
  "software-testing-and-maintenance":
    "Protect your applications with automated tests, speed testing, and ongoing software maintenance.",
  "digital-transformation":
    "Switch manual paper and spreadsheet processes to simple digital tools with clear rollout plans and team training.",
  "medical-coding-and-billing":
    "Improve your billing speed and coding accuracy with certified medical coding and claims review specialists.",
  "healthcare-support":
    "Simplify patient scheduling, insurance approvals, and medical records handling with trained healthcare support teams.",
  "data-entry-and-document-processing":
    "Speed up data entry, document scanning, and record organization with fast, double-checked accuracy.",
  "banking-kyc-operations":
    "Keep your customer accounts compliant with thorough identity checks, sanctions screening, and audit-ready records.",
  "mortgage-operations":
    "Speed up loan file setup, income verification, title reviews, and post-closing audits with dedicated mortgage support teams.",
  "mutual-fund-operations":
    "Keep fund accounts accurate with daily bank balancing, trade order processing, and regular investor statements.",
  "back-office-support":
    "Handle daily administrative work, vendor bill verification, and database cleanup with organized back-office support.",
};

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const categoryKey = SERVICE_TO_PROJECT_CATEGORY[service.slug];
  const enquiryHref = categoryKey
    ? `/project-opportunities?category=${encodeURIComponent(categoryKey)}`
    : "/project-opportunities";

  const heroImage = getServiceImage(service.slug);
  const closingCopy =
    SERVICE_CLOSING_COPY[service.slug] ??
    "Share your project requirements with us to find reviewed delivery partners, or apply to join our delivery network.";

  return (
    <>
      {/* 1. Solution Detail Hero Section */}
      <SolutionDetailHero
        service={service}
        heroImage={heroImage}
        enquiryHref={enquiryHref}
      />

      {/* 2. Approved Split-Screen Service Presentation Layout */}
      <ServiceSplitScreenSection
        service={service}
        heroImage={heroImage}
        enquiryHref={enquiryHref}
      />

      {/* 2. Compact, Visually Strong Dark Navy Closing Section */}
      <section
        aria-label="Discuss requirements"
        className="border-t border-[#1C204B] bg-[#080B2E] text-white py-12 sm:py-14 lg:py-16"
      >
        <div className="shell max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Let&apos;s discuss your requirements.
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/80 font-sans">
              {closingCopy}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href={enquiryHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-orange px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-md transition-all duration-200 hover:bg-[#F05E47] hover:shadow-orange/20 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
            >
              <span>Submit a Requirement</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/partnerships/apply"
              className="inline-flex items-center justify-center rounded-md border border-white/25 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white transition-all duration-200 hover:border-white/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Apply as a delivery partner
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
