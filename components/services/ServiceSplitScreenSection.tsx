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
      title: "Custom Workflow Automation",
      description:
        "We build custom systems that automate your team's repetitive tasks, approvals, and daily business processes.",
      icon: Workflow,
    },
    {
      title: "System & Database Integration",
      description:
        "We connect your separate software tools, databases, and apps so information moves automatically between them.",
      icon: Cpu,
    },
    {
      title: "Custom Software Engineering",
      description:
        "We design and build secure web services, data tools, and custom applications built for your exact needs.",
      icon: Code,
    },
    {
      title: "Software Modernization",
      description:
        "We upgrade older software programs to faster, more secure, and easier-to-maintain cloud platforms.",
      icon: RefreshCw,
    },
  ],
  "erp-solutions": [
    {
      title: "Finance & Accounting Systems",
      description:
        "We set up automated accounting systems to track expenses, match bank payments, and organize corporate books.",
      icon: FileSpreadsheet,
    },
    {
      title: "HR & Payroll Operations",
      description:
        "We connect employee records, work schedules, and payroll systems to calculate pay and benefits accurately.",
      icon: Users,
    },
    {
      title: "Inventory & Supply Management",
      description:
        "We set up tools to track warehouse stock, monitor supplier orders, and alert you when items run low.",
      icon: Boxes,
    },
    {
      title: "System Connections & APIs",
      description:
        "We connect your central ERP software with your sales tools, websites, and customer management systems.",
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
        "We move your company's servers, databases, and apps to secure cloud platforms in careful, planned stages.",
      icon: Cloud,
    },
    {
      title: "Automated Software Releases",
      description:
        "We set up automated deployment pipelines that test and release software updates safely without manual delays.",
      icon: Workflow,
    },
    {
      title: "24/7 Monitoring & Backups",
      description:
        "We set up round-the-clock server health monitoring, instant alert notifications, and automated daily data backups.",
      icon: Activity,
    },
    {
      title: "Cloud Security & Cost Control",
      description:
        "We review your cloud setup to remove unused resources, lower monthly hosting bills, and protect your data.",
      icon: ShieldCheck,
    },
  ],
  "software-testing-and-maintenance": [
    {
      title: "Automated Software Testing",
      description:
        "We write test scripts that automatically check your software for bugs and errors before releases go live.",
      icon: CheckCircle2,
    },
    {
      title: "Performance & Stress Testing",
      description:
        "We test how your website or app handles heavy traffic and slow connections to prevent crashes and slowdowns.",
      icon: BarChart3,
    },
    {
      title: "Scheduled Maintenance & Updates",
      description:
        "We install routine security updates, update third-party libraries, and keep your software running reliably.",
      icon: Settings,
    },
    {
      title: "Bug Fixes & Technical Support",
      description:
        "We investigate user-reported issues, fix software bugs quickly, and track all fixes with clear documentation.",
      icon: ClipboardCheck,
    },
  ],
  "digital-transformation": [
    {
      title: "Paper to Digital Workflows",
      description:
        "We convert paper forms, spreadsheets, and manual filing steps into simple, auditable digital workflows.",
      icon: Workflow,
    },
    {
      title: "Step-by-Step Modernization",
      description:
        "We update legacy business software in planned stages so your daily operations continue without disruption.",
      icon: RefreshCw,
    },
    {
      title: "Unified Business Reporting",
      description:
        "We combine data from different business tools into clear, easy-to-read charts and reports for management.",
      icon: BarChart3,
    },
    {
      title: "Team Training & Support",
      description:
        "We prepare simple guides, checklists, and training sessions so your staff can use new digital tools with ease.",
      icon: FileText,
    },
  ],
  "medical-coding-and-billing": [
    {
      title: "Clinical Chart Coding",
      description:
        "We translate doctor notes and treatment records into accurate ICD-10, CPT, and HCPCS medical billing codes.",
      icon: FileText,
    },
    {
      title: "Insurance Claim Checking",
      description:
        "We review medical claims for missing details, correct coding, and payer guidelines before submission.",
      icon: CheckCircle2,
    },
    {
      title: "Denial Management & Appeals",
      description:
        "We review rejected claims, fix documentation errors, and submit formal appeal letters to recover payments.",
      icon: ClipboardCheck,
    },
    {
      title: "Payment Posting & Records",
      description:
        "We log daily insurance reimbursements, track unpaid balances, and keep clear billing records for your practice.",
      icon: BarChart3,
    },
  ],
  "healthcare-support": [
    {
      title: "Patient Scheduling & Intake",
      description:
        "We handle appointment bookings, verify patient contact information, and send reminders to reduce missed visits.",
      icon: Users,
    },
    {
      title: "Prior Authorization Requests",
      description:
        "We work with health insurance companies to submit medical records and secure treatment approvals on time.",
      icon: ClipboardCheck,
    },
    {
      title: "Medical Records Management",
      description:
        "We organize, index, and file patient medical records into electronic health record systems safely and securely.",
      icon: FileText,
    },
    {
      title: "Doctor & Staff Credentialing",
      description:
        "We organize medical license renewals, hospital privileges, and insurance network paperwork for your staff.",
      icon: ShieldCheck,
    },
  ],
  "data-entry-and-document-processing": [
    {
      title: "High-Volume Data Entry",
      description:
        "We enter information from paper forms, receipts, and invoices into your computer systems with double-check accuracy.",
      icon: Database,
    },
    {
      title: "Document Scanning & OCR",
      description:
        "We scan paper documents, convert image text into searchable computer files, and sort them into digital folders.",
      icon: FileText,
    },
    {
      title: "Form Data Extraction",
      description:
        "We extract structured data from PDF applications, billing statements, and contracts into organized spreadsheets.",
      icon: ClipboardCheck,
    },
    {
      title: "Data Cleanup & Verification",
      description:
        "We remove duplicate entries, correct typing errors, and update outdated contact information across your records.",
      icon: Workflow,
    },
  ],
  "banking-kyc-operations": [
    {
      title: "Customer Identity Checks",
      description:
        "We check government IDs, proof of address, and corporate registrations to confirm customer identities.",
      icon: ShieldCheck,
    },
    {
      title: "Sanctions & Watchlist Screening",
      description:
        "We screen customer and business names against official global sanctions lists and adverse news reports.",
      icon: Lock,
    },
    {
      title: "Account Record Updates",
      description:
        "We contact account holders to refresh expired identity documents and keep customer files up to date.",
      icon: RefreshCw,
    },
    {
      title: "Transaction Review Support",
      description:
        "We review transaction alerts for unusual activity and prepare clear documentation for compliance officers.",
      icon: Activity,
    },
  ],
  "mortgage-operations": [
    {
      title: "Loan File Setup & Stacking",
      description:
        "We organize incoming loan applications, stack required legal disclosures, and check that all initial forms are signed.",
      icon: FileText,
    },
    {
      title: "Income & Asset Verification",
      description:
        "We review paystubs, W-2 tax forms, tax transcripts, and bank statements to confirm borrower income.",
      icon: CheckCircle2,
    },
    {
      title: "Title & Property Tracking",
      description:
        "We coordinate property title reviews, check for property liens, and track appraisal report deliveries.",
      icon: ClipboardCheck,
    },
    {
      title: "Post-Closing Document Audits",
      description:
        "We inspect final signed closing packets for missing initials and verify county deed recording confirmations.",
      icon: ShieldCheck,
    },
  ],
  "mutual-fund-operations": [
    {
      title: "Investor Account Setup",
      description:
        "We process new shareholder account applications, verify tax forms (FATCA/CRS), and check identity details.",
      icon: Users,
    },
    {
      title: "Trade & Order Processing",
      description:
        "We record mutual fund share purchases, redemptions, and class transfers within official market cut-off times.",
      icon: TrendingUp,
    },
    {
      title: "Daily Cash & Asset Balancing",
      description:
        "We compare daily fund bank accounts and custodian records against internal ledgers to ensure accuracy.",
      icon: FileSpreadsheet,
    },
    {
      title: "Dividend Payouts & Statements",
      description:
        "We calculate dividend distributions, process automatic reinvestments, and send quarterly account statements.",
      icon: BarChart3,
    },
  ],
  "back-office-support": [
    {
      title: "Office Task Management",
      description:
        "We manage routine administrative work queues, route incoming requests, and support your daily team tasks.",
      icon: Briefcase,
    },
    {
      title: "Vendor Bill Verification",
      description:
        "We check incoming supplier bills against purchase orders and delivery slips before sending them for payment.",
      icon: FileCheck,
    },
    {
      title: "Customer Database Cleanup",
      description:
        "We clean up customer lists, remove duplicate records, and add missing company details to your CRM software.",
      icon: Database,
    },
    {
      title: "Business Reporting & Logs",
      description:
        "We prepare regular business performance summaries, track task completion times, and maintain organized digital archives.",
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
      aria-label={`${service.title} service overview`}
      className="bg-white py-12 sm:py-16 lg:py-20 text-navy"
    >
      <div className="shell max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-14 xl:gap-16">
          {/* LEFT COLUMN: Main Service Introduction & Visual */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col justify-between">
            <div>
              {/* Category Eyebrow */}
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">
                {service.categoryLabel}
              </p>

              {/* Prominent Service Heading */}
              <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight text-navy">
                <span>{primaryTitle} </span>
                {highlightWord && (
                  <span className="text-orange">{highlightWord}</span>
                )}
              </h2>

              {/* Concise Description (2-3 lines) */}
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-navy2/85 max-w-lg font-sans">
                {service.shortSummary}
              </p>

              {/* CTA Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={enquiryHref}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-orange px-6 py-2.5 text-xs sm:text-sm font-semibold text-navy transition-all duration-200 hover:bg-[#F05E47] hover:text-white shadow-xs"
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

            {/* Bottom Visual Element: Restrained Horizontal Image Strip aligned vertically with right column */}
            <div className="relative mt-8 lg:mt-auto overflow-hidden rounded-xl border border-navy/10 shadow-xs h-36 sm:h-40 w-full group">
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/20 to-transparent"
              />
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <span className="font-semibold text-[11px] uppercase tracking-wider text-white/90">
                  {service.title}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Service Offerings (2x2 Grid) */}
          <div className="lg:col-span-7 xl:col-span-7">
            {/* Right Column Heading */}
            <div className="mb-6">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                What This Service Covers
              </h2>
            </div>

            {/* 2x2 Grid of 4 Offering Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {cards.map((card) => {
                const IconComponent = card.icon;
                return (
                  <div
                    key={card.title}
                    className="group rounded-2xl border border-navy/10 bg-[#FAFBFD] p-5 sm:p-6 transition-all duration-200 hover:border-orange/40 hover:bg-white hover:shadow-md"
                  >
                    {/* Icon Chip */}
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-orange/10 text-orange transition-colors group-hover:bg-orange group-hover:text-navy">
                      <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </div>

                    {/* Title */}
                    <h3 className="mt-4 font-heading text-base font-bold text-navy transition-colors group-hover:text-orange">
                      {card.title}
                    </h3>

                    {/* Concise Plain-English Description */}
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-navy2/75 font-sans">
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
