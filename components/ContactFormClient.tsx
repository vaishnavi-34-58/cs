"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import FormFlow from "@/components/FormFlow";
import { resolveContactInitialValues, type Step } from "@/lib/forms";

export default function ContactFormClient({
  steps,
  bottomSlot,
}: {
  steps: Step[];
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
      steps={steps}
      layoutVariant="centered-card"
      headerTitle="How can we help?"
      headerDescription="Share your details and project requirements with us. Our team will review your enquiry and get in touch with you."
      initialValues={initialValues}
      submitLabel="Submit"
      bottomSlot={bottomSlot}
    />
  );
}
