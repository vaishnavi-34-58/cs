import type { Metadata } from "next";
import { CertificationsExplorer } from "@/components/dynamic/CertificationsExplorer";
import { DynamicSectionHeader } from "@/components/dynamic/SiteSectionPrimitives";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import { getCertifications } from "@/lib/site-sections";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Certifications & Compliance",
  description:
    "View confirmed corporate certifications, issuing authorities, verification links, and scope published by Coral Swift.",
  openGraph: {
    title: "Certifications & Compliance | Coral Swift",
    description:
      "Published compliance credentials and verification references for Coral Swift.",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function CertificationsPage() {
  const res = await getCertifications({ page: 1, page_size: 12 }, { revalidate: 60 });

  return (
    <>
      <DynamicSectionHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Certifications & Compliance" },
        ]}
        eyebrow="ASSURANCE & GOVERNANCE"
        title="Certifications & Compliance"
        description="Verified credentials and regulatory compliance records published once formally issued and confirmed."
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="shell">
          <CertificationsExplorer
            initialItems={res.ok && Array.isArray(res.data) ? res.data : []}
            initialMeta={res.ok ? res.meta : null}
            initialError={!res.ok ? res.message : null}
          />
        </div>
      </section>
    </>
  );
}
