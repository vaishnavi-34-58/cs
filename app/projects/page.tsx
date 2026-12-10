import type { Metadata } from "next";
import { AvailableProjectsExplorer } from "@/components/dynamic/AvailableProjectsExplorer";
import { DynamicSectionHeader } from "@/components/dynamic/SiteSectionPrimitives";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import { getAvailableProjects } from "@/lib/site-sections";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Available Projects",
  description:
    "Browse currently published client project requirements open for qualified IT and Non-IT delivery teams.",
  openGraph: {
    title: "Available Projects | Coral Swift",
    description:
      "Published client project requirements, scope highlights, and collaboration entry points.",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function AvailableProjectsPage() {
  const res = await getAvailableProjects({ page: 1, page_size: 12 }, { revalidate: 60 });

  return (
    <>
      <DynamicSectionHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Collaborate", href: "/collaborate" },
          { label: "Available Projects" },
        ]}
        eyebrow="DELIVERY OPPORTUNITIES"
        title="Available Projects"
        description="Published project requirements sourced by Coral Swift and aligned for qualified engineering and operations delivery teams."
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="shell">
          <AvailableProjectsExplorer
            initialItems={res.ok && Array.isArray(res.data) ? res.data : []}
            initialMeta={res.ok ? res.meta : null}
            initialError={!res.ok ? res.message : null}
          />
        </div>
      </section>
    </>
  );
}
