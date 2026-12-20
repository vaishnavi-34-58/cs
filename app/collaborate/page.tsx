import type { Metadata } from "next";
import { PartnershipsReinhartHero } from "@/components/partnerships/PartnershipsReinhartHero";
import { CrossBorderDeliveryCorridor } from "@/components/partnerships/CrossBorderDeliveryCorridor";
import { OurCollaboratorsSection } from "@/components/partnerships/OurCollaboratorsSection";
import { QualificationPostureVerticalTabs } from "@/components/partnerships/QualificationPostureVerticalTabs";
import { WhyPartnerTwoColumnGrid } from "@/components/partnerships/WhyPartnerTwoColumnGrid";
import { AvailableProjectsPreviewStrip } from "@/components/dynamic/DynamicSectionPreviews";
import { MediaTile } from "@/components/media";
import { PATHWAYS } from "@/lib/content";
import { IMAGES } from "@/lib/images";
import { getAvailableProjects } from "@/lib/site-sections";
import { DEFAULT_OG_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Collaboration",
  description:
    "Explore Coral Swift's collaboration models, project allocation standards, and global delivery coordination.",
  openGraph: {
    title: "Collaboration | Coral Swift",
    description:
      "Structured collaboration tracks connecting international client initiatives with capable delivery teams.",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Collaboration | Coral Swift",
    description:
      "Structured collaboration tracks connecting international client initiatives with capable delivery teams.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const PATHWAY_IMAGES: Record<string, { src: string; alt: string }> = {
  direct_project_engagement: IMAGES.partnershipDirect,
  vendor_subcontracting: IMAGES.partnershipVendor,
};

export const revalidate = 60;

export default async function CollaboratePage() {
  const projectsRes = await getAvailableProjects(
    { page: 1, page_size: 3 },
    { revalidate: 60 }
  );
  const availableProjects =
    projectsRes.ok && Array.isArray(projectsRes.data) ? projectsRes.data : [];
  return (
    <>
      <PartnershipsReinhartHero />

      <section id="pathways" className="scroll-mt-24 bg-white">
        <div className="shell pt-4 sm:pt-6 lg:pt-8 pb-10 sm:pb-12 lg:pb-14">
          <div>
            <h2 className="max-w-3xl text-balance text-section-title font-semibold text-navy">
              Two structured collaboration models
            </h2>
          </div>

          <div
            className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-1 touch-pan-x md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0"
            style={{ scrollbarWidth: "none" }}
          >
            {PATHWAYS.map((pathway) => (
              <div
                key={pathway.key}
                className="w-[82vw] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none md:shrink"
              >
                <MediaTile
                  href={pathway.href}
                  image={PATHWAY_IMAGES[pathway.key]}
                  title={pathway.title}
                  support={pathway.criteriaNote}
                  aspect="photo"
                  className="aspect-[0.85] rounded-xl md:aspect-auto md:min-h-[240px] md:h-[320px] md:rounded-none"
                  sizes="(max-width: 768px) 85vw, 50vw"
                  supportClassName="text-white/80"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <QualificationPostureVerticalTabs />

      <OurCollaboratorsSection />

      <WhyPartnerTwoColumnGrid />

      <AvailableProjectsPreviewStrip projects={availableProjects} />

      <CrossBorderDeliveryCorridor />
    </>
  );
}
