import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AccountabilityPanels } from "@/components/AccountabilityPanels";
import { ItSolutionsCarousel } from "@/components/ItSolutionsCarousel";
import { NonItServicesCarousel } from "@/components/NonItServicesCarousel";
import { OpportunityPanels } from "@/components/OpportunityPanels";
import { HomeCollaboratorsMarquee } from "@/components/HomeCollaboratorsMarquee";
import { HomeHero } from "@/components/HomeHero";
import { CompanyStatisticsSection } from "@/components/dynamic/CompanyStatisticsSection";
import { Cta } from "@/components/ui";
import { getProjectCategories } from "@/lib/api";
import { getPublishedCmsItem, getPublishedCmsList, parseCmsHero } from "@/lib/cms";
import {
  getCompanyStatistics,
  hasNonEmptyStatisticValue,
} from "@/lib/site-sections";
import {
  OPPS,
  PATHWAYS,
  PILLARS,
  PROJECT_CATEGORY_META,
} from "@/lib/content";
import { IMAGES } from "@/lib/images";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import {
  IT_SERVICES,
  NON_IT_SERVICES,
  getServiceImage,
} from "@/lib/services-data";

export const revalidate = 60;

export const metadata: Metadata = {
  title:
    "Coral Swift | Connecting Global Opportunities with Delivery Excellence",
  description:
    "International IT and business operations services sourcing global project requirements and allocating scoped work to experienced delivery teams.",
  openGraph: {
    title:
      "Coral Swift | Connecting Global Opportunities with Delivery Excellence",
    description:
      "International IT and business operations solutions built on clear standards, transparent agreements, and dependable delivery.",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
};


const CORRIDOR = [
  {
    step: "01",
    region: "Client Requirements",
    title: "Clients share requirements",
    summary:
      "Clients share software, infrastructure, or operational requirements, goals, and delivery timelines with Coral Swift.",
    href: "/contact",
    cta: "Discuss a requirement",
  },
  {
    step: "02",
    region: "Coral Swift Coordination",
    title: "Scoping, team selection & oversight",
    summary:
      "Coral Swift understands and scopes requirements, selects suitable delivery teams, and coordinates agreed quality expectations.",
    href: "/collaborate",
    cta: "How we work",
  },
  {
    step: "03",
    region: "Delivery Team Execution",
    title: "Aligned project delivery",
    summary:
      "Assigned engineering and operations teams execute scoped work packages against agreed milestones and standards.",
    href: "/collaborate#pathways",
    cta: "Explore collaboration",
  },
] as const;

const PILLAR_IMAGES: Record<string, { src: string; alt: string }> = {
  "Project Solutions": {
    src: IMAGES.servicesHero.src,
    alt: "Delivery specialists aligning an enterprise project scope on a laptop",
  },
  "Structured Collaboration": {
    src: "/images/about-team.jpg",
    alt: "Delivery teams and operations leads in a capability review meeting",
  },
  "Delivery Partners": {
    src: "/images/about-team.jpg",
    alt: "Delivery teams and operations leads in a capability review meeting",
  },
  "Partner Ecosystem": {
    src: "/images/about-team.jpg",
    alt: "Delivery teams and operations leads in a capability review meeting",
  },
  "Open & Dependable Operations": {
    src: IMAGES.governance.src,
    alt: "Executive governance board reviewing delivery performance",
  },
  "Governance & Growth": {
    src: IMAGES.governance.src,
    alt: "Executive governance board reviewing delivery performance",
  },
};

const PATHWAY_IMAGES: Record<string, { src: string; alt: string }> = {
  direct_project_engagement: {
    src: IMAGES.partnershipDirect.src,
    alt: "Business leaders concluding a direct project engagement agreement",
  },
  vendor_subcontracting: {
    src: IMAGES.partnershipVendor.src,
    alt: "Specialist delivery team presenting technical capability",
  },
};

export default async function HomePage() {
  const [categoriesRes, heroList, publishedServices, statsRes] = await Promise.all([
    getProjectCategories(),
    getPublishedCmsList("hero"),
    getPublishedCmsList("service"),
    getCompanyStatistics({ page: 1, page_size: 8 }, { revalidate: 60 }),
  ]);
  const validStats =
    statsRes.ok && Array.isArray(statsRes.data)
      ? statsRes.data.filter(hasNonEmptyStatisticValue)
      : [];
  const ctaLeftImage = getServiceImage("custom-software-development");
  const ctaTopRightImage = getServiceImage("erp-solutions");
  const ctaBottomRightImage = getServiceImage("banking-kyc-operations");

  const primaryHeroSlug =
    heroList.find((i) => i.slug === "home" || i.slug === "homepage")?.slug ??
    heroList[0]?.slug;
  const heroDetail = primaryHeroSlug
    ? await getPublishedCmsItem(primaryHeroSlug, "hero")
    : null;
  const cmsHero = parseCmsHero(heroList, heroDetail);
  const serviceBySlug = new Map(publishedServices.map((s) => [s.slug, s]));

  const baseOpps =
    categoriesRes.ok && categoriesRes.data.length > 0
      ? categoriesRes.data
        .filter((item) =>
          [
            "erp_implementation",
            "web_app_development",
            "medical_coding_billing",
            "banking_kyc",
            "document_processing",
          ].includes(item.value)
        )
        .map((item) => {
          const meta = PROJECT_CATEGORY_META[item.value];
          return {
            domain: item.group === "it" ? "IT" : "Non-IT Operations",
            title: meta?.title ?? item.value,
            scope: meta?.scope ?? item.label_note,
            serviceSlug: meta?.serviceSlug ?? "erp-solutions",
          };
        })
      : OPPS;

  const liveOpps = baseOpps.map((item) => {
    const cmsService = serviceBySlug.get(item.serviceSlug);
    return {
      ...item,
      title: cmsService?.title || item.title,
      scope: cmsService?.summary?.trim() || item.scope,
      image: getServiceImage(item.serviceSlug),
    };
  });

  const accountabilityItems = PILLARS.map((pillar) => ({
    ...pillar,
    image: PILLAR_IMAGES[pillar.title as keyof typeof PILLAR_IMAGES],
  }));

  return (
    <>
      <HomeHero cmsHero={cmsHero} />

      {/* Structured Accountability: HPE-inspired expandable full-height triptych */}
      <section className="bg-white">
        <div className="shell section-space">
          <h2 className="max-w-3xl text-balance text-section-title font-semibold text-navy">
            Clear accountability between global clients and delivery teams
          </h2>

          <div className="mt-8">
            <AccountabilityPanels items={accountabilityItems} />
          </div>
        </div>
      </section>

      <CompanyStatisticsSection initialItems={validStats} hideWhenEmpty />

      {/* Delivery corridor: full-width dark global network & three-stage path */}
      <section className="relative isolate overflow-hidden bg-[#061028] py-10 text-white sm:py-12 lg:py-14">
        <Image
          src="/images/delivery-corridor-globe.jpg"
          alt="Global digital delivery network connecting international markets with Coral Swift and partner hubs"
          fill
          sizes="100vw"
          className="pointer-events-none object-cover object-bottom opacity-85"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061028]/75 via-[#061028]/35 to-[#061028]/75"
        />

        <div className="shell relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance font-heading text-3xl font-bold leading-tight tracking-tight !text-white sm:text-4xl lg:text-[42px]">
              A clear, dependable path from project need to delivery
            </h2>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-orange sm:text-sm">
              Client &rarr; Coral Swift &rarr; Delivery Team
            </p>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 divide-y divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0 md:divide-white/20">
            {CORRIDOR.map((node) => (
              <div
                key={node.step}
                className="flex flex-col items-center justify-between px-4 py-7 text-center md:px-8 md:py-3"
              >
                <div className="flex flex-col items-center">
                  <span className="font-heading text-4xl font-bold tracking-tight text-orange tabular-nums sm:text-[44px]">
                    {node.step}
                  </span>
                  <h3 className="mt-3 font-heading text-xs font-bold uppercase tracking-[0.16em] !text-white sm:text-[13px]">
                    {node.region}
                  </h3>
                  <p className="mt-2.5 max-w-[240px] text-base font-semibold leading-snug text-white sm:text-lg">
                    {node.title}
                  </p>
                  <p className="mt-2 max-w-[260px] text-xs leading-relaxed text-white/80 sm:text-[13px]">
                    {node.summary}
                  </p>
                </div>

                <Link
                  href={node.href}
                  className="group mt-6 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-orange transition-colors duration-200 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
                >
                  <span>{node.cta}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities: distinct IT carousel & Non-IT editorial grid */}
      <section className="bg-white">
        <div className="shell section-space">
          <ItSolutionsCarousel services={IT_SERVICES} showHeader />

          {/* Non-IT Operations: asymmetrical editorial image grid (title-only cards, scroll-mt accounts for fixed navbar) */}
          <div
            id="non-it-operations"
            className="scroll-mt-28 mt-16 sm:mt-20 flex flex-wrap items-end justify-between gap-3 border-t border-navy/15 pt-8 sm:pt-10"
          >
            <h3 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
              Non-IT &amp; Business Operations
            </h3>
            <Link
              href="/services#non-it-operations"
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-magenta"
            >
              Explore business operations
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 sm:mt-8">
            <NonItServicesCarousel services={NON_IT_SERVICES} />
          </div>
        </div>
      </section>

      {/* Opportunities: Interactive expandable vertical brand-color panels */}
      <section className="bg-white">
        <div className="shell section-space">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-2xl text-balance text-section-title font-semibold text-navy">
              Sample project categories
            </h2>
            <Cta
              href="/contact?enquiry=services&solution=General+%2F+Multiple+Solutions"
              variant="line"
              arrow
            >
              Discuss a requirement
            </Cta>
          </div>

          <div className="mt-8">
            <OpportunityPanels items={liveOpps} />
          </div>
        </div>
      </section>

      <HomeCollaboratorsMarquee />

      {/* Collaboration models: minimal 2-column horizontal elevated cards */}
      <section className="bg-warm">
        <div className="shell section-space">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-2xl text-balance text-section-title font-semibold text-navy">
              Collaboration models based on proven experience
            </h2>
            <Cta href="/collaborate" variant="line" arrow>
              Explore collaboration
            </Cta>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {PATHWAYS.map((pathway) => {
              const img = PATHWAY_IMAGES[pathway.key];
              return (
                <Link
                  key={pathway.key}
                  href={pathway.href}
                  className="group flex h-full flex-col overflow-hidden border border-line bg-white outline-none transition-all duration-300 hover:-translate-y-1.5 hover:border-navy/40 hover:shadow-elevated focus-visible:ring-2 focus-visible:ring-magenta focus-visible:ring-offset-2"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-navy">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex flex-1 items-center justify-between gap-3 p-6">
                    <h3 className="font-heading text-xl font-semibold leading-snug text-navy transition-colors group-hover:text-magenta">
                      {pathway.title}
                    </h3>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-navy/40 transition-all duration-200 group-hover:translate-x-1 group-hover:text-magenta"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA band: balanced two-column navbar-navy panel with symmetrical rounded corners */}
      <section
        id="strategic-routes"
        aria-label="Build What's Next with Coral Swift"
        className="scroll-mt-24 bg-warm pb-8 sm:pb-12 lg:pb-14"
      >
        <div className="w-full rounded-[32px] bg-[#080B2E] text-white sm:rounded-[48px]">
          <div className="shell py-14 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column (~42% width): asymmetrical 3-image collage of IT & Non-IT visuals */}
              <div className="lg:col-span-5">
                <div className="grid grid-cols-12 gap-3.5 sm:gap-4">
                  <div className="relative col-span-7 aspect-[4/4.8] overflow-hidden rounded-xl border border-white/10 shadow-lg">
                    <Image
                      src={ctaLeftImage.src}
                      alt={ctaLeftImage.alt}
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 55vw, 24vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="col-span-5 flex flex-col gap-3.5 sm:gap-4">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 shadow-lg">
                      <Image
                        src={ctaTopRightImage.src}
                        alt={ctaTopRightImage.alt}
                        fill
                        loading="eager"
                        sizes="(max-width: 1024px) 40vw, 18vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="relative min-h-[120px] flex-1 overflow-hidden rounded-xl border border-white/10 shadow-lg">
                      <Image
                        src={ctaBottomRightImage.src}
                        alt={ctaBottomRightImage.alt}
                        fill
                        loading="eager"
                        sizes="(max-width: 1024px) 40vw, 18vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column (~58% width): existing headline, description & CTAs */}
              <div className="lg:col-span-7 lg:pl-4">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
                  Build What&apos;s Next with Coral Swift.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Empower your business with integrated technology solutions and
                  coordinated delivery capabilities.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#0B0E17] transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0E17]"
                  >
                    Contact Us
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/35 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0E17]"
                  >
                    Explore Solutions
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
