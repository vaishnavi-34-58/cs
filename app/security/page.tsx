import type { Metadata } from "next";
import { SecurityHandlingExplorer } from "@/components/dynamic/SecurityHandlingExplorer";
import { DynamicSectionHeader } from "@/components/dynamic/SiteSectionPrimitives";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import { getSecurityItems } from "@/lib/site-sections";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Security & Data Handling",
  description:
    "Review Coral Swift's published operational security practices, technical controls, and data-handling governance.",
  openGraph: {
    title: "Security & Data Handling | Coral Swift",
    description:
      "Published operational controls and data-handling policies for Coral Swift engagements.",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function SecurityPage() {
  const res = await getSecurityItems({ page: 1, page_size: 12 }, { revalidate: 60 });

  return (
    <>
      <DynamicSectionHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Security & Data Handling" },
        ]}
        eyebrow="GOVERNANCE & CONTROLS"
        title="Security & Data Handling"
        description="Published operational security measures, system controls, and data-handling practices governing Coral Swift engagements."
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="shell">
          <SecurityHandlingExplorer
            initialItems={res.ok && Array.isArray(res.data) ? res.data : []}
            initialMeta={res.ok ? res.meta : null}
            initialError={!res.ok ? res.message : null}
          />
        </div>
      </section>
    </>
  );
}
