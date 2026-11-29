import type { Metadata } from "next";
import FormFlow from "@/components/FormFlow";
import { COUNTRY_OPTIONS } from "@/lib/content";
import type { Step } from "@/lib/forms";

export const metadata: Metadata = {
  title: "Request a Meeting",
  description:
    "Schedule an introductory capability conversation with Coral Swift by sharing preferred time windows.",
  openGraph: {
    title: "Request a Meeting | Coral Swift",
    description:
      "Submit preferred meeting windows for availability review by the Coral Swift team.",
    type: "website",
  },
};

const TIMEZONE_OPTIONS = [
  { value: "America/New_York", label: "US Eastern (America/New_York)" },
  { value: "America/Chicago", label: "US Central (America/Chicago)" },
  { value: "America/Denver", label: "US Mountain (America/Denver)" },
  { value: "America/Los_Angeles", label: "US Pacific (America/Los_Angeles)" },
  { value: "Asia/Kolkata", label: "India Standard Time (Asia/Kolkata)" },
  { value: "Europe/London", label: "United Kingdom (Europe/London)" },
  { value: "Asia/Singapore", label: "Singapore (Asia/Singapore)" },
  { value: "Asia/Dubai", label: "UAE (Asia/Dubai)" },
  { value: "UTC", label: "Coordinated Universal Time (UTC)" },
] as const;

const steps: Step[] = [
  {
    title: "Meeting Details",
    fields: [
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
      // Row 3: Preferred time zone (spans full width)
      {
        name: "timezone",
        label: "Preferred time zone",
        type: "select",
        options: TIMEZONE_OPTIONS,
        required: true,
        span: 2,
      },
      // Row 4: Meeting purpose & agenda
      {
        name: "purpose",
        label: "Meeting purpose & agenda",
        type: "textarea",
        required: true,
        maxLength: 4000,
        span: 2,
        placeholder: "Outline what you wish to discuss",
        help: "Outline what you wish to discuss (no confidential personal records).",
      },
      // Row 5: Meeting slots
      {
        name: "slot1",
        label: "Preferred slot 1",
        type: "slot",
        required: true,
        span: 2,
        help: "Specify date and start/end times (UTC).",
      },
      {
        name: "slot2",
        label: "Alternative slot 2",
        type: "slot",
        span: 2,
      },
      {
        name: "slot3",
        label: "Alternative slot 3",
        type: "slot",
        span: 2,
        collapsibleLabel: "Add a 3rd alternative window (optional)",
      },
      {
        name: "consent",
        label:
          "I consent to Coral Swift using these details to coordinate and respond to this meeting request.",
        type: "checkbox",
        required: true,
      },
    ],
  },
];

export default function MeetingsPage() {
  return (
    <FormFlow
      formType="meeting-request"
      submitPath="/api/v1/meetings"
      steps={steps}
      layoutVariant="centered-card"
      headerEyebrow="REQUEST A MEETING"
      headerTitle="Schedule a structured capability conversation"
      headerDescription="Select a proposed time window and topic for confidential coordination."
      initialValues={{ timezone: "America/New_York" }}
      submitLabel="Submit meeting request"
    />
  );
}
