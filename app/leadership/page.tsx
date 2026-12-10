import type { Metadata } from "next";
import {
  CompanyInfoPanel,
  LeadershipExplorer,
} from "@/components/dynamic/LeadershipAndCompanySection";
import { DynamicSectionHeader } from "@/components/dynamic/SiteSectionPrimitives";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import { getCompanyInfo, getLeadershipMembers } from "@/lib/site-sections";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Leadership & Company Information",
  description:
    "Published executive leadership profiles and corporate company profile details for Coral Swift.",
  openGraph: {
    title: "Leadership & Company Information | Coral Swift",
    description:
      "Meet the leadership team and review verified company overview information for Coral Swift.",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function LeadershipPage() {
  const [leadershipRes, companyInfoRes] = await Promise.all([
    getLeadershipMembers({ page: 1, page_size: 12 }, { revalidate: 60 }),
    getCompanyInfo({ revalidate: 60 }),
  ]);

  const companyInfo = companyInfoRes.ok ? companyInfoRes.data : null;

  return (
    <>
      <DynamicSectionHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Leadership & Company" },
        ]}
        eyebrow="ORGANIZATION"
        title="Leadership & Company Information"
        description="Executive profiles, organizational overview, and verified company background published directly from Coral Swift's content platform."
      />

      <CompanyInfoPanel companyInfo={companyInfo} />

      <section className="border-t border-navy/10 bg-[#FAFBFD] py-12 sm:py-16">
        <div className="shell">
          <div className="mb-8 max-w-2xl">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              Leadership Team
            </h2>
          </div>
          <LeadershipExplorer
            initialItems={
              leadershipRes.ok && Array.isArray(leadershipRes.data)
                ? leadershipRes.data
                : []
            }
            initialMeta={leadershipRes.ok ? leadershipRes.meta : null}
            initialError={!leadershipRes.ok ? leadershipRes.message : null}
          />
        </div>
      </section>
    </>
  );
}
