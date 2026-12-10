import type { Metadata } from "next";
import Image from "next/image";
import { AboutWalkerHero } from "@/components/about/AboutWalkerHero";
import { AboutPrinciplesCards } from "@/components/about/AboutPrinciplesCards";
import { FlipDimensionCards } from "@/components/about/FlipDimensionCards";
import { CrossBorderDeliveryCorridor } from "@/components/partnerships/CrossBorderDeliveryCorridor";
import { CompanyStatisticsSection } from "@/components/dynamic/CompanyStatisticsSection";
import { CompanyInfoPanel } from "@/components/dynamic/LeadershipAndCompanySection";
import {
  CertificationsPreviewStrip,
  LeadershipPreviewStrip,
} from "@/components/dynamic/DynamicSectionPreviews";
import {
  getPublishedCmsItem,
  parseCmsBodyToSections,
  readCmsString,
  resolveSafeUrl,
} from "@/lib/cms";
import {
  getCertifications,
  getCompanyInfo,
  getCompanyStatistics,
  getLeadershipMembers,
  hasNonEmptyStatisticValue,
} from "@/lib/site-sections";
import { DEFAULT_OG_IMAGE } from "@/lib/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Coral Swift's vision, mission, operating model, and cross-border IT and Non-IT project delivery platform.",
  openGraph: {
    title: "About Coral Swift | Cross-Border Delivery Platform",
    description:
      "A platform built on dependable delivery: connecting international clients with capable delivery teams.",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function AboutPage() {
  const [cmsAbout, companyInfoRes, statsRes, leadershipRes, certsRes] =
    await Promise.all([
      getPublishedCmsItem("about", "page"),
      getCompanyInfo({ revalidate: 60 }),
      getCompanyStatistics({ page: 1, page_size: 12 }, { revalidate: 60 }),
      getLeadershipMembers({ page: 1, page_size: 3 }, { revalidate: 60 }),
      getCertifications({ page: 1, page_size: 3 }, { revalidate: 60 }),
    ]);
  const cmsData = cmsAbout?.data ?? undefined;
  const companyInfo = companyInfoRes.ok ? companyInfoRes.data : null;
  const stats =
    statsRes.ok && Array.isArray(statsRes.data)
      ? statsRes.data.filter(hasNonEmptyStatisticValue)
      : [];
  const leaders =
    leadershipRes.ok && Array.isArray(leadershipRes.data)
      ? leadershipRes.data
      : [];
  const certifications =
    certsRes.ok && Array.isArray(certsRes.data) ? certsRes.data : [];
  const visionCopy =
    readCmsString(cmsData, "vision") ??
    "A trusted international network for qualified delivery.";
  const missionCopy =
    readCmsString(cmsData, "mission") ??
    "Careful execution, from initial review to delivery.";
  const valuesCopy =
    readCmsString(cmsData, "core_values", "values") ??
    "Shared trust and accountability across borders.";
  const cmsSections =
    cmsAbout && cmsAbout.body.trim()
      ? parseCmsBodyToSections(cmsAbout.body)
      : [];

  return (
    <>
      {/* 1. Walker & Dunlop-Inspired Editorial Full-Bleed Hero */}
      <AboutWalkerHero
        cmsTitle={cmsAbout?.title?.trim() || undefined}
        cmsImageSrc={resolveSafeUrl(cmsAbout?.image_url)}
        cmsImageAlt={cmsAbout?.image_alt?.trim() || undefined}
      />

      {cmsSections.length > 0 && (
        <section className="bg-white border-t border-gray-100 py-10 sm:py-12">
          <div className="shell max-w-4xl space-y-6">
            {cmsSections.map((sec, idx) => (
              <div key={sec.heading || idx} className="space-y-3">
                {sec.heading && (
                  <h2 className="font-heading text-2xl font-bold text-navy">
                    {sec.heading}
                  </h2>
                )}
                {sec.paragraphs?.map((p) => (
                  <p key={p} className="text-sm sm:text-base leading-relaxed text-navy2">
                    {p}
                  </p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="space-y-2">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm leading-relaxed text-navy2">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. Vision, Mission & Core Values — Three-Column Reference Layout */}
      <section id="purpose" className="scroll-mt-32 bg-white py-14 sm:py-16 lg:py-20 border-t border-gray-100">
        <div className="shell max-w-7xl mx-auto">
          {/* Section Heading Area */}
          <div className="max-w-4xl">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-navy">
              The foundation we stand on
            </h2>
          </div>

          {/* Three-Column Grid with Vertical Dividers */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 divide-y divide-gray-200 md:grid-cols-3 md:divide-y-0 md:divide-x md:divide-gray-200">
            {/* Column 1 – Vision */}
            <div className="flex flex-col justify-between py-8 md:py-0 md:px-8 first:md:pl-0 last:md:pr-0 text-center">
              <div>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-navy">
                  Vision
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-navy2/90 min-h-[48px]">
                  {visionCopy}
                </p>
              </div>

              <div className="mt-8 relative aspect-[16/10] w-full overflow-hidden border border-gray-200 bg-slate-100">
                <Image
                  src="/images/delivery-corridor-globe.jpg"
                  alt="Coral Swift Vision — Global business connectivity and international enterprise network"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Column 2 – Mission */}
            <div className="flex flex-col justify-between py-8 md:py-0 md:px-8 first:md:pl-0 last:md:pr-0 text-center">
              <div>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-navy">
                  Mission
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-navy2/90 min-h-[48px]">
                  {missionCopy}
                </p>
              </div>

              <div className="mt-8 relative aspect-[16/10] w-full overflow-hidden border border-gray-200 bg-slate-100">
                <Image
                  src="/images/it-engineering.jpg"
                  alt="Coral Swift Mission — Professional technology engineering and operations"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Column 3 – Core Values */}
            <div className="flex flex-col justify-between py-8 md:py-0 md:px-8 first:md:pl-0 last:md:pr-0 text-center">
              <div>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-navy">
                  Core Values
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-navy2/90 min-h-[48px]">
                  {valuesCopy}
                </p>
              </div>

              <div className="mt-8 relative aspect-[16/10] w-full overflow-hidden border border-gray-200 bg-slate-100">
                <Image
                  src="/images/about-team.jpg"
                  alt="Coral Swift Core Values — Corporate teamwork and professional collaboration"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Core Principles & Commitments (Interactive Expandable Standards Cards) */}
      <section
        id="principles"
        className="scroll-mt-32 border-y border-navy/10 bg-white text-navy"
      >
        <div className="shell py-12 sm:py-14 lg:py-16">
          {/* Centered Section Header */}
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-3xl lg:text-4xl">
              Clear standards guiding every project
            </h2>
          </div>

          {/* Five-Column Numbered Process Cards */}
          <div className="mt-10 sm:mt-12 lg:mt-14">
            <AboutPrinciplesCards />
          </div>
        </div>
      </section>

      {/* 6. Operating Model & 4 Assessment Dimensions */}
      <section
        id="operating-model"
        className="scroll-mt-32 border-t border-navy/10 bg-white"
      >
        <div className="shell py-10 sm:py-12 lg:py-14">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Clear checks before starting, steady oversight throughout delivery
            </h2>
          </div>

          <div className="mt-8 sm:mt-10">
            <FlipDimensionCards />
          </div>
        </div>
      </section>

      {/* 7. Cross-Border Delivery Corridor & Transparent Disclosures */}
      <CrossBorderDeliveryCorridor />

      {/* 8. Dynamic Admin-Published Company Info, Statistics, Leadership & Certifications */}
      <CompanyInfoPanel companyInfo={companyInfo} />
      <CompanyStatisticsSection
        initialItems={stats}
        hideWhenEmpty
        heading="Company Metrics"
      />
      <LeadershipPreviewStrip members={leaders} />
      <CertificationsPreviewStrip certifications={certifications} />
    </>
  );
}
