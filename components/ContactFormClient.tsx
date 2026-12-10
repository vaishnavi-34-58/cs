"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import FormFlow from "@/components/FormFlow";
import { SERVICES } from "@/lib/services-data";
import { resolveContactInitialValues, type Step } from "@/lib/forms";

const SOLUTION_OPTIONS = [
  ...SERVICES.map((svc) => ({ value: svc.title, label: svc.title })),
  { value: "General / Multiple Solutions", label: "General / Multiple Solutions" },
] as const;

const CONTACT_STEPS: Step[] = [
  {
    title: "Enquiry Details",
    fields: [
      {
        name: "firstName",
        label: "First Name",
        required: true,
        maxLength: 75,
        span: 1,
        placeholder: "e.g., Alex",
      },
      {
        name: "lastName",
        label: "Last Name",
        required: true,
        maxLength: 75,
        span: 1,
        placeholder: "e.g., Morgan",
      },
      {
        name: "email",
        label: "Email Address",
        type: "email",
        required: true,
        maxLength: 254,
        span: 2,
        placeholder: "name@company.com",
      },
      {
        name: "company",
        label: "Company Name",
        reviewLabel: "Company name",
        maxLength: 200,
        span: 2,
        placeholder: "Your company or organization (optional)",
      },
      {
        name: "phone",
        label: "Phone Number",
        reviewLabel: "Phone number",
        type: "tel",
        required: true,
        maxLength: 30,
        span: 2,
        placeholder: "(555) 234-5678",
      },
      {
        name: "enquiryType",
        label: "Relevant enquiry",
        type: "select",
        span: 2,
        options: [
          { value: "general_information", label: "General enquiry" },
          { value: "services", label: "IT & business operations solution" },
        ],
        required: true,
      },
      {
        name: "solutionInterest",
        label: "Which solution is this regarding?",
        type: "select",
        span: 2,
        options: SOLUTION_OPTIONS,
        visibleWhen: (vals) => vals.enquiryType === "services",
      },
      {
        name: "message",
        label: "Project or enquiry description",
        type: "textarea",
        minLength: 5,
        maxLength: 5000,
        required: true,
        span: 2,
        placeholder: "Please share your enquiry or project requirements",
      },
      {
        name: "consent",
        label: "I consent to Coral Swift contacting me regarding this enquiry.",
        type: "checkbox",
        required: true,
        span: 2,
      },
    ],
  },
];

export default function ContactFormClient({
  bottomSlot,
}: {
  bottomSlot?: React.ReactNode;
}) {
  const searchParams = useSearchParams();
  const queryString = searchParams?.toString() ?? "";

  const initialValues = useMemo(
    () => resolveContactInitialValues(searchParams),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [queryString]
  );

  return (
    <FormFlow
      key={queryString || "default"}
      formType="contact"
      submitPath="/api/v1/enquiries/contact"
      steps={CONTACT_STEPS}
      layoutVariant="centered-card"
      headerTitle="How can we help?"
      headerDescription="Share your details and project requirements with us. Our team will review your enquiry and get in touch with you."
      initialValues={initialValues}
      submitLabel="Submit"
      bottomSlot={bottomSlot}
    />
  );
}
