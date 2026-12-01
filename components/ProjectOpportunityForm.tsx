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
      sidebarTitle="Discuss a Project Requirement"
      sidebarDescription="Share your business requirement and delivery expectations so we can align qualified expertise."
      reviewTitle="Review & submit"
      reviewButtonLabel="Review requirements"
      submitLabel="Submit requirement"
      initialValues={initialValues}
      noticeBanner={
        categoryParam
          ? `Pre-selected category: ${matchedTitle ?? categoryParam}. You can adjust this in Step 2.`
          : undefined
      }
    />
  );
}
