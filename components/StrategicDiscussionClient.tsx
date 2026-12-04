"use client";

import FormFlow from "@/components/FormFlow";
import { COUNTRY_OPTIONS } from "@/lib/content";
import type { Field, Step } from "@/lib/forms";

const STRATEGIC_STEPS: Step[] = [
  {
    title: "Organization & Leadership",
    subtitle: "Executive details",
    description:
      "Provide executive and entity details for your authorized representative.",
    fields: [
      {
        name: "company",
        label: "Company Name",
        required: true,
        maxLength: 200,
        span: 1,
        placeholder: "Meridian Systems Inc.",
      },
      {
        name: "contact",
        label: "Authorized Executive Name",
        required: true,
        maxLength: 150,
        span: 1,
        placeholder: "Full name",
      },
      {
        name: "designation",
        label: "Executive Title / Designation",
        required: true,
        maxLength: 150,
        span: 1,
        placeholder: "Managing Director / Chief Strategy Officer",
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
        label: "Business Email",
        type: "email",
        required: true,
        maxLength: 254,
        span: 1,
        placeholder: "executive@company.com",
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
    title: "Strategic Context",
    subtitle: "Discussion scope & materials",
    description:
      "Outline your strategic integration, partnership, or M&A discussion scope.",
    fields: [
      {
        name: "category",
        label: "Discussion Category",
        type: "select",
        span: 2,
        required: true,
        options: [
          { value: "strategic_partnership", label: "Strategic partnership" },
          { value: "integration", label: "Business integration" },
          { value: "merger", label: "Merger discussion" },
        ],
      },
      {
        name: "overview",
        label: "Business Overview",
        type: "textarea",
        required: true,
        maxLength: 4000,
        span: 2,
        placeholder:
          "High-level overview of core business capabilities, operating footprint, and scale.",
      },
      {
        name: "confidential_summary",
        label: "Confidential Discussion Summary",
        type: "textarea",
        required: true,
        maxLength: 4000,
        span: 2,
        placeholder:
          "Key objectives for strategic partnership, integration, or merger discussion.",
        help: "Free-text strategic summaries are treated confidentially.",
      },
      {
        name: "brief",
        label: "Executive Brief / Corporate Deck (Optional)",
        type: "file",
        multiple: true,
        maxFiles: 3,
        span: 2,
        help: "PDF, PNG, JPG, DOCX, or XLSX (max 5 MB per file).",
      },
    ],
  },
];

const STRATEGIC_REVIEW_FIELDS: Field[] = [
  {
    name: "authorized_representative",
    label:
      "I confirm that I am an executive or authorized representative permitted to initiate this confidential strategic discussion.",
    type: "checkbox",
    required: true,
    span: 2,
  },
  {
    name: "consent",
    label:
      "I consent to Coral Swift reviewing this confidential enquiry under strict data minimization and privacy controls.",
    type: "checkbox",
    required: true,
    span: 2,
  },
];

export default function StrategicDiscussionClient() {
  return (
    <FormFlow
      formType="strategic-discussion"
      submitPath="/api/v1/enquiries/strategic"
      uploadPurpose="strategic_attachment"
      steps={STRATEGIC_STEPS}
      reviewFields={STRATEGIC_REVIEW_FIELDS}
      reviewFieldsHeader="Executive Authorization & Consent"
      reviewTitle="Review & Submit"
      reviewDescription="Review your confidential strategic discussion details before submission."
      reviewButtonLabel="Review & Submit"
      submitLabel="Submit Strategic Enquiry"
      layoutVariant="centered-card"
      maxWidthClass="max-w-[780px]"
      headerEyebrow="EXECUTIVE TRACK"
      headerTitle="Strategic Discussions"
      headerDescription="A dedicated, segregated intake flow for confidential strategic partnerships, organizational integration, and merger discussions."
      noticeBanner="For general project scoping, use Contact Us. For structured operational collaboration onboarding, use the Collaboration Application form."
    />
  );
}
