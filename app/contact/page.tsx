import type { Metadata } from "next";
import { Suspense } from "react";
import ContactFormClient from "@/components/ContactFormClient";
import FormFlow from "@/components/FormFlow";
import ContactBottomSlot from "@/components/ContactBottomSlot";
import { getSiteContact } from "@/lib/api";
import { SERVICES } from "@/lib/services-data";
import type { Step } from "@/lib/forms";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Send a corporate enquiry to Coral Swift, discuss collaboration or project needs, or check submitted reference status.",
  openGraph: {
    title: "Contact Us | Coral Swift",
    description:
      "Connect with Coral Swift for general enquiries, IT and Non-IT collaboration questions, or reference status lookup.",
    type: "website",
  },
};

export const revalidate = 60;

const SOLUTION_OPTIONS = [
  ...SERVICES.map((svc) => ({ value: svc.title, label: svc.title })),
  { value: "General / Multiple Solutions", label: "General / Multiple Solutions" },
] as const;

const steps: Step[] = [
  {
    title: "Enquiry Details",
    fields: [
      {
        name: "firstName",
        label: "First Name",
        required: true,
        maxLength: 75,
        span: 2,
        placeholder: "First Name",
      },
      {
        name: "lastName",
        label: "Last Name",
        required: true,
        maxLength: 75,
        span: 2,
        placeholder: "Last Name",
      },
      {
        name: "email",
        label: "Email Address",
        type: "email",
        required: true,
        maxLength: 254,
        span: 2,
        placeholder: "Email Address",
      },
      {
        name: "company",
        label: "Company Name",
        reviewLabel: "Company name",
        maxLength: 200,
        span: 2,
        placeholder: "Company Name",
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
          { value: "other", label: "Collaboration & delivery discussion" },
        ],
        required: true,
      },
      {
        name: "solutionInterest",
        label: "Which solution is this regarding?",
        type: "select",
        span: 2,
        options: SOLUTION_OPTIONS,
      },
      {
        name: "message",
        label: "Project or enquiry description",
        type: "textarea",
        minLength: 5,
        maxLength: 5000,
        required: true,
        span: 2,
        placeholder: "Please provide a description of your request",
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

export default async function ContactPage() {
  const siteContactRes = await getSiteContact();
  const hasVerifiedContactDetails =
    siteContactRes.ok &&
    Boolean(siteContactRes.data) &&
    Object.values(siteContactRes.data).some(
      (value) => typeof value === "string" && value.trim().length > 0
    );

  const bottomSlot = hasVerifiedContactDetails ? (
    <ContactBottomSlot siteContact={siteContactRes} />
  ) : undefined;

  return (
    <Suspense
      fallback={
        <FormFlow
          formType="contact"
          submitPath="/api/v1/enquiries/contact"
          steps={steps}
          layoutVariant="centered-card"
          headerTitle="How can we help?"
          headerDescription="Share your details and project requirements with us. Our team will review your enquiry and get in touch with you."
          initialValues={{ enquiryType: "general_information" }}
          submitLabel="Submit"
          bottomSlot={bottomSlot}
        />
      }
    >
      <ContactFormClient steps={steps} bottomSlot={bottomSlot} />
    </Suspense>
  );
}
