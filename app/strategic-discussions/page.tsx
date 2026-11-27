import type { Metadata } from "next";
import FormFlow from "@/components/FormFlow";
import { COUNTRY_OPTIONS } from "@/lib/content";
import type { Field, Step } from "@/lib/forms";

export const metadata: Metadata = {
  title: "Strategic Discussions",
  description:
    "Initiate confidential executive enquiries with Coral Swift covering strategic partnerships, business integration, or merger discussions.",
  openGraph: {
    title: "Strategic Discussions | Coral Swift",
    description:
      "Confidential intake for organizations evaluating deeper strategic partnerships, integration, or M&A discussions.",
    type: "website",
  },
};

const steps: Step[] = [
  {
    title: "Organization & leadership",
    subtitle: "Executive details, jurisdiction",
    description: "Corporate leadership details of the inquiring organization.",
    fields: [
      {
        name: "company",
        label: "Company name",
        required: true,
        maxLength: 200,
        span: 1,
        placeholder: "e.g., Meridian Systems Inc.",
      },
      {
        name: "contact",
        label: "Authorized contact person",
        required: true,
        maxLength: 150,
        span: 1,
        placeholder: "Executive name",
      },
      {
        name: "designation",
        label: "Executive role / title",
        required: true,
        maxLength: 150,
        span: 1,
        placeholder: "e.g., Managing Director, Chief Strategy Officer",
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
        name: "email",
        label: "Email",
        type: "email",
        required: true,
        maxLength: 254,
        span: 1,
        placeholder: "executive@company.com",
      },
      {
        name: "phone",
        label: "Phone number",
        type: "tel",
        required: true,
        maxLength: 30,
        span: 1,
        placeholder: "+91 98765 43210",
      },
    ],
  },
  {
    title: "Strategic context",
    subtitle: "Track, overview, objectives",
    description: "Share the high-level strategic context and purpose of your proposed discussion.",
    fields: [
      {
        name: "category",
        label: "Discussion category",
        type: "select",
        span: 2,
        options: [
          { value: "strategic_partnership", label: "Strategic partnership" },
          { value: "integration", label: "Business integration" },
          { value: "merger", label: "Merger discussion" },
        ],
        required: true,
      },
      {
        name: "overview",
        label: "Business overview",
        type: "textarea",
        required: true,
        maxLength: 4000,
        span: 2,
        placeholder: "Current operating scale, core delivery domains, and market footprint...",
        help: "Current operating scale, core domains, and market footprint.",
      },
      {
        name: "confidential_summary",
        label: "Confidential summary & strategic objectives",
        type: "textarea",
        required: true,
        maxLength: 4000,
        span: 2,
        placeholder: "High-level integration rationale or strategic partnership goals...",
        help: "Share high-level objectives only prior to mutual NDA execution.",
      },
    ],
  },
];

const reviewFields: Field[] = [
  {
    name: "brief",
    label: "Corporate profile or introductory brief",
    type: "file",
    multiple: true,
    maxFiles: 10,
    span: 2,
    help: "Optional. Attach up to 10 PDF, PNG, JPG, DOCX, or XLSX files (max 5 MB each).",
  },
  {
    name: "authorized_representative",
    label:
      "I confirm I am an authorized representative of this organization empowered to initiate this confidential enquiry.",
    type: "checkbox",
    required: true,
    span: 2,
  },
  {
    name: "consent",
    label:
      "I consent to Coral Swift handling these details confidentially to assess and respond to this strategic discussion enquiry.",
    type: "checkbox",
    required: true,
    span: 2,
  },
];

export default function StrategicDiscussionsPage() {
  return (
    <>
      <FormFlow
        formType="strategic-discussion"
        submitPath="/api/v1/enquiries/strategic"
        uploadPurpose="strategic_attachment"
        steps={steps}
        reviewFields={reviewFields}
        reviewFieldsHeader="Required Authorizations & Supporting Brief"
        layoutVariant="split-screen"
        variant="executive"
        sidebarEyebrow="RESTRICTED EXECUTIVE TRACK"
        sidebarTitle="Confidential Strategic Discussions"
        sidebarDescription="Segregated executive intake for organizations evaluating deeper structural integration, international scale, or M&A alignment."
        sidebarChecklist={[
          "Corporate profile",
          "Operating scale",
          "Strategic objectives",
          "Executive sign-off",
        ]}
        reviewTitle="Supporting Information & Review"
        reviewDescription="Corporate leadership details and strategic context summary prior to mutual NDA execution."
        headerEyebrow="Restricted Executive Track"
        reviewButtonLabel="Review & Authorize"
        submitLabel="Submit Strategic Discussion Request"
      />
    </>
  );
}
