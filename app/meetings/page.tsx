import type { Metadata } from "next";
import Link from "next/link";
import FormFlow from "@/components/FormFlow";
import TimezoneHelper from "@/components/TimezoneHelper";
import { Note, PageHero } from "@/components/ui";
import { IMAGES } from "@/lib/images";
import { COUNTRY_OPTIONS } from "@/lib/content";
import type { Step } from "@/lib/forms";

export const metadata: Metadata = {
  title: "Meeting Request",
  description:
    "Request an introductory discussion with Coral Swift by sharing preferred time slots and time zone.",
  openGraph: {
    title: "Meeting Request | Coral Swift",
    description:
      "Submit preferred introductory meeting windows for availability review by the Coral Swift team.",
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
    title: "Meeting Preferences",
    fields: [
      {
        name: "contact",
        label: "Contact person",
        required: true,
        maxLength: 150,
        span: 1,
        section: "1. Contact & Organization",
        sectionDescription:
          "Authorized contact details for scheduling confirmation.",
      },
      {
        name: "designation",
        label: "Designation",
        maxLength: 150,
        span: 1,
        placeholder: "e.g., Head of Operations",
      },
      {
        name: "company",
        label: "Company name",
        maxLength: 200,
        span: 1,
        placeholder: "e.g., Meridian Systems",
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
        label: "Business email",
        type: "email",
        required: true,
        maxLength: 254,
        span: 1,
        placeholder: "name@company.com",
      },
      {
        name: "phone",
        label: "Phone number",
        type: "tel",
        required: true,
        maxLength: 30,
        span: 1,
        placeholder: "+1 555 234 5678",
      },
      {
        name: "timezone",
        label: "Preferred time zone",
        type: "select",
        options: TIMEZONE_OPTIONS,
        required: true,
        span: 2,
        section: "2. Time Zone & Discussion Agenda",
      },
      {
        name: "purpose",
        label: "Meeting purpose & agenda",
        type: "textarea",
        required: true,
        maxLength: 4000,
        help: "Outline what you wish to discuss (no confidential personal records).",
      },
      {
        name: "slot1",
        label: "Preferred slot 1",
        type: "slot",
        required: true,
        section: "3. Preferred Windows & Consent",
        sectionDescription:
          "Propose 1 to 3 time windows in UTC. Submitted times indicate preference only and remain subject to staff calendar confirmation.",
        help: "Specify date and start/end times (UTC).",
      },
      {
        name: "slot2",
        label: "Alternative slot 2",
        type: "slot",
      },
      {
        name: "slot3",
        label: "Alternative slot 3",
        type: "slot",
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
    <>
      <PageHero
        tone="navy"
        eyebrow="Coral Swift · Executive Scheduling"
        title="Request an Introductory Meeting"
        lead="Propose up to three preferred meeting windows below. Submitted times are availability preferences—meetings are confirmed by staff only after reviewing calendar availability."
        image={{
          ...IMAGES.meetingsHero,
          caption:
            "Submitted windows are preferences only; staff confirm after calendar availability review.",
          priority: true,
        }}
        metaBar={[
          { label: "Intake Format", value: "Direct Executive Review" },
          { label: "Timezone Support", value: "UTC & Local Sync" },
          { label: "Confirmation SLA", value: "Documented Status Tracking" },
        ]}
      />

      <section className="bg-[#FAFBFD] py-10 sm:py-12 lg:py-14">
        <div className="shell grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <FormFlow
              formType="meeting-request"
              submitPath="/api/v1/meetings"
              steps={steps}
              headerEyebrow="Scheduling Intake"
              headerTitle="Propose Introductory Meeting Windows"
              headerDescription="Select your regional time zone, agenda, and up to three UTC time windows with instant local conversion checks."
              submitLabel="Submit meeting request"
            />
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-line bg-white p-6 shadow-card sm:p-7">
              <TimezoneHelper />
            </div>

            <div className="rounded-xl border border-line bg-white p-6 shadow-card sm:p-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-magenta">
                Protocol &amp; Governance
              </span>
              <h2 className="mt-2 font-heading text-xl font-semibold text-navy">
                How Meeting Confirmation Works
              </h2>
              <ul className="mt-4 divide-y divide-line border-y border-line text-[14.5px] leading-relaxed text-navy2">
                <li className="py-3">
                  <span className="font-semibold text-navy">Request Registered:</span> Submitting this form creates an official intake reference—never an unverified auto-calendar invite.
                </li>
                <li className="py-3">
                  <span className="font-semibold text-navy">Availability Audit:</span> Authorized Coral Swift staff review leadership calendar coverage and technical domain readiness.
                </li>
                <li className="py-3">
                  <span className="font-semibold text-navy">Formal Invitation:</span> An invitation with secure video conferencing coordinates is delivered directly to your business email.
                </li>
              </ul>
            </div>

            <Note title="Status Tracking">
              Submitted meeting requests return a reference number and lookup
              token when live, allowing you to monitor confirmation status on{" "}
              <Link href="/contact#status" className="font-semibold text-magenta underline">
                Enquiry Status Lookup
              </Link>
              .
            </Note>
          </aside>
        </div>
      </section>
    </>
  );
}
