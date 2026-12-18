import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Quote } from "lucide-react";
import {
  DynamicSectionHeader,
  SiteErrorState,
} from "@/components/dynamic/SiteSectionPrimitives";
import {
  ProjectDetailEditorialShell,
  type DetailMetadataItem,
  type RelatedProjectLink,
} from "@/components/projects/ProjectDetailEditorialShell";
import { parseCaseStudySolution } from "@/lib/project-filters";
import { resolveProjectVisualSet } from "@/lib/project-media";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import {
  formatPublicDate,
  getCaseStudies,
  getCaseStudyBySlug,
  resolveBackendMediaUrl,
  resolveCaseStudyClientDisplay,
} from "@/lib/site-sections";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const res = await getCaseStudyBySlug(params.slug, { revalidate: false });
  if (!res.ok) return { title: "Case Study" };
  const cs = res.data;
  const coverImg = resolveBackendMediaUrl(cs.cover_image_url);
  const safeDescription =
    cs.is_client_anonymized && cs.client_name
      ? (cs.summary || cs.outcome).replaceAll(cs.client_name, "Enterprise Client")
      : cs.summary || cs.outcome;

  return {
    title: cs.title,
    description: safeDescription.slice(0, 160),
    openGraph: {
      title: `${cs.title} | Coral Swift`,
      description: safeDescription.slice(0, 160),
      type: "article",
      images: coverImg ? [{ url: coverImg, alt: cs.title }] : [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const [res, relatedRes] = await Promise.all([
    getCaseStudyBySlug(params.slug, { revalidate: false }),
    getCaseStudies({ page: 1, page_size: 4 }, { revalidate: false }),
  ]);

  if (!res.ok && res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    return (
      <>
        <DynamicSectionHeader
          eyebrow="CASE STUDIES"
          title="Case study unavailable"
          description="We could not retrieve this case study from the server right now."
          backHref="/projects#case-studies"
          backLabel="Back to Case Studies"
        />
        <section className="bg-white py-12 sm:py-16">
          <div className="shell max-w-4xl">
            <SiteErrorState message={res.message} />
          </div>
        </section>
      </>
    );
  }

  const cs = res.data;
  const clientDisplay = resolveCaseStudyClientDisplay(cs);
  const publishedDate = formatPublicDate(cs.published_at);
  const safeAuthor =
    cs.is_client_anonymized &&
    cs.testimonial_author &&
    cs.client_name &&
    cs.testimonial_author.toLowerCase().includes(cs.client_name.toLowerCase())
      ? "Client Stakeholder"
      : cs.testimonial_author;

  const visuals = resolveProjectVisualSet({
    slug: cs.slug,
    title: cs.title,
    category: cs.category,
    industry: cs.industry,
    primaryImageUrl: cs.cover_image_url,
  });

  const metadataItems: DetailMetadataItem[] = [
    { label: "Category", value: cs.category || "Case Study" },
    { label: "Industry", value: cs.industry || "Enterprise Delivery" },
    {
      label: "Client",
      value: clientDisplay ?? "Confidential Enterprise Client",
    },
    { label: "Published", value: publishedDate || "Published" },
  ];

  const relatedProjects: RelatedProjectLink[] =
    relatedRes.ok && Array.isArray(relatedRes.data)
      ? relatedRes.data
          .filter((item) => item.slug !== cs.slug)
          .slice(0, 3)
          .map((item) => ({
            slug: item.slug,
            title: item.title,
            category: item.industry || item.category || "Case Study",
            summary: item.summary || item.outcome,
            href: `/case-studies/${encodeURIComponent(item.slug)}`,
            imageSrc: resolveProjectVisualSet({
              slug: item.slug,
              title: item.title,
              category: item.category,
              industry: item.industry,
              primaryImageUrl: item.cover_image_url,
            }).featured,
          }))
      : [];

  const parsedSolution = parseCaseStudySolution(cs.solution, cs.tags);

  return (
    <ProjectDetailEditorialShell
      categoryLabel="Case Studies"
      categoryHref="/projects#case-studies"
      title={cs.title}
      intro={cs.subtitle || cs.summary || cs.outcome}
      metadata={metadataItems}
      visuals={visuals}
      relatedHeading="More Case Studies"
      relatedProjects={relatedProjects}
      backHref="/projects#case-studies"
      backLabel="Back to Case Studies"
      actions={
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/contact?enquiry=Project+Enquiry"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-navy px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#D8561A]"
          >
            <span>Discuss Your Initiative</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/projects#available-projects"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-navy/25 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy transition-colors hover:border-navy hover:bg-soft"
          >
            <span>View Open Projects</span>
          </Link>
        </div>
      }
    >
      {/* 1. PROJECT OVERVIEW & 2. BUSINESS CHALLENGE */}
      <section className="rounded-2xl bg-white p-7 shadow-card sm:p-10 lg:p-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C24018]">
              01 · Project Overview
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              Project Overview
            </h2>
            {cs.subtitle && (
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                {cs.subtitle}
              </p>
            )}
            <p className="mt-3 text-sm leading-relaxed text-navy2/85 sm:text-base">
              {cs.summary ||
                `Structured ${cs.industry ? `${cs.industry} ` : ""}delivery engagement coordinated through Coral Swift Technologies.`}
            </p>
          </div>

          <div className="border-t border-line pt-7 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C24018]">
              02 · Business Challenge
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              Business Challenge
            </h2>
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
              {cs.challenge}
            </p>
          </div>
        </div>
      </section>

      {/* 3. SOLUTION DELIVERED & 4. IMPLEMENTATION AND KEY FEATURES (Content-focused, zero extra images) */}
      <section className="rounded-2xl bg-white p-7 shadow-card sm:p-10 lg:p-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C24018]">
              03 · Solution Delivered
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy">
              Solution Delivered
            </h2>
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
              {parsedSolution.overviewNarrative}
            </p>
          </div>

          <div className="border-t border-line pt-7 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C24018]">
              04 · Delivery Scope
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy">
              Implementation &amp; Key Features
            </h2>
            <dl className="mt-4 space-y-3 text-sm leading-relaxed text-navy2/85 sm:text-base">
              {cs.industry && (
                <div>
                  <dt className="font-semibold text-navy">Domain &amp; Scope</dt>
                  <dd className="mt-0.5">
                    {cs.industry} — {cs.category || "Completed project"}
                  </dd>
                </div>
              )}
              {cs.subtitle && (
                <div>
                  <dt className="font-semibold text-navy">Engagement Timeline</dt>
                  <dd className="mt-0.5">{cs.subtitle}</dd>
                </div>
              )}
              <div>
                <dt className="font-semibold text-navy">Execution Governance</dt>
                <dd className="mt-0.5">
                  Delivered under defined milestone tracking, requirement alignment, and quality assurance coordinated by Coral Swift.
                </dd>
              </div>
            </dl>

            {parsedSolution.keyFeatures.length > 0 && (
              <ul
                className="mt-5 grid gap-2.5 sm:grid-cols-2"
                aria-label="Key features"
              >
                {parsedSolution.keyFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 rounded-lg border border-navy/10 bg-[#FAFBFD] px-3 py-2 text-xs font-semibold text-navy sm:text-sm sm:font-medium"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]"
                      aria-hidden="true"
                    />
                    <span className="capitalize">{feature}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* 5. TECHNOLOGIES USED & 6. RESULTS AND OUTCOMES */}
      <section className="rounded-2xl bg-white p-7 shadow-card sm:p-10 lg:p-14">
        <div className="grid gap-10 lg:grid-cols-12">
          {parsedSolution.technologies.length > 0 && (
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C24018]">
                05 · Technical Stack
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy">
                Technologies Used
              </h2>
              <ul
                className="mt-5 flex flex-wrap gap-2"
                aria-label="Technologies used"
              >
                {parsedSolution.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-navy/15 bg-[#FAFBFD] px-3 py-1.5 text-xs font-semibold text-navy"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div
            className={
              parsedSolution.technologies.length > 0
                ? "space-y-6 border-t border-line pt-7 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
                : "space-y-6 lg:col-span-12"
            }
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C24018]">
                06 · Verified Outcomes
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy">
                Results &amp; Outcomes
              </h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                {cs.outcome}
              </p>
            </div>

            {cs.metrics.length > 0 && (
              <dl className="grid gap-3 sm:grid-cols-2">
                {cs.metrics.map((metric, idx) => {
                  const entry = Object.entries(metric)[0];
                  if (!entry) return null;
                  return (
                    <div
                      key={idx}
                      className="rounded-xl border border-navy/10 bg-[#FAFBFD] p-4"
                    >
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                        {entry[0]}
                      </dt>
                      <dd className="mt-1 font-heading text-xl font-bold text-[#D8561A]">
                        {entry[1]}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            )}

            {cs.testimonial_quote && (
              <blockquote className="rounded-xl border border-navy/12 bg-[#FAF8F4] p-6">
                <Quote className="h-5 w-5 text-[#D8561A]" aria-hidden="true" />
                <p className="mt-3 text-sm font-medium italic leading-relaxed text-navy sm:text-base">
                  &ldquo;{cs.testimonial_quote}&rdquo;
                </p>
                {(safeAuthor || cs.testimonial_role) && (
                  <footer className="mt-3 text-xs font-semibold text-navy2/80">
                    {[safeAuthor, cs.testimonial_role].filter(Boolean).join(" · ")}
                  </footer>
                )}
              </blockquote>
            )}
          </div>
        </div>
      </section>
    </ProjectDetailEditorialShell>
  );
}
