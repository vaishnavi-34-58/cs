import type { Metadata } from "next";
import FormFlow from "@/components/FormFlow";
import { COUNTRY_OPTIONS, SERVICE_CATEGORY_OPTIONS } from "@/lib/content";
import type { Step } from "@/lib/forms";

export const metadata: Metadata = {
  title: "Partner Application",
  description:
    "Submit your company profile, capabilities, infrastructure summary, references, and supporting evidence for Coral Swift partner eligibility review.",
  openGraph: {
    title: "Partner Application | Coral Swift",
    description:
      "Multi-step qualification intake for established IT and Non-IT delivery partners.",
    type: "website",
  },
};

const currentYear = new Date().getFullYear();

const steps: Step[] = [
  {
    title: "Company & contact",
    subtitle: "Legal details, authorized contact",
    description: "Legal entity details and authorized business representative.",
    fields: [
      {
        name: "legalName",
        label: "Legal company name",
        required: true,
        maxLength: 200,
        span: 1,
        section: "Company",
        placeholder: "Acme Software Systems Pvt Ltd",
      },
      {
        name: "year",
        label: "Year established",
        type: "number",
        min: 1800,
        max: currentYear,
        required: true,
        span: 1,
        placeholder: "2019",
        help: "Screening looks for 3+ years of operations.",
      },
      {
        name: "country",
        label: "Country",
        type: "select",
        options: COUNTRY_OPTIONS,
        required: true,
        span: 1,
      },
      {
        name: "website",
        label: "Corporate website",
        type: "url",
        span: 1,
        placeholder: "https://company.com",
      },
      {
        name: "address",
        label: "Registered address",
        type: "textarea",
        required: true,
        maxLength: 500,
        span: 2,
        placeholder: "Registered corporate address, street, city, postal code",
      },
      {
        name: "contact",
        label: "Full name",
        reviewLabel: "Authorized contact name",
        required: true,
        maxLength: 150,
        span: 1,
        section: "Authorized contact",
        placeholder: "Your name",
      },
      {
        name: "designation",
        label: "Designation",
        required: true,
        maxLength: 150,
        span: 1,
        placeholder: "Director of Delivery",
      },
      {
        name: "email",
        label: "Corporate email",
        reviewLabel: "Business email",
        type: "email",
        required: true,
        maxLength: 254,
        span: 1,
        placeholder: "name@company.com",
        help: "Corporate domain email address required.",
      },
      {
        name: "phone",
        label: "Phone",
        reviewLabel: "Phone number",
        type: "tel",
        required: true,
        maxLength: 30,
        span: 1,
        placeholder: "+91 98765 43210",
      },
      {
        name: "contact_country",
        label: "Authorized contact country",
        type: "select",
        options: COUNTRY_OPTIONS,
        required: true,
        span: 2,
      },
    ],
  },
  {
    title: "Scale & capabilities",
    subtitle: "Team, services, infrastructure",
    description: "Workforce scale, turnover band, preferred pathway, and core capabilities.",
    fields: [
      {
        name: "workforce",
        label: "Workforce size",
        type: "select",
        span: 1,
        section: "1. Scale & Commercial Track",
        sectionDescription:
          "Used to route your profile alongside proposed screening criteria.",
        options: [
          { value: "under_50", label: "Under 50" },
          { value: "50_to_100", label: "50–100" },
          { value: "101_to_250", label: "101–250" },
          { value: "over_250", label: "250+" },
        ],
        required: true,
        help: "Proposed baseline is 50+ employed personnel; exceptions follow internal review.",
      },
      {
        name: "turnover",
        label: "Annual turnover range",
        type: "select",
        span: 1,
        options: [
          { value: "under_inr_2_crore", label: "Under INR 2 crore" },
          { value: "inr_2_to_10_crore", label: "INR 2–10 crore" },
          { value: "over_inr_10_crore", label: "Above INR 10 crore" },
        ],
        required: true,
        help: "INR 2 crore threshold is proposed for direct project allocation.",
      },
      {
        name: "model",
        label: "Preferred engagement model",
        type: "select",
        span: 2,
        options: [
          {
            value: "direct_project_engagement",
            label: "Direct project engagement",
          },
          { value: "vendor_subcontracting", label: "Vendor / subcontracting" },
          {
            value: "strategic_merger_integration",
            label: "Strategic merger / integration discussion",
          },
        ],
        required: true,
      },
      {
        name: "service_categories",
        label: "Service categories",
        type: "checkbox-group",
        options: SERVICE_CATEGORY_OPTIONS,
        max: 12,
        required: true,
        section: "2. Delivery Capabilities",
        sectionDescription:
          "Select every service domain your organization actively delivers.",
        help: "Select one or more capabilities your organization delivers.",
      },
      {
        name: "clients",
        label: "Client experience & domain summary",
        type: "textarea",
        maxLength: 4000,
        required: true,
        span: 2,
        help: "Business-level summary only. Do not include patient, banking, or personal financial data.",
      },
      {
        name: "infra",
        label: "Infrastructure & security summary",
        type: "textarea",
        maxLength: 4000,
        required: true,
        span: 2,
        section: "3. Delivery Infrastructure",
        sectionDescription: "Outline seating/remote capacity, network redundancy, and security practices.",
        help: "Outline seating/remote capacity, network redundancy, and operational security practices.",
      },
    ],
  },
  {
    title: "Evidence & consent",
    subtitle: "Documents, references",
    description:
      "Attach client references, supporting documentation, and confirm your declaration.",
    fields: [
      {
        name: "client_references",
        label: "Client references",
        type: "references",
        max: 5,
        required: true,
        span: 2,
        section: "1. Client References",
        sectionDescription: "Two client references are required; up to five total references may be added.",
        help: "Two client references are required; up to five total references may be added.",
      },
      {
        name: "reg",
        label: "Company registration proof",
        type: "file",
        multiple: true,
        maxFiles: 3,
        span: 2,
        section: "2. Core Screening Evidence (Optional at Initial Intake)",
        sectionDescription:
          "Files upload directly to private quarantine storage when submitting the application.",
        evidenceCategory: "registration_proof",
        help: "Optional. Incorporate/registration records up to 5 MB per file.",
      },
      {
        name: "fin",
        label: "Latest financial statements",
        type: "file",
        multiple: true,
        maxFiles: 3,
        span: 2,
        evidenceCategory: "financial_statements",
        help: "Optional. Audited or management financials up to 5 MB per file.",
      },
      {
        name: "operating_history_doc",
        label: "Operating history proof",
        type: "file",
        multiple: true,
        maxFiles: 3,
        span: 2,
        layout: "compact",
        evidenceCategory: "operating_history",
        help: "Incorporation record or 3+ year operating track record",
      },
      {
        name: "employee_strength_doc",
        label: "Employee strength attestation",
        type: "file",
        multiple: true,
        maxFiles: 3,
        span: 2,
        layout: "compact",
        evidenceCategory: "employee_strength",
        help: "Staffing headcount summary or payroll size overview",
      },
      {
        name: "service_portfolio_doc",
        label: "Service portfolio deck",
        type: "file",
        multiple: true,
        maxFiles: 3,
        span: 2,
        layout: "compact",
        evidenceCategory: "service_portfolio",
        help: "Capability overview, domain credentials, or delivery deck",
      },
      {
        name: "infrastructure_doc",
        label: "Infrastructure & security overview",
        type: "file",
        multiple: true,
        maxFiles: 3,
        span: 2,
        layout: "compact",
        evidenceCategory: "infrastructure_summary",
        help: "Facility, redundancy, or security posture summary document",
      },
      {
        name: "reference_letters",
        label: "Client reference letters",
        type: "file",
        multiple: true,
        maxFiles: 3,
        span: 2,
        layout: "compact",
        evidenceCategory: "client_references",
        help: "Client reference letters or engagement confirmations",
      },
      {
        name: "consent",
        label:
          "I confirm the information provided is accurate and I consent to Coral Swift processing these business details to evaluate this partner application. I understand submission does not guarantee approval or project allocation.",
        reviewLabel: "Application declaration & consent",
        type: "checkbox",
        required: true,
        span: 2,
        section: "3. Applicant Declaration",
      },
    ],
  },
];

export default function PartnerApplicationPage() {
  return (
    <FormFlow
      formType="partner-application"
      submitPath="/api/v1/enquiries/partner"
      uploadPurpose="partner_evidence"
      steps={steps}
      layoutVariant="split-screen"
      sidebarEyebrow="PARTNER QUALIFICATION"
      sidebarTitle="Become a Coral Swift delivery partner"
      sidebarDescription="Four short steps. Save and continue anytime."
      sidebarChecklist={[
        "Registration proof",
        "3-year history",
        "Financial statements",
        "Two references",
      ]}
      reviewTitle="Review & submit"
      reviewButtonLabel="Review application"
      submitLabel="Submit application"
    />
  );
}
