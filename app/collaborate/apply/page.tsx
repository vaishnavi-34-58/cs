import type { Metadata } from "next";
import { Suspense } from "react";
import PartnerApplicationClient from "@/components/PartnerApplicationClient";
import { DEFAULT_OG_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Collaboration Application",
  description:
    "Apply to collaborate with Coral Swift Technologies. Submit your company profile, IT and Non-IT capabilities, preferred engagement model, and supporting documents.",
  openGraph: {
    title: "Collaboration Application | Coral Swift",
    description:
      "Multi-step collaboration application intake for established IT and business operations delivery organizations.",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function CollaborateApplyPage() {
  return (
    <Suspense fallback={<PartnerApplicationClient />}>
      <PartnerApplicationClient />
    </Suspense>
  );
}
