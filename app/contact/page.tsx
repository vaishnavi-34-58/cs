import type { Metadata } from "next";
import FormFlow from "@/components/FormFlow";
import ContactBottomSlot from "@/components/ContactBottomSlot";
import { getSiteContact } from "@/lib/api";
import { COUNTRY_OPTIONS } from "@/lib/content";
import type { FormCategory, Step } from "@/lib/forms";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Send a general corporate enquiry to Coral Swift, check submitted reference status, or route to project scoping, partner applications, or meeting requests.",
  openGraph: {
    title: "Contact Us | Coral Swift",
    description:
      "Connect with Coral Swift for general enquiries, status lookup, IT and Non-IT project scoping, or partnership discussions.",
    type: "website",
  },
};

export const revalidate = 60;

const CATEGORIES: FormCategory[] = [
  {
    id: "general",
    label: "General Enquiry",
    subtitle: "Ask a question",
    value: "general_information",
  },
  {
    id: "project",
    label: "Project",
    subtitle: "Scope work",
    href: "/project-opportunities",
  },
  {
    id: "partnership",
    label: "Partnership",
    subtitle: "Apply to partner",
    href: "/partnerships/apply",
  },
  {
    id: "strategic",
    label: "Strategic Discussion",
    subtitle: "Executive talks",
    href: "/strategic-discussions",
  },
  {
    id: "meeting",
    label: "Meeting",
    subtitle: "Schedule a call",
    href: "/meetings",
  },
];

const steps: Step[] = [
  {
    title: "Enquiry Details",
    fields: [
      {
        name: "enquiryType",
        label: "Enquiry type",
        type: "select",
        span: 1,
        options: [
          { value: "general_information", label: "General information" },
          { value: "other", label: "Other corporate enquiry" },
        ],
        required: true,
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
        name: "contact",
        label: "Full name",
        reviewLabel: "Contact person",
        required: true,
        maxLength: 150,
        span: 1,
        placeholder: "Your full name",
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
        placeholder: "+1 555 234 5678",
      },
      {
        name: "company",
        label: "Company",
        reviewLabel: "Company name",
        maxLength: 200,
        span: 1,
        placeholder: "Company or organization",
      },
      {
        name: "message",
        label: "How can we help you?",
        type: "textarea",
        minLength: 5,
        maxLength: 5000,
        required: true,
        span: 2,
        placeholder: "Share your requirement or question (minimum 5 characters)",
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

  return (
    <FormFlow
      formType="contact"
      submitPath="/api/v1/enquiries/contact"
      steps={steps}
      layoutVariant="centered-card"
      headerTitle="Contact Us"
      headerDescription="Tell us what you are looking for and our team will connect you with the right people."
      categories={CATEGORIES}
      initialValues={{ enquiryType: "general_information" }}
      submitLabel="Submit enquiry"
      bottomSlot={<ContactBottomSlot siteContact={siteContactRes} />}
    />
  );
}
