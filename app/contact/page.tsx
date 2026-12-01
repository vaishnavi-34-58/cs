import type { Metadata } from "next";
import FormFlow from "@/components/FormFlow";
import ContactBottomSlot from "@/components/ContactBottomSlot";
import { getSiteContact } from "@/lib/api";
import { COUNTRY_OPTIONS } from "@/lib/content";
import type { FormCategory, Step } from "@/lib/forms";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send a general corporate enquiry to Coral Swift, check submitted reference status, or route to project scoping, partner applications, or meeting requests.",
  openGraph: {
    title: "Contact | Coral Swift",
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
    subtitle: "Use this contact form",
    value: "general_information",
  },
  {
    id: "project",
    label: "Project",
    subtitle: "Scope a requirement",
    href: "/project-opportunities",
  },
  {
    id: "partnership",
    label: "Partnership",
    subtitle: "Apply to join",
    href: "/partnerships/apply",
  },
  {
    id: "strategic",
    label: "Strategic Discussion",
    subtitle: "Confidential talks",
    href: "/strategic-discussions",
  },
  {
    id: "meeting",
    label: "Meeting",
    subtitle: "Request a call",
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
      // Row 1: Full name, Email, Phone
      {
        name: "contact",
        label: "Full name",
        reviewLabel: "Contact person",
        required: true,
        maxLength: 150,
        span: 1,
        placeholder: "Your name",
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
      // Row 2: Company, Designation, Country
      {
        name: "company",
        label: "Company",
        reviewLabel: "Company name",
        maxLength: 200,
        span: 1,
        placeholder: "Company name",
      },
      {
        name: "designation",
        label: "Designation",
        maxLength: 150,
        span: 1,
        placeholder: "Head of Operations",
      },
      {
        name: "country",
        label: "Country",
        type: "select",
        options: COUNTRY_OPTIONS,
        required: true,
        span: 1,
      },
      // Row 3: Message (full width)
      {
        name: "message",
        label: "Message",
        type: "textarea",
        minLength: 5,
        maxLength: 5000,
        required: true,
        span: 2,
        placeholder: "Tell us about your requirement",
        help: "Business enquiries only (5–5,000 characters). Do not include patient, banking, or personal financial information.",
      },
      {
        name: "consent",
        label: "I consent to Coral Swift contacting me regarding this enquiry.",
        type: "checkbox",
        required: true,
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
      headerEyebrow="GET IN TOUCH"
      headerTitle="One conversation from demand to delivery"
      headerDescription="Pick the route that matches your goal."
      categories={CATEGORIES}
      initialValues={{ enquiryType: "general_information" }}
      submitLabel="Send enquiry"
      bottomSlot={<ContactBottomSlot siteContact={siteContactRes} />}
    />
  );
}
