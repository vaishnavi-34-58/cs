"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Info } from "lucide-react";
import FormFlow from "@/components/FormFlow";
import { COUNTRY_OPTIONS, SERVICE_CATEGORY_OPTIONS } from "@/lib/content";
import { resolvePartnerInitialValues, type Field, type Step, type Values } from "@/lib/forms";

const CURRENT_YEAR = new Date().getFullYear();

export const PARTNER_APPLICATION_STEPS: Step[] = [
  {
    title: "Company Profile",
    subtitle: "Legal entity & authorized contact",
    description:
      "Provide your registered legal company details and the authorized representative for this collaboration application.",
    fields: [
      {
        name: "legalName",
        label: "Legal Company Name",
        required: true,
        maxLength: 200,
        span: 1,
        section: "1. Company Information",
        placeholder: "Acme Software Systems Pvt Ltd",
      },
      {
        name: "year",
        label: "Year Established",
        type: "number",
        min: 1800,
        max: CURRENT_YEAR,
        required: true,
        span: 1,
        placeholder: "2019",
      },
      {
        name: "website",
        label: "Company Website",
        type: "url",
        span: 1,
        placeholder: "https://company.com",
      },
      {
        name: "country",
        label: "Country",
        reviewLabel: "Country",
        type: "select",
        options: COUNTRY_OPTIONS,
        required: true,
        span: 1,
      },
      {
        name: "address",
        label: "Registered Address",
        type: "textarea",
        required: true,
        maxLength: 500,
        span: 2,
        placeholder: "Registered corporate street address, city, state/region, postal code",
      },
      {
        name: "contact",
        label: "Authorized Contact Name",
        required: true,
        maxLength: 150,
        span: 1,
        section: "2. Authorized Contact Details",
        placeholder: "Full name of authorized representative",
      },
      {
        name: "designation",
        label: "Designation",
        required: true,
        maxLength: 150,
        span: 1,
        placeholder: "Director of Delivery / Managing Partner",
      },
      {
        name: "email",
        label: "Business Email",
        type: "email",
        required: true,
        maxLength: 254,
        span: 1,
        placeholder: "name@company.com",
        help: "Official corporate email address for application updates.",
      },
      {
        name: "phone",
        label: "Phone Number",
        type: "tel",
        required: true,
        maxLength: 30,
        span: 1,
        placeholder: "98765 43210",
      },
    ],
  },
  {
    title: "Business Capabilities",
    subtitle: "Scale, portfolio & infrastructure",
    description:
      "Share your organization scale, service domains, past client delivery experience, and operational infrastructure.",
    fields: [
      {
        name: "workforce",
        label: "Workforce / Employee Count",
        type: "select",
        span: 1,
        section: "1. Scale & Commercial Profile",
        sectionDescription:
          "Used to understand your organization's delivery capacity and commercial scale.",
        options: [
          { value: "under_50", label: "Under 50 personnel" },
          { value: "50_to_100", label: "50–100 personnel" },
          { value: "101_to_250", label: "101–250 personnel" },
          { value: "over_250", label: "Over 250 personnel" },
        ],
        required: true,
      },
      {
        name: "turnover",
        label: "Annual Turnover Range",
        type: "select",
        span: 1,
        options: [
          { value: "under_inr_2_crore", label: "Under ₹2 crore (Under INR 2 crore)" },
          { value: "inr_2_to_10_crore", label: "₹2 crore – ₹10 crore (INR 2–10 crore)" },
          { value: "over_inr_10_crore", label: "Above ₹10 crore (Over INR 10 crore)" },
        ],
        required: true,
      },
      {
        name: "service_categories",
        label: "Service Categories",
        type: "checkbox-group",
        options: SERVICE_CATEGORY_OPTIONS,
        max: 12,
        required: true,
        section: "2. Capabilities & Portfolio",
        sectionDescription:
          "Select all IT and Non-IT service domains your organization actively delivers.",
        help: "Select at least one core service category.",
      },
      {
        name: "servicePortfolio",
        label: "Service Portfolio",
        type: "textarea",
        maxLength: 1500,
        span: 2,
        placeholder:
          "Summarize your flagship service offerings, delivery methodologies, engagement models, and domain specializations.",
        help: "Optional structured narrative submitted alongside your capability record.",
      },
      {
        name: "clients",
        label: "Client Experience",
        type: "textarea",
        maxLength: 2000,
        required: true,
        span: 2,
        placeholder:
          "Outline representative client engagements, industry verticals served, delivery regions, and outcomes achieved.",
        help: "Business-level summary only. Do not include confidential patient, banking, or personal records.",
      },
      {
        name: "infra",
        label: "Infrastructure Summary",
        type: "textarea",
        maxLength: 2000,
        required: true,
        span: 2,
        section: "3. Delivery Infrastructure & Technical Readiness",
        placeholder:
          "Describe delivery centres, seating/remote capacity, network redundancy, access controls, and business continuity practices.",
      },
      {
        name: "technicalCapabilities",
        label: "Technical / Operational Capabilities",
        type: "textarea",
        maxLength: 1500,
        span: 2,
        placeholder:
          "Detail engineering stacks, QA automation frameworks, ERP platforms, clinical/financial workflow tools, and SLA metrics.",
        help: "Optional technical & operational stack summary included in your infrastructure assessment.",
      },
    ],
  },
  {
    title: "Engagement Model",
    subtitle: "Pathway & track details",
    description:
      "Choose your preferred collaboration pathway and answer the pathway-specific alignment questions.",
    fields: [
      {
        name: "model",
        label: "Preferred Engagement Pathway",
        type: "radio-cards",
        required: true,
        span: 2,
        section: "1. Select Collaboration Track",
        options: [
          {
            value: "direct_project_engagement",
            label: "Direct Project Engagement",
            badge: "₹2 Cr+ & 50+ Staff Benchmark",
            description:
              "Manage end-to-end international client projects from requirement confirmation to final milestone handover under direct Coral Swift coordination.",
          },
          {
            value: "vendor_subcontracting",
            label: "Vendor Subcontracting",
            badge: "Specialist Delivery",
            description:
              "Execute specialized technical modules, QA workflows, or operational workstreams under structured service agreements and defined SLAs.",
          },
          {
            value: "strategic_merger_integration",
            label: "Strategic Merger & Integration",
            badge: "Executive Track",
            description:
              "Explore deeper organizational alignment, joint delivery capability integration, or strategic merger opportunities.",
          },
        ],
      },
      {
        name: "direct_delivery_notes",
        label: "End-to-End Project Governance & Capacity Readiness",
        type: "textarea",
        maxLength: 1000,
        span: 2,
        section: "2. Pathway-Specific Details",
        visibleWhen: (vals) => vals.model === "direct_project_engagement",
        placeholder:
          "Describe your account leadership structure, multi-sprint milestone ownership, and team allocation readiness for full project engagements.",
        help: "Recommended for Direct Project Engagement evaluation.",
      },
      {
        name: "vendor_scope_notes",
        label: "Specialist Modules, Shift Coverage & SLA Commitment",
        type: "textarea",
        maxLength: 1000,
        span: 2,
        section: "2. Pathway-Specific Details",
        visibleWhen: (vals) => vals.model === "vendor_subcontracting",
        placeholder:
          "Specify the focused modules or operational queues your team delivers best, operating shift windows, and standard SLA benchmarks.",
        help: "Recommended for Vendor Subcontracting alignment.",
      },
      {
        name: "strategic_alignment_notes",
        label: "Strategic Objectives & Organizational Synergy",
        type: "textarea",
        maxLength: 1000,
        span: 2,
        section: "2. Pathway-Specific Details",
        visibleWhen: (vals) => vals.model === "strategic_merger_integration",
        placeholder:
          "Outline your leadership vision, complementary delivery strengths, and preferred integration or strategic partnership structure.",
        help: "Prefer a separate confidential executive-only channel? Use our Strategic Discussions link shown above.",
      },
    ],
  },
  {
    title: "Supporting Documents",
    subtitle: "References & evidence upload",
    description:
      "Provide two verifiable client references and upload supporting corporate evidence via secure encrypted transfer.",
    fields: [
      {
        name: "client_references",
        label: "Client References",
        type: "references",
        max: 5,
        required: true,
        span: 2,
        section: "1. Verifiable Client References",
        sectionDescription:
          "Two client references are required by application schema; up to five may be attached.",
        help: "Two client references are required (up to 5 max).",
      },
      {
        name: "reg",
        label: "Registration Proof",
        type: "file",
        multiple: true,
        maxFiles: 3,
        span: 2,
        section: "2. Supporting Evidence Uploads (Optional at Initial Intake)",
        sectionDescription:
          "Accepted formats: PDF, PNG, JPG, DOCX, XLSX (up to 5 MB per file, max 20 files total).",
        evidenceCategory: "registration_proof",
        help: "Certificate of incorporation, business license, or tax registration proof.",
      },
      {
        name: "operating_history_doc",
        label: "Operating History / Incorporation Details",
        type: "file",
        multiple: true,
        maxFiles: 3,
        span: 2,
        evidenceCategory: "operating_history",
        help: "Incorporation timeline or 3+ year operating track record document.",
      },
      {
        name: "employee_strength_doc",
        label: "Employee Strength Proof",
        type: "file",
        multiple: true,
        maxFiles: 3,
        span: 2,
        evidenceCategory: "employee_strength",
        help: "Staffing headcount summary, payroll band attestation, or org chart.",
      },
      {
        name: "fin",
        label: "Financial Statements",
        type: "file",
        multiple: true,
        maxFiles: 3,
        span: 2,
        evidenceCategory: "financial_statements",
        help: "Latest audited financials or management turnover statement.",
      },
      {
        name: "service_portfolio_doc",
        label: "Service Portfolio",
        type: "file",
        multiple: true,
        maxFiles: 3,
        span: 2,
        evidenceCategory: "service_portfolio",
        help: "Corporate capability deck, case studies, or service catalog.",
      },
      {
        name: "infrastructure_doc",
        label: "Infrastructure Summary",
        type: "file",
        multiple: true,
        maxFiles: 3,
        span: 2,
        evidenceCategory: "infrastructure_summary",
        help: "Facility architecture, redundancy, and security posture overview.",
      },
      {
        name: "reference_letters",
        label: "Client References (Letters / Confirmations)",
        type: "file",
        multiple: true,
        maxFiles: 3,
        span: 2,
        evidenceCategory: "client_references",
        help: "Signed client recommendation letters or project completion certificates.",
      },
    ],
  },
];

export const PARTNER_REVIEW_FIELDS: Field[] = [
  {
    name: "consent",
    label:
      "I confirm the details provided in this application are accurate to the best of my knowledge and consent to Coral Swift processing this corporate information and supporting documents for this collaboration application.",
    reviewLabel: "Privacy notice & declaration",
    type: "checkbox",
    required: true,
    span: 2,
  },
];

function renderPathwayNotice(stepIndex: number, values: Values) {
  if (stepIndex === 2) {
    const model = typeof values.model === "string" ? values.model : "";

    if (model === "strategic_merger_integration") {
      return (
        <div className="rounded-2xl border border-[#D8561A]/30 bg-[#FFF7F0] p-4 text-xs leading-relaxed text-navy2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-navy">
                Confidential Strategic Discussion Track Available
              </p>
              <p className="mt-1">
                If your executive team wishes to discuss an integration or M&amp;A proposal
                without completing operational delivery documentation right away, you may use
                our separate{" "}
                <strong className="text-navy">Strategic Discussions</strong> channel.
              </p>
            </div>
            <Link
              href="/strategic-discussions"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-navy/20 bg-white px-3.5 py-2 text-xs font-semibold text-navy transition-colors hover:border-[#D8561A] hover:text-[#D8561A]"
            >
              <span>Open Strategic Discussion</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      );
    }

    if (model === "direct_project_engagement") {
      return (
        <div className="rounded-2xl border border-navy/15 bg-white p-4 text-xs leading-relaxed text-navy2">
          <div className="flex items-start gap-2.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
            <div>
              <p className="font-semibold text-navy">
                Direct Project Engagement Track
              </p>
              <p className="mt-1">
                Designed for established delivery teams managing end-to-end client
                initiatives from requirement confirmation through final milestone handover.
              </p>
            </div>
          </div>
        </div>
      );
    }

    if (model === "vendor_subcontracting") {
      return (
        <div className="rounded-2xl border border-navy/15 bg-white p-4 text-xs leading-relaxed text-navy2">
          <div className="flex items-start gap-2.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
            <div>
              <p className="font-semibold text-navy">
                Vendor &amp; Specialist Module Track
              </p>
              <p className="mt-1">
                Focused specialist units are evaluated on domain expertise, quality controls,
                and SLA dependability across targeted project workstreams.
              </p>
            </div>
          </div>
        </div>
      );
    }
  }

  return null;
}

export default function PartnerApplicationClient() {
  const searchParams = useSearchParams();
  const queryString = searchParams?.toString() ?? "";

  const initialValues = useMemo(
    () => resolvePartnerInitialValues(searchParams),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [queryString]
  );

  return (
    <FormFlow
      key={queryString || "default"}
      formType="partner-application"
      submitPath="/api/v1/enquiries/partner"
      uploadPurpose="partner_evidence"
      steps={PARTNER_APPLICATION_STEPS}
      reviewFields={PARTNER_REVIEW_FIELDS}
      reviewFieldsHeader="Declaration & Privacy Consent"
      reviewTitle="Review & Submit"
      reviewDescription="Verify all entered profile, capability, pathway, and supporting document details before final submission."
      reviewButtonLabel="Review & Submit"
      submitLabel="Submit Collaboration Application"
      layoutVariant="centered-card"
      maxWidthClass="max-w-[860px]"
      headerEyebrow="DELIVERY COLLABORATION"
      headerTitle="Collaboration Application"
      headerDescription="Submit your organization profile, technical and operational capabilities, preferred collaboration model, and supporting documents for review."
      renderStepNotice={renderPathwayNotice}
      initialValues={initialValues}
    />
  );
}
