import type { Metadata } from "next";
import { Suspense } from "react";
import ProjectOpportunityForm from "@/components/ProjectOpportunityForm";
import { getProjectCategories } from "@/lib/api";
import { COUNTRY_OPTIONS, PROJECT_CATEGORY_META } from "@/lib/content";
import type { SelectOption, Step } from "@/lib/forms";

export const metadata: Metadata = {
  title: "Project Opportunities",
  description:
    "Submit your software or business operations requirement to Coral Swift to scope your project and match with qualified delivery teams.",
  openGraph: {
    title: "Project Opportunities | Coral Swift",
    description:
      "Submit your software or business operations requirement to scope your project and connect with qualified delivery teams.",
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
    <Suspense fallback={<div className="min-h-screen bg-[#F3F4F8]" />}>
      <ProjectOpportunityForm steps={steps} />
    </Suspense>
  );
}
