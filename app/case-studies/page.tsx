import type { Metadata } from "next";
import { CaseStudiesExplorer } from "@/components/dynamic/CaseStudiesExplorer";
import { DynamicSectionHeader } from "@/components/dynamic/SiteSectionPrimitives";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import { getCaseStudies } from "@/lib/site-sections";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Explore approved project delivery case studies spanning software engineering, cloud, healthcare operations, and financial workflows.",
  openGraph: {
    title: "Case Studies | Coral Swift",
    description:
      "Verified challenge, solution, and outcome summaries from Coral Swift coordinated delivery engagements.",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function CaseStudiesPage() {
  const res = await getCaseStudies({ page: 1, page_size: 12 }, { revalidate: false });

  return (
    <>
      <DynamicSectionHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: "Case Studies" },
        ]}
        eyebrow="DELIVERY STORIES"
        title="Case Studies"
        description="Published project engagements outlining real delivery challenges, implemented solutions, and verified project outcomes."
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="shell">
          <CaseStudiesExplorer
            initialItems={res.ok && Array.isArray(res.data) ? res.data : []}
            initialMeta={res.ok ? res.meta : null}
            initialError={!res.ok ? res.message : null}
          />
        </div>
      </section>
    </>
  );
}
