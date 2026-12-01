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
    fields: [
      {
        name: "legalName",
        label: "Legal company name",
        required: true,
        maxLength: 200,
        span: 1,
        section: "Company details",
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
        placeholder: "Registered street address, city, postal code",
      },
      {
        name: "contact",
        label: "Authorized contact name",
        required: true,
        maxLength: 150,
        span: 1,
        section: "Authorized representative",
        placeholder: "Full name",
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
        label: "Email",
        type: "email",
        required: true,
        maxLength: 254,
        span: 1,
        placeholder: "name@example.com",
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
    ],
  },
  {
    title: "Scale & capabilities",
    fields: [
      {
        name: "workforce",
        label: "Team size",
        type: "select",
        span: 1,
        options: [
          { value: "under_50", label: "Under 50" },
          { value: "50_to_100", label: "50–100" },
          { value: "101_to_250", label: "101–250" },
          { value: "over_250", label: "250+" },
        ],
        required: true,
      },
      {
        name: "turnover",
        label: "Annual revenue range",
        type: "select",
        span: 1,
        options: [
          { value: "under_inr_2_crore", label: "Under INR 2 crore" },
          { value: "inr_2_to_10_crore", label: "INR 2–10 crore" },
          { value: "over_inr_10_crore", label: "Above INR 10 crore" },
        ],
        required: true,
      },
      {
        name: "model",
        label: "Preferred partnership track",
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
      },
      {
        name: "clients",
        label: "Client experience & domain summary",
        type: "textarea",
        maxLength: 4000,
        required: true,
        span: 2,
        placeholder: "Summarize key client engagements and industry experience",
      },
      {
        name: "infra",
        label: "Infrastructure & security summary",
        type: "textarea",
        maxLength: 4000,
        required: true,
        span: 2,
        placeholder: "Outline seating capacity, network redundancy, and security practices",
      },
    ],
  },
  {
    title: "References & documents",
    fields: [
      {
        name: "client_references",
        label: "Client references",
        type: "references",
        max: 5,
        required: true,
        span: 2,
      },
      {
        name: "reg",
        label: "Company registration or financial documents",
        type: "file",
        multiple: true,
        maxFiles: 5,
        span: 2,
        evidenceCategory: "registration_proof",
        help: "Optional. Attach PDF, PNG, JPG, DOCX, or XLSX files (max 5 MB each).",
      },
      {
        name: "service_portfolio_doc",
        label: "Service portfolio or infrastructure overview",
        type: "file",
        multiple: true,
        maxFiles: 5,
        span: 2,
        evidenceCategory: "service_portfolio",
        help: "Optional. Capability overview or delivery deck (max 5 MB each).",
      },
      {
        name: "consent",
        label:
          "I confirm the information provided is accurate and consent to Coral Swift reviewing it for partnership evaluation.",
        reviewLabel: "Application declaration & consent",
        type: "checkbox",
        required: true,
        span: 2,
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
      sidebarTitle="Become a Delivery Partner"
      sidebarDescription="Share your organization profile, core capabilities, and client references to initiate partner review."
      reviewTitle="Review & submit"
      reviewButtonLabel="Review application"
      submitLabel="Submit application"
    />
  );
}
