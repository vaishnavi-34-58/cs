import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Workflow,
  Cpu,
  Layers,
  RefreshCw,
  FileText,
  CheckCircle2,
  Database,
  ShieldCheck,
  BarChart3,
  Lock,
  Settings,
  ClipboardCheck,
  Users,
  FileSpreadsheet,
  TrendingUp,
  Code,
  Cloud,
  Boxes,
  FileCheck,
  Activity,
  Briefcase,
  type LucideIcon,
} from "lucide-react";
import type { ServiceDetail } from "@/lib/services-data";

export interface CapabilityCard {
  title: string;
  description: string;
  icon: LucideIcon;
}

const SERVICE_CAPABILITY_MAP: Record<string, CapabilityCard[]> = {
  "custom-software-development": [
    {
      title: "Workflow Automation",
      description:
        "Automated workflow engines and approval routing tailored to internal operational policies.",
      icon: Workflow,
    },
    {
      title: "System Integration",
      description:
        "Middleware layers synchronizing disparate legacy databases, APIs, and reporting stores.",
      icon: Cpu,
    },
    {
      title: "Custom Application Development",
      description:
        "Bespoke backend services, schemas, and processing pipelines built to exact specifications.",
      icon: Code,
    },
    {
      title: "Application Modernization",
      description:
        "Incremental refactoring of legacy utilities into maintainable, modular service components.",
      icon: RefreshCw,
    },
  ],
  "erp-solutions": [
    {
      title: "Finance & Reconciliation",
      description:
        "Automated multi-entity consolidation, general ledger, and accounting reconciliation workflows.",
      icon: FileSpreadsheet,
    },
    {
      title: "HRMS & Payroll Operations",
      description:
        "Employee lifecycle records, payroll integrations, and role-based access management.",
      icon: Users,
    },
    {
      title: "Supply Chain & Inventory",
      description:
        "Vendor order orchestration, procurement tracking, and automated inventory reporting.",
      icon: Boxes,
    },
    {
      title: "Enterprise Bridges",
      description:
        "Custom API bridges connecting ERP cores to CRM, billing, and operational systems.",
      icon: Layers,
    },
  ],
  "web-applications-and-business-portals": [
    {
      title: "Partner & Client Workspaces",
      description:
        "Secure B2B intake portals with structured profiles and document submission queues.",
      icon: Users,
    },
    {
      title: "Operations Dashboards",
      description:
        "Internal review consoles for task triage, review workflows, and executive reporting.",
      icon: Layers,
    },
    {
      title: "API & System Bridges",
      description:
        "RESTful and webhook-driven integrations linking portals to databases and identity providers.",
      icon: Database,
    },
    {
      title: "Accessible Responsive UI",
      description:
        "Clean, maintainable TypeScript and Next.js interfaces built for desktop, tablet, and mobile.",
      icon: Code,
    },
  ],
  "cloud-and-infrastructure": [
    {
      title: "Cloud Workload Migration",
      description:
        "Systematic workload assessment, dependency mapping, and staged cutovers with rollback paths.",
      icon: Cloud,
    },
    {
      title: "CI/CD & Release Automation",
      description:
        "Automated build pipelines, test gating, and controlled rollback deployment automation.",
      icon: Workflow,
    },
    {
      title: "Observability & Runbooks",
      description:
        "Centralized logging, uptime alerting, backup verification, and disaster-recovery rehearsals.",
      icon: Activity,
    },
    {
      title: "Infrastructure Hardening",
      description:
        "Environment isolation, cloud cost hygiene reviews, and access-control security policies.",
      icon: ShieldCheck,
    },
  ],
  "software-testing-and-maintenance": [
    {
      title: "Automated Regression Suites",
      description:
        "Unit, component, and end-to-end test suites preventing regressions during releases.",
      icon: CheckCircle2,
    },
    {
      title: "Performance & Load Testing",
      description:
        "Simulated throughput checks, database index benchmarking, and API latency testing.",
      icon: BarChart3,
    },
    {
      title: "Scheduled Maintenance",
      description:
        "Dependency upgrades, vulnerability remediation, and scheduled operational maintenance.",
      icon: Settings,
    },
    {
      title: "Defect Triage & SLA Support",
      description:
        "Structured bug reproduction environments, prioritization queues, and turnaround tracking.",
      icon: ClipboardCheck,
    },
  ],
  "digital-transformation": [
    {
      title: "Process Digitization",
      description:
        "Translating manual, paper-heavy workflows into auditable, digital operational paths.",
      icon: Workflow,
    },
    {
      title: "Legacy Architecture Evolution",
      description:
        "Staged re-platforming of legacy tools to modern cloud and web architecture.",
      icon: RefreshCw,
    },
    {
      title: "Data & Analytics Unification",
      description:
        "Connecting siloed data stores into standardized operational dashboards and executive feeds.",
      icon: BarChart3,
    },
    {
      title: "Operational Enablement",
      description:
        "Structured transition runbooks, role-based training, and post-rollout stabilization.",
      icon: FileText,
    },
  ],
  "medical-coding-and-billing": [
    {
      title: "ICD-10 & CPT Coding",
      description:
        "Accurate diagnostic and procedural coding reviewed by credentialed medical coding specialists.",
      icon: FileText,
    },
    {
      title: "Claims Intake & Scrubbing",
      description:
        "Pre-submission charge capture, demographic validation, and clearinghouse error scrubbing.",
      icon: CheckCircle2,
    },
    {
      title: "Denial Management & Appeals",
      description:
        "Root-cause analysis of rejected claims with structured, documented appeal resubmissions.",
      icon: ClipboardCheck,
    },
    {
      title: "Revenue Cycle Auditing",
      description:
        "Continuous compliance reviews, documentation checks, and quality-assurance metric tracking.",
      icon: BarChart3,
    },
  ],
  "healthcare-support": [
    {
      title: "Patient Intake Verification",
      description:
        "Demographic verification, insurance eligibility checks, and structured pre-authorization intake.",
      icon: Users,
    },
    {
      title: "Prior Authorization Tracking",
      description:
        "Managing payer authorization requests, clinical documentation packets, and follow-up queues.",
      icon: ClipboardCheck,
    },
    {
      title: "Clinical Record Indexing",
      description:
        "Organizing medical records, indexing incoming physician documentation, and EHR filing.",
      icon: FileText,
    },
    {
      title: "Provider Credentialing",
      description:
        "Maintaining provider dossiers, licensing verification, and payer re-credentialing schedules.",
      icon: ShieldCheck,
    },
  ],
  "data-entry-and-document-processing": [
    {
      title: "High-Volume Data Capture",
      description:
        "Structured transcription, dual-key verification, and indexing across high-volume intake batches.",
      icon: Database,
    },
    {
      title: "Document Classification & OCR",
      description:
        "Automated document indexing, metadata tagging, and optical character recognition scrubbing.",
      icon: FileText,
    },
    {
      title: "Form Extraction & Validation",
      description:
        "Extracting structured data from application forms, invoices, and legal correspondence.",
      icon: ClipboardCheck,
    },
    {
      title: "Exception Queue Remediation",
      description:
        "Specialist manual triage for flagged, low-confidence, or mismatched intake records.",
      icon: Workflow,
    },
  ],
  "banking-kyc-operations": [
    {
      title: "Customer Due Diligence (CDD)",
      description:
        "Identity document review, address proof cross-referencing, and beneficial ownership checks.",
      icon: ShieldCheck,
    },
    {
      title: "Sanctions & PEP Screening",
      description:
        "Screening entity records against international sanction lists and adverse media databases.",
      icon: Lock,
    },
    {
      title: "Remediation Queue Processing",
      description:
        "Systematic outreach, refresh of expired KYC documentation, and record remediation.",
      icon: RefreshCw,
    },
    {
      title: "Transaction Monitoring Support",
      description:
        "First-level triage of flagged transaction alerts under documented escalation rules.",
      icon: Activity,
    },
  ],
  "mortgage-operations": [
    {
      title: "Loan File Setup & Indexing",
      description:
        "Reviewing incoming loan packages, indexing closing disclosures, and borrower documents.",
      icon: FileText,
    },
    {
      title: "Income & Asset Verification",
      description:
        "Cross-referencing W-2s, paystubs, tax transcripts, and bank statements for underwriting.",
      icon: CheckCircle2,
    },
    {
      title: "Title & Appraisal Tracking",
      description:
        "Coordinating title commitment reviews, appraisal receipt verification, and order tracking.",
      icon: ClipboardCheck,
    },
    {
      title: "Post-Closing Document Audit",
      description:
        "Audit-ready file assembly, trailing document retrieval, and quality-control verification.",
      icon: ShieldCheck,
    },
  ],
  "mutual-fund-operations": [
    {
      title: "Account Onboarding & KYC",
      description:
        "Processing retail and institutional investor onboarding, FATCA, and AML documentation.",
      icon: Users,
    },
    {
      title: "Trade Order Processing",
      description:
        "Processing subscription, redemption, and switch orders within documented cut-off windows.",
      icon: TrendingUp,
    },
    {
      title: "Reconciliation & Settlement",
      description:
        "Daily reconciliation of bank accounts, unit balances, and clearinghouse settlements.",
      icon: FileSpreadsheet,
    },
    {
      title: "Dividend & Corporate Actions",
      description:
        "Execution of dividend distributions, reinvestment orders, and corporate action notices.",
      icon: BarChart3,
    },
  ],
  "back-office-support": [
    {
      title: "Operational Queue Management",
      description:
        "Triage, assignment, and processing of routine corporate back-office administrative tasks.",
      icon: Briefcase,
    },
    {
      title: "Vendor Invoice Verification",
      description:
        "Matching purchase orders, delivery receipts, and invoices prior to accounts payable entry.",
      icon: FileCheck,
    },
    {
      title: "Data Hygiene & Enrichment",
      description:
        "Ongoing database clean-up, contact deduplication, and CRM data enrichment.",
      icon: Database,
    },
    {
      title: "Reporting & SLA Tracking",
      description:
        "Compiling periodic operational reports, audit logs, and SLA adherence dashboards.",
      icon: BarChart3,
    },
  ],
};

const DEFAULT_CAPABILITY_ICONS = [Workflow, Cpu, Layers, CheckCircle2];

interface ServiceSplitScreenSectionProps {
  service: ServiceDetail;
  heroImage: { src: string; alt: string };
  enquiryHref: string;
}

export function ServiceSplitScreenSection({
  service,
  heroImage,
  enquiryHref,
}: ServiceSplitScreenSectionProps) {
  const cards =
    SERVICE_CAPABILITY_MAP[service.slug] ??
    service.capabilities.slice(0, 4).map((cap, i) => ({
      title: cap.title,
      description: cap.description,
      icon: DEFAULT_CAPABILITY_ICONS[i % DEFAULT_CAPABILITY_ICONS.length],
    }));

  // Split title into words to highlight the last word in orange
  const titleWords = service.title.split(" ");
  const highlightWord = titleWords.pop();
  const primaryTitle = titleWords.join(" ");

  return (
    <section
      id="capabilities"
      aria-label={`${service.title} capabilities overview`}
      className="border-t border-navy/10 bg-white py-14 sm:py-16 lg:py-20 text-navy"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14 xl:gap-16">
          {/* LEFT COLUMN: Main Service Introduction */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col">
            <div>
              {/* Category Eyebrow */}
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">
                {service.categoryLabel}
              </p>

              {/* Prominent Service Heading */}
              <h2 className="mt-3 font-heading text-2xl sm:text-3xl lg:text-[38px] font-bold leading-tight text-navy">
                <span>{primaryTitle} </span>
                {highlightWord && (
                  <span className="text-orange">{highlightWord}</span>
                )}
              </h2>

              {/* Concise Description (2-3 lines) */}
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-navy2/85 max-w-lg">
                {service.shortSummary}
              </p>

              {/* CTA Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={enquiryHref}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-orange px-6 py-2.5 text-xs sm:text-sm font-semibold text-navy transition-all duration-200 hover:bg-navy hover:text-white shadow-xs"
                >
                  <span>Discuss This Service</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/partnerships/apply"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-navy/20 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
                >
                  <span>Deliver as a partner</span>
                </Link>
              </div>
            </div>

            {/* Bottom Visual Element: Restrained Horizontal Image Strip inspired by reference */}
            <div className="relative mt-6 sm:mt-8 overflow-hidden rounded-xl border border-navy/10 shadow-xs h-32 sm:h-36 w-full group">
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/25 to-transparent"
              />
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <span className="font-semibold text-[11px] uppercase tracking-wider text-white/90">
                  {service.title}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Service Capabilities (2x2 Grid) */}
          <div className="lg:col-span-7 xl:col-span-7">
            {/* Right Column Heading */}
            <div className="mb-6">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy">
                What This Service Covers
              </h3>
            </div>

            {/* 2x2 Grid of 4 Capability Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {cards.map((card) => {
                const IconComponent = card.icon;
                return (
                  <div
                    key={card.title}
                    className="group rounded-2xl border border-navy/10 bg-[#FAFBFD] p-5 sm:p-6 transition-all duration-200 hover:border-orange/40 hover:bg-white hover:shadow-md"
                  >
                    {/* Icon */}
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-orange/10 text-orange transition-colors group-hover:bg-orange group-hover:text-navy">
                      <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </div>

                    {/* Title */}
                    <h4 className="mt-4 font-heading text-base font-bold text-navy transition-colors group-hover:text-orange">
                      {card.title}
                    </h4>

                    {/* Concise Description (1-2 lines) */}
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-navy2/75">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
