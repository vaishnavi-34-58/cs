import type { Metadata } from "next";
import { CrossBorderDeliveryCorridor } from "@/components/partnerships/CrossBorderDeliveryCorridor";
import { QualificationPostureVerticalTabs } from "@/components/partnerships/QualificationPostureVerticalTabs";
import { WhyPartnerTwoColumnGrid } from "@/components/partnerships/WhyPartnerTwoColumnGrid";
import { MediaTile } from "@/components/media";
import { Cta, PageHero } from "@/components/ui";
import { PATHWAYS } from "@/lib/content";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Partnerships",
  description:
    "Explore Coral Swift's partner ecosystem, three engagement pathways, and partner qualification tracks.",
  openGraph: {
    title: "Partnerships | Coral Swift",
    description:
      "Structured engagement pathways connecting qualified delivery organizations with international project requirements.",
    type: "website",
  },
};

const PATHWAY_IMAGES: Record<string, { src: string; alt: string }> = {
  strategic_merger_integration: IMAGES.strategicHero,
  direct_project_engagement: IMAGES.partnershipDirect,
  vendor_subcontracting: IMAGES.partnershipVendor,
};

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        title="A structured partner ecosystem built for mutual credibility"
        image={{
          ...IMAGES.partnershipsHero,
          priority: true,
        }}
      >
        <div className="flex flex-wrap gap-3">
          <Cta href="/partnerships/apply" arrow>
            Start a partner application
          </Cta>
          <Cta href="/strategic-discussions" variant="line">
            Strategic &amp; M&amp;A discussion
          </Cta>
        </div>
      </PageHero>

      <section id="pathways" className="bg-white">
        <div className="shell pt-4 sm:pt-6 lg:pt-8 pb-10 sm:pb-12 lg:pb-14">
          <div>
            <h2 className="max-w-3xl text-balance text-section-title font-semibold text-navy">
              Three distinct partnership pathways
            </h2>
          </div>

          <div
            className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-1 touch-pan-x md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:pb-0"
            style={{ scrollbarWidth: "none" }}
          >
            {PATHWAYS.map((pathway) => (
              <div
                key={pathway.key}
                className="w-[82vw] max-w-[340px] shrink-0 snap-start md:w-auto md:shrink"
              >
                <MediaTile
                  href={pathway.href}
                  image={PATHWAY_IMAGES[pathway.key]}
                  title={pathway.title}
                  support={pathway.criteriaNote}
                  label={pathway.tag}
                  aspect="photo"
                  className="aspect-[0.85] rounded-xl md:aspect-auto md:min-h-[220px] md:h-[310px] md:rounded-none"
                  sizes="(max-width: 768px) 85vw, 33vw"
                  supportClassName="text-white/80"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <QualificationPostureVerticalTabs />

      <WhyPartnerTwoColumnGrid />

      <CrossBorderDeliveryCorridor />
    </>
  );
}
