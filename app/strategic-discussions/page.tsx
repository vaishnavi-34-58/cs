import type { Metadata } from "next";
import FormFlow from "@/components/FormFlow";
import { COUNTRY_OPTIONS } from "@/lib/content";
import type { Field, Step } from "@/lib/forms";

export const metadata: Metadata = {
  title: "Strategic Discussions",
  description:
    "Start confidential executive discussions with Coral Swift covering strategic partnerships, business collaboration, or mergers.",
  openGraph: {
    title: "Strategic Discussions | Coral Swift",
    description:
      "Confidential discussions for leadership teams exploring strategic collaboration, mergers, or joint ventures.",
    type: "website",
  },
};

const steps: Step[] = [
  {
    title: "Organization & leadership",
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
        placeholder: "e.g., Managing Director",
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
        placeholder: "name@example.com",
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
        placeholder: "Current operating scale, core domains, and market footprint",
      },
      {
        name: "confidential_summary",
        label: "Strategic objectives",
        type: "textarea",
        required: true,
        maxLength: 4000,
        span: 2,
        placeholder: "High-level partnership or integration objectives (pre-NDA summary)",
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
    help: "Optional. Attach PDF, PNG, JPG, DOCX, or XLSX files (max 5 MB each).",
  },
  {
    name: "authorized_representative",
    label:
      "I confirm I am an authorized representative with authority to start this confidential discussion.",
    type: "checkbox",
    required: true,
    span: 2,
  },
  {
    name: "consent",
    label:
      "I consent to Coral Swift handling these details confidentially to assess and respond to this strategic enquiry.",
    type: "checkbox",
    required: true,
    span: 2,
  },
];

export default function StrategicDiscussionsPage() {
  return (
    <FormFlow
      formType="strategic-discussion"
      submitPath="/api/v1/enquiries/strategic"
      uploadPurpose="strategic_attachment"
      steps={steps}
      reviewFields={reviewFields}
      reviewFieldsHeader="Authorizations & Supporting Documents"
      layoutVariant="split-screen"
      sidebarTitle="Strategic Discussions"
      sidebarDescription="Start a confidential leadership discussion regarding strategic collaboration, business integration, or mergers."
      reviewTitle="Review & submit"
      reviewButtonLabel="Review & continue"
      submitLabel="Submit request"
    />
  );
}
