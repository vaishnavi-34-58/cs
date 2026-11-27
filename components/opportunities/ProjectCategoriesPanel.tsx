"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Layers, Cpu, Database } from "lucide-react";
import type { ProjectCategoryItem } from "@/lib/api";
import { PROJECT_CATEGORY_META } from "@/lib/content";

interface ProjectCategoriesPanelProps {
  initialCategories?: ProjectCategoryItem[];
}

interface CategoryCardItem {
  key: string;
  index: string;
  title: string;
  scope: string;
  serviceSlug?: string;
  group: "it" | "non_it";
}

const DEFAULT_IT_CATEGORIES: CategoryCardItem[] = [
  {
    key: "erp_implementation",
    index: "01",
    title: "Enterprise ERP Implementation",
    scope: "HRMS, finance, workflow automation, reporting, and enterprise integrations.",
    serviceSlug: "erp-solutions",
    group: "it",
  },
  {
    key: "web_app_development",
    index: "02",
    title: "Web Applications & Business Portals",
    scope: "Customer-facing applications, APIs, business portals, QA, and maintenance.",
    serviceSlug: "web-applications-and-business-portals",
    group: "it",
  },
  {
    key: "custom_software",
    index: "03",
    title: "Custom Software Development",
    scope: "Bespoke backend services, integrations, middleware, and business applications.",
    serviceSlug: "custom-software-development",
    group: "it",
  },
  {
    key: "cloud_infrastructure",
    index: "04",
    title: "Cloud & Infrastructure",
    scope: "Cloud migration, environment automation, infrastructure, and operational support.",
    serviceSlug: "cloud-and-infrastructure",
    group: "it",
  },
  {
    key: "testing_maintenance",
    index: "05",
    title: "Software Testing & Quality Assurance",
    scope: "Functional testing, automated regression suites, and quality engineering.",
    serviceSlug: "software-testing-and-maintenance",
    group: "it",
  },
  {
    key: "digital_transformation",
    index: "06",
    title: "Digital Transformation",
    scope: "Business process modernization, cloud enablement, and operational scaling.",
    serviceSlug: "custom-software-development",
    group: "it",
  },
];

const DEFAULT_NON_IT_CATEGORIES: CategoryCardItem[] = [
  {
    key: "medical_coding_billing",
    index: "01",
    title: "Medical Coding & Billing",
    scope: "Healthcare documentation review, charge capture, and revenue cycle support.",
    serviceSlug: "medical-coding-and-billing",
    group: "non_it",
  },
  {
    key: "healthcare_support",
    index: "02",
    title: "Healthcare Operations",
    scope: "Healthcare process support, eligibility verification, and administrative operations.",
    serviceSlug: "healthcare-support",
    group: "non_it",
  },
  {
    key: "banking_kyc",
    index: "03",
    title: "Banking KYC Operations",
    scope: "Customer verification, documentation review, and compliance checklist processing.",
    serviceSlug: "banking-kyc-operations",
    group: "non_it",
  },
  {
    key: "mortgage_processing",
    index: "04",
    title: "Mortgage Operations",
    scope: "Loan file stacking, document processing, title coordination, and QA audits.",
    serviceSlug: "mortgage-operations",
    group: "non_it",
  },
  {
    key: "mutual_fund_operations",
    index: "05",
    title: "Financial & Mutual Fund Operations",
    scope: "Financial documentation, transfer-agency administration, and back-office processing.",
    serviceSlug: "mutual-fund-operations",
    group: "non_it",
  },
  {
    key: "data_entry",
    index: "06",
    title: "Data Entry & Document Processing",
    scope: "Structured data handling, XML conversion, indexing, and high-volume workflows.",
    serviceSlug: "data-entry-and-document-processing",
    group: "non_it",
  },
];

export default function ProjectCategoriesPanel({
  initialCategories = [],
}: ProjectCategoriesPanelProps) {
  const [activeTab, setActiveTab] = useState<"it" | "non_it">("it");

  // Merge live categories if available; otherwise use defaults
  const itCategories =
    initialCategories.length > 0
      ? initialCategories
          .filter((c) => c.group === "it")
          .map((item, idx) => {
            const meta = PROJECT_CATEGORY_META[item.value];
            return {
              key: item.value,
              index: String(idx + 1).padStart(2, "0"),
              title: meta?.title ?? item.value,
              scope: meta?.scope ?? item.label_note,
              serviceSlug: meta?.serviceSlug,
              group: "it" as const,
            };
          })
      : DEFAULT_IT_CATEGORIES;

  const nonItCategories =
    initialCategories.length > 0
      ? initialCategories
          .filter((c) => c.group === "non_it")
          .map((item, idx) => {
            const meta = PROJECT_CATEGORY_META[item.value];
            return {
              key: item.value,
              index: String(idx + 1).padStart(2, "0"),
              title: meta?.title ?? item.value,
              scope: meta?.scope ?? item.label_note,
              serviceSlug: meta?.serviceSlug,
              group: "non_it" as const,
            };
          })
      : DEFAULT_NON_IT_CATEGORIES;

  const currentCategories =
    activeTab === "it"
      ? itCategories.length > 0
        ? itCategories
        : DEFAULT_IT_CATEGORIES
      : nonItCategories.length > 0
      ? nonItCategories
      : DEFAULT_NON_IT_CATEGORIES;

  return (
    <div className="overflow-hidden rounded-sm border border-line bg-white shadow-card">
      {/* Panel Header */}
      <div className="border-b border-navy/15 bg-navy px-5 py-4 text-white sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-orange" aria-hidden="true" />
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] !text-white">
              Illustrative Project Categories
            </h2>
          </div>
          <span className="rounded-full border border-orange/40 bg-orange/15 px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-[0.14em] text-orange">
            Illustrative
          </span>
        </div>
        <p className="mt-1.5 text-xs text-white/70">
          Representative scope examples only—not active tenders or confirmed projects.
        </p>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Project Category Domains"
        className="grid grid-cols-2 border-b border-line bg-soft/75"
      >
        <button
          type="button"
          role="tab"
          id="tab-it-solutions"
          aria-selected={activeTab === "it"}
          aria-controls="panel-it-solutions"
          onClick={() => setActiveTab("it")}
          className={`flex items-center justify-center gap-2 border-b-2 py-3.5 text-xs font-semibold uppercase tracking-wider transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta ${
            activeTab === "it"
              ? "border-magenta bg-white text-navy font-bold shadow-sm"
              : "border-transparent text-navy2/70 hover:text-navy hover:bg-soft"
          }`}
        >
          <Cpu className="h-3.5 w-3.5 text-magenta" aria-hidden="true" />
          <span>IT Solutions</span>
        </button>

        <button
          type="button"
          role="tab"
          id="tab-non-it-solutions"
          aria-selected={activeTab === "non_it"}
          aria-controls="panel-non-it-solutions"
          onClick={() => setActiveTab("non_it")}
          className={`flex items-center justify-center gap-2 border-b-2 py-3.5 text-xs font-semibold uppercase tracking-wider transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta ${
            activeTab === "non_it"
              ? "border-magenta bg-white text-navy font-bold shadow-sm"
              : "border-transparent text-navy2/70 hover:text-navy hover:bg-soft"
          }`}
        >
          <Database className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
          <span>Non-IT &amp; Business Ops</span>
        </button>
      </div>

      {/* Categories List */}
      <div
        id={activeTab === "it" ? "panel-it-solutions" : "panel-non-it-solutions"}
        role="tabpanel"
        aria-labelledby={activeTab === "it" ? "tab-it-solutions" : "tab-non-it-solutions"}
        className="divide-y divide-line p-2 sm:p-3"
      >
        {currentCategories.map((item) => (
          <div
            key={item.key}
            className="group flex flex-col justify-between gap-2 p-3 sm:p-3.5 transition-colors hover:bg-soft/60"
          >
            <div>
              {item.serviceSlug && (
                <div className="flex justify-end">
                  <Link
                    href={`/services/${item.serviceSlug}`}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-navy/70 transition-colors group-hover:text-magenta"
                  >
                    <span>Scope guide</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              )}
              <h3 className="mt-1 font-heading text-sm font-semibold text-navy">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-navy2">
                {item.scope}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Safeguards Footer Note */}
      <div className="border-t border-line bg-soft/40 px-5 py-3.5 text-[11px] leading-relaxed text-muted">
        <strong className="font-semibold text-navy">Safeguard:</strong> All scopes undergo
        independent technical qualification and mutual scoping prior to delivery engagement.
      </div>
    </div>
  );
}

