import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import {
  EnquirySearchIcon,
  MeetingCalendarIcon,
  ScopeCollaborationIcon,
} from "@/components/EngagementIcons";
import { AccountabilityPanels } from "@/components/AccountabilityPanels";
import { ItSolutionsCarousel } from "@/components/ItSolutionsCarousel";
import { NonItServicesCarousel } from "@/components/NonItServicesCarousel";
import { OpportunityPanels } from "@/components/OpportunityPanels";
import { HomeHero } from "@/components/HomeHero";
import { Cta } from "@/components/ui";
import { getProjectCategories } from "@/lib/api";
import { getPublishedCmsItem, getPublishedCmsList, parseCmsHero } from "@/lib/cms";
import {
  OPPS,
  PATHWAYS,
  PILLARS,
  PROJECT_CATEGORY_META,
} from "@/lib/content";
import { IMAGES } from "@/lib/images";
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
    "International IT and business operations services connecting company projects with experienced delivery teams in India and partner markets.",
  openGraph: {
    title:
      "Coral Swift | Connecting Global Opportunities with Delivery Excellence",
    description:
      "International IT and business operations solutions built on clear standards, transparent agreements, and dependable delivery.",
    type: "website",
  },
};


const CORRIDOR = [
  {
    step: "01",
    region: "International markets",
    title: "Project needs & requirements",
    href: "/project-opportunities",
    cta: "Submit a requirement",
  },
  {
    step: "02",
    region: "Coral Swift operating core",
    title: "Review, matching & quality checks",
    href: "/partnerships",
    cta: "How we work",
  },
  {
    step: "03",
    region: "Hyderabad & partner markets",
    title: "Qualified delivery teams",
    href: "/partnerships/apply",
    cta: "Apply as a partner",
  },
] as const;

const PILLAR_IMAGES: Record<string, { src: string; alt: string }> = {
  "Project Solutions": {
    src: IMAGES.servicesHero.src,
    alt: "Delivery specialists aligning an enterprise project scope on a laptop",
  },
  "Delivery Partners": {
    src: "/images/about-team.jpg",
    alt: "Delivery partners and operations leads in a capability review meeting",
  },
  "Partner Ecosystem": {
    src: "/images/about-team.jpg",
    alt: "Delivery partners and operations leads in a capability review meeting",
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
  strategic_merger_integration: {
    src: "/images/executive-partnerships.jpg",
    alt: "Senior executives reviewing a strategic integration proposal",
  },
  direct_project_engagement: {
    src: IMAGES.partnershipDirect.src,
    alt: "Business leaders concluding a direct project engagement agreement",
  },
  vendor_subcontracting: {
    src: IMAGES.partnershipVendor.src,
    alt: "Specialist vendor team presenting delivery capability",
  },
};

const CLOSING_CARDS = [
  {
    href: "/contact",
    icon: "search" as const,
    title: "Contact & Enquiry Status",
    description: "Get in touch with CoralSwift or check the status of an existing enquiry.",
  },
  {
    href: "/meetings",
    icon: "calendar" as const,
    title: "Request a Meeting",
    description: "Schedule a discussion to explore business requirements and potential engagement.",
  },
  {
    href: "/project-opportunities",
    icon: "handshake" as const,
    title: "Submit a Project Requirement",
    description: "Share your project goals, timelines, and technical requirements with our team.",
  },
] as const;

export default async function HomePage() {
  const [categoriesRes, heroList, publishedServices] = await Promise.all([
    getProjectCategories(),
    getPublishedCmsList("hero"),
    getPublishedCmsList("service"),
  ]);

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
            domain: item.group === "it" ? "IT" : "Non-IT operations",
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
            <div className="flex items-center justify-center gap-3 sm:gap-5">
              <span className="h-px w-10 bg-white/25 sm:w-20" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
                Coral Swift · Operating Model
              </p>
              <span className="h-px w-10 bg-white/25 sm:w-20" aria-hidden="true" />
            </div>

            <h2 className="mt-4 text-balance font-heading text-3xl font-bold leading-tight tracking-tight !text-white sm:text-4xl lg:text-[42px]">
              A clear, dependable path from project need to delivery
            </h2>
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
                  <p className="mt-3 max-w-[230px] text-base font-medium leading-snug text-white/95 sm:text-lg">
                    {node.title}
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
          <div className="mb-4 flex justify-end">
            <Link
              href="/services"
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-magenta"
            >
              Explore all solutions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* IT Solutions: horizontal editorial card strip with right-edge peek */}
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-t border-navy/15 pt-5">
            <h3 className="font-heading text-2xl font-bold text-navy">
              IT Solutions
            </h3>
            <Link
              href="/services#it-solutions"
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-magenta"
            >
              Six engineering disciplines
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ItSolutionsCarousel services={IT_SERVICES} />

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
            <Cta href="/project-opportunities" variant="line" arrow>
              Submit a requirement
            </Cta>
          </div>

          <div className="mt-8">
            <OpportunityPanels items={liveOpps} />
          </div>
        </div>
      </section>

      {/* Partnership pathways: minimal 3-column horizontal elevated cards */}
      <section className="bg-warm">
        <div className="shell section-space">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-2xl text-balance text-section-title font-semibold text-navy">
              Three partnership paths based on proven experience
            </h2>
            <Cta href="/partnerships" variant="line" arrow>
              Compare tracks
            </Cta>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PATHWAYS.map((pathway) => {
              const img = PATHWAY_IMAGES[pathway.key];
              return (
                <Link
                  key={pathway.key}
                  href={pathway.href}
                  className="group flex h-full flex-col overflow-hidden border border-line bg-white outline-none transition-all duration-300 hover:-translate-y-1.5 hover:border-navy/40 hover:shadow-elevated focus-visible:ring-2 focus-visible:ring-magenta focus-visible:ring-offset-2"
                >
                  <div className="relative h-52 w-full overflow-hidden bg-navy">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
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

      {/* Closing enquiry section: clean 3-column reference layout on pure white */}
      <section
        id="strategic-routes"
        aria-label="Contact and Engagement Options"
        className="scroll-mt-24 border-t border-navy/10 bg-white text-navy"
      >
        <div className="shell py-10 sm:py-12 lg:py-14">
          <div className="mx-auto max-w-xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-magenta">
              Coral Swift · Get in Touch
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl lg:text-[34px]">
              Connect with our team
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3 lg:gap-10">
            {CLOSING_CARDS.map((card) => {
              const Icon =
                card.icon === "search"
                  ? EnquirySearchIcon
                  : card.icon === "calendar"
                    ? MeetingCalendarIcon
                    : ScopeCollaborationIcon;

              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group flex flex-col items-center justify-between px-4 py-5 text-center transition-all duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
                >
                  <div className="flex flex-col items-center">
                    <div className="transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-16 w-16 sm:h-[72px] sm:w-[72px]" />
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-navy transition-colors duration-200 group-hover:text-magenta sm:text-2xl">
                      {card.title}
                    </h3>

                    <p className="mx-auto mt-2.5 max-w-xs text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-center">
                    <ChevronRight
                      className="h-4 w-4 text-sky-600 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-magenta"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
