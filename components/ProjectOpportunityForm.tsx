"use client";

import { useSearchParams } from "next/navigation";
import FormFlow from "@/components/FormFlow";
import { PROJECT_CATEGORY_META } from "@/lib/content";
import type { Field, Step, Values } from "@/lib/forms";

export default function ProjectOpportunityForm({
  steps,
  reviewFields,
}: {
  steps: Step[];
  reviewFields?: Field[];
}) {
  const params = useSearchParams();
  const categoryParam = params.get("category")?.trim() ?? "";

  const initialValues: Values = {};
  if (categoryParam.length > 0) {
    initialValues.project_category = categoryParam;
  }

  const matchedTitle = PROJECT_CATEGORY_META[categoryParam]?.title;

  return (
    <FormFlow
      formType="project-enquiry"
      submitPath="/api/v1/enquiries/project"
      uploadPurpose="project_attachment"
      steps={steps}
      reviewFields={reviewFields}
      layoutVariant="split-screen"
      sidebarEyebrow="REQUIREMENT SCOPING"
      sidebarTitle="Submit a Project Requirement"
      sidebarDescription="Describe your technical or operational scope for structured validation and delivery alignment."
      sidebarChecklist={[
        "Organization profile",
        "Scope & capabilities",
        "Expected timeline",
        "Target geography",
      ]}
      reviewTitle="Review requirements"
      reviewDescription="Verify your organization details, scope requirements, and delivery expectations before submitting."
      reviewButtonLabel="Review requirements"
      submitLabel="Submit Project Enquiry"
      initialValues={initialValues}
      noticeBanner={
        categoryParam
          ? `Pre-selected opportunity domain: ${matchedTitle ?? categoryParam}. You can review or change this category in Step 2.`
          : undefined
      }
    />
  );
}
