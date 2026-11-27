import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import ProjectOpportunityForm from "@/components/ProjectOpportunityForm";
import { getProjectCategories } from "@/lib/api";
import { COUNTRY_OPTIONS, PROJECT_CATEGORY_META } from "@/lib/content";
import type { SelectOption, Step } from "@/lib/forms";

export const metadata: Metadata = {
  title: "Project Opportunities",
  description:
    "Submit an IT or Non-IT business requirement to Coral Swift for structured scope validation and delivery alignment.",
  openGraph: {
    title: "Project Opportunities | Coral Swift",
    description:
      "Describe an IT or Non-IT business requirement for structured scope validation and delivery alignment.",
    type: "website",
  },
};

function buildSteps(categoryOptions: SelectOption[]): Step[] {
  return [
    {
      title: "Organization & contact",
      subtitle: "Company, authorized contact",
      description: "Company background and authorized operational representative.",
      fields: [
        {
          name: "company",
          label: "Company name",
          reviewLabel: "Company / Organization name",
          required: true,
          maxLength: 200,
          span: 1,
          section: "Organization",
          placeholder: "e.g., Meridian Systems Inc.",
        },
        {
          name: "contact",
          label: "Contact person",
          required: true,
          maxLength: 150,
          span: 1,
          placeholder: "Your name",
        },
        {
          name: "designation",
          label: "Designation",
          maxLength: 150,
          span: 1,
          placeholder: "e.g., VP Engineering",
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
      ],
    },
    {
      title: "Project requirements",
      subtitle: "Category, objectives, scope",
      description:
        "Help us understand the services, business requirements, and expected delivery scope.",
      fields: [
        {
          name: "project_category",
          label: "Project Category (Illustrative category)",
          type: "select",
          options: categoryOptions,
          required: true,
          span: 2,
        },
        {
          name: "requirements",
          label: "Requirement summary",
          type: "textarea",
          required: true,
          maxLength: 4000,
          span: 2,
          placeholder:
            "Outline the business objective, background context, and expected delivery outcomes",
          help: "High-level business objective. Do not include patient, banking, or personal financial data.",
        },
        {
          name: "scope",
          label: "Delivery scope & required capabilities",
          type: "textarea",
          required: true,
          maxLength: 4000,
          span: 2,
          placeholder:
            "Modules, integrations, workflows, or operational queues needed",
        },
      ],
    },
    {
      title: "Delivery expectations",
      subtitle: "Timeline, volume, geography",
      description:
        "Share your expected engagement model, delivery requirements, and supporting information.",
      fields: [
        {
          name: "expected_timeline",
          label: "Expected timeline",
          required: true,
          maxLength: 200,
          span: 1,
          placeholder: "e.g., Q2 kickoff, 12-week pilot",
        },
        {
          name: "estimated_volume",
          label: "Expected team size / estimated volume",
          maxLength: 200,
          span: 1,
          placeholder: "e.g., 5,000 documents/month or 6-engineer squad",
        },
        {
          name: "geography",
          label: "Target geography / delivery overlap",
          required: true,
          maxLength: 200,
          span: 2,
          placeholder: "e.g., US EST business-hour overlap, 4-hour daily window",
        },
        {
          name: "security_constraints",
          label: "Security or access constraints",
          type: "textarea",
          maxLength: 4000,
          span: 2,
          placeholder:
            "e.g., VDI environment, dedicated VPN, data-residency boundaries (no credentials)",
        },
        {
          name: "brief",
          label: "Project attachments / supporting documents",
          type: "file",
          multiple: true,
          maxFiles: 10,
          span: 2,
          help: "Optional. Attach up to 10 PDF, PNG, JPG, DOCX, or XLSX files (max 5 MB each). Do not upload sensitive personal records.",
        },
        {
          name: "consent",
          label:
            "I consent to Coral Swift using these business details to evaluate and respond to my project enquiry.",
          reviewLabel: "Privacy & processing consent",
          type: "checkbox",
          required: true,
          span: 2,
        },
      ],
    },
  ];
}

export default async function ProjectOpportunitiesPage() {
  const categoriesRes = await getProjectCategories();
  const liveCategories = categoriesRes.ok ? categoriesRes.data : [];

  const categoryOptions: SelectOption[] =
    liveCategories.length > 0
      ? liveCategories.map((item) => ({
          value: item.value,
          label: `${item.group === "it" ? "IT" : "Non-IT"} — ${
            PROJECT_CATEGORY_META[item.value]?.title ?? item.value
          }`,
        }))
      : Object.entries(PROJECT_CATEGORY_META).map(([value, meta]) => ({
          value,
          label: meta.title,
        }));

  const steps = buildSteps(categoryOptions);

  return (
    <>
      <Suspense fallback={<div className="min-h-screen bg-[#F3F4F8]" />}>
        <ProjectOpportunityForm steps={steps} />
      </Suspense>

      {/* Introductory Call Option */}
      <section className="bg-white py-12 border-t border-gray-100">
        <div className="shell max-w-5xl mx-auto">
          <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-heading text-base font-bold text-navy">
                  Prefer an exploratory discussion first?
                </h2>
                <p className="mt-1 max-w-2xl text-xs sm:text-sm leading-relaxed text-gray-600">
                  Share preferred dates and time zones via our consultation intake. Meeting requests create a record subject to reviewer calendar verification, not immediate automated booking.
                </p>
              </div>
              <Link
                href="/meetings"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-navy bg-navy px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs transition-colors hover:bg-navy/90"
              >
                <span>Request an introductory call</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
