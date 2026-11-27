import type { Metadata } from "next";
import PrivacyVerifyForm from "@/components/PrivacyVerifyForm";
import { Note, PageHero, Section } from "@/components/ui";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Verify privacy request",
  description:
    "Confirm ownership of a submitted data access, correction, or deletion request using your single-use verification token.",
};

export default function PrivacyVerifyPage({
  searchParams,
}: {
  searchParams?: { token?: string };
}) {
  const initialToken =
    typeof searchParams?.token === "string" ? searchParams.token : "";

  return (
    <>
      <PageHero
        tone="soft"
        title="Verify privacy request"
        lead="Complete email verification for an access, correction, or deletion request previously submitted through Coral Swift's Privacy Policy page."
        imageHeight="compact"
        image={{
          ...IMAGES.governance,
          caption:
            "Tokens are single-use and validated directly by the privacy verification service.",
        }}
      />

      <Section>
        <div className="mx-auto max-w-2xl space-y-6">
          <PrivacyVerifyForm initialToken={initialToken} />
          <Note title="Verification Control">
            Tokens are single-use and validated directly by Coral Swift&apos;s
            backend privacy verification service. Expired or previously redeemed
            tokens cannot be reused.
          </Note>
        </div>
      </Section>
    </>
  );
}

