import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import {
  DynamicSectionHeader,
  SafeMediaImage,
  SiteErrorState,
} from "@/components/dynamic/SiteSectionPrimitives";
import {
  ProjectDetailBottomCta,
  ProjectPrevNextNav,
} from "@/components/projects/ProjectDetailPrimitives";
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

function estimateReadingMinutes(parts: Array<string | null | undefined>): number {
  const words = parts
    .filter((p): p is string => Boolean(p && p.trim()))
    .join(" ")
    .trim()
    .split(/\s+/).length;
  return Math.max(2, Math.ceil(words / 200));
}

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
  const [res, listRes] = await Promise.all([
    getCaseStudyBySlug(params.slug, { revalidate: false }),
    getCaseStudies({ page: 1, page_size: 24 }, { revalidate: false }),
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

  const parsedSolution = parseCaseStudySolution(cs.solution, cs.tags);
  const readingMins = estimateReadingMinutes([
    cs.summary,
    cs.challenge,
    cs.solution,
    cs.outcome,
  ]);

  const metricEntries = Array.isArray(cs.metrics)
    ? cs.metrics
        .map((m) => Object.entries(m)[0])
        .filter((entry): entry is [string, string] => Boolean(entry && entry[0] && entry[1]))
    : [];

  const allCaseStudies =
    listRes.ok && Array.isArray(listRes.data) ? listRes.data : [];
  const currentIdx = allCaseStudies.findIndex((item) => item.slug === cs.slug);
  const prevItem = currentIdx > 0 ? allCaseStudies[currentIdx - 1] : null;
  const nextItem =
    currentIdx >= 0 && currentIdx < allCaseStudies.length - 1
      ? allCaseStudies[currentIdx + 1]
      : null;

  const relatedCaseStudies = allCaseStudies
    .filter((item) => item.slug !== cs.slug)
    .slice(0, 3);

  const badgeText = [
    cs.is_featured ? "Featured" : null,
    cs.industry || cs.category || "Case Study",
  ]
    .filter(Boolean)
    .join(" · ");

  const hasImplementation =
    parsedSolution.keyFeatures.length > 0 ||
    parsedSolution.technologies.length > 0;

  const tocItems = [
    { href: "#overview", label: "Overview" },
    { href: "#challenge", label: "Business challenge" },
    { href: "#approach", label: "Our approach" },
    ...(hasImplementation
      ? [{ href: "#implementation", label: "Implementation" }]
      : []),
    { href: "#results", label: "Results" },
  ];

  const sidebarFacts = [
    {
      label: "Client",
      value: clientDisplay ?? "Confidential Client",
    },
    cs.category ? { label: "Service", value: cs.category } : null,
    cs.industry ? { label: "Industry", value: cs.industry } : null,
    publishedDate ? { label: "Published", value: publishedDate } : null,
  ].filter((item): item is { label: string; value: string } => item !== null);

  return (
    <div className="bg-white text-navy">
      {/* LARGE VISUAL HERO BANNER */}
      <div className="relative h-56 w-full overflow-hidden bg-[#080B2E] sm:h-72 lg:h-80">
        <SafeMediaImage
          src={visuals.featured}
          alt={cs.title}
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* DARK NAVY HEADER */}
      <section className="border-t border-white/10 bg-[#080B2E] py-10 text-white sm:py-14">
        <div className="shell">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
              {badgeText}
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-bold leading-[1.12] tracking-tight !text-white sm:text-4xl lg:text-[44px]">
            {cs.title}
          </h1>

          {(cs.subtitle || cs.summary) && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
              {cs.subtitle || cs.summary}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/65">
            <span>Coral Swift delivery team</span>
            {publishedDate && <span>Published {publishedDate}</span>}
            <span>{readingMins} min read</span>
          </div>
        </div>
      </section>

      {/* MAIN 3-COLUMN CONTENT AREA */}
      <div className="bg-white py-12 sm:py-16">
        <div className="shell">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* LEFT STICKY TOC */}
            <aside className="hidden lg:col-span-2 lg:block">
              <nav
                aria-label="Case study sections"
                className="sticky top-24 rounded-lg bg-[#080B2E] p-4 text-xs text-white/75"
              >
                <ul className="space-y-2.5">
                  {tocItems.map((item, idx) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className={`block transition-colors hover:text-white ${
                          idx === 0 ? "font-semibold text-white" : ""
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            {/* CENTER ARTICLE */}
            <article className="space-y-10 lg:col-span-7">
              <section id="overview" className="scroll-mt-24">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-navy">
                  Overview
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-navy2/90 sm:text-base">
                  {cs.summary ||
                    `Structured ${cs.industry ? `${cs.industry} ` : ""}delivery engagement coordinated through Coral Swift Technologies.`}
                </p>
              </section>

              <section id="challenge" className="scroll-mt-24 border-t border-line pt-8">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-navy">
                  Business challenge
                </h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                  {cs.challenge}
                </p>
              </section>

              <section id="approach" className="scroll-mt-24 border-t border-line pt-8">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-navy">
                  Our approach
                </h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                  {parsedSolution.overviewNarrative}
                </p>

                {cs.testimonial_quote && (
                  <blockquote className="my-7 border-l-4 border-[#F37336] pl-5">
                    <p className="font-heading text-lg font-semibold leading-snug text-navy sm:text-xl">
                      &ldquo;{cs.testimonial_quote}&rdquo;
                    </p>
                    {(safeAuthor || cs.testimonial_role) && (
                      <footer className="mt-2 text-xs font-medium text-muted">
                        {[safeAuthor, cs.testimonial_role].filter(Boolean).join(" · ")}
                      </footer>
                    )}
                  </blockquote>
                )}
              </section>

              {hasImplementation && (
                <section
                  id="implementation"
                  className="scroll-mt-24 border-t border-line pt-8"
                >
                  <h2 className="font-heading text-2xl font-bold tracking-tight text-navy">
                    Implementation details
                  </h2>

                  {parsedSolution.keyFeatures.length > 0 && (
                    <ul
                      className="mt-4 grid gap-2.5 sm:grid-cols-2"
                      aria-label="Key features"
                    >
                      {parsedSolution.keyFeatures.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 rounded-lg border border-navy/10 bg-[#FAFBFD] px-3.5 py-2.5 text-xs font-medium text-navy sm:text-sm"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]"
                            aria-hidden="true"
                          />
                          <span className="capitalize">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {parsedSolution.technologies.length > 0 && (
                    <ul
                      className="mt-4 flex flex-wrap gap-2"
                      aria-label="Technologies used"
                    >
                      {parsedSolution.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-navy/15 bg-[#FAFBFD] px-3 py-1 text-xs font-semibold text-navy2"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              )}

              <section id="results" className="scroll-mt-24 border-t border-line pt-8">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-navy">
                  Results &amp; outcomes
                </h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                  {cs.outcome}
                </p>
              </section>
            </article>

            {/* RIGHT INFO SIDEBAR */}
            <aside className="lg:col-span-3">
              <div className="rounded-2xl border border-navy/10 bg-white p-5 shadow-card lg:sticky lg:top-24">
                <dl className="divide-y divide-line text-xs sm:text-sm">
                  {sidebarFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex items-start justify-between gap-3 py-3 first:pt-0"
                    >
                      <dt className="text-muted">{fact.label}</dt>
                      <dd className="text-right font-semibold text-navy">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5">
                  <Link
                    href="/contact?enquiry=Project+Enquiry"
                    className="inline-flex w-full items-center justify-center rounded-lg bg-[#F37336] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#D8561A] sm:text-sm"
                  >
                    Discuss your project
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* FULL-WIDTH DARK NAVY VERIFIED METRICS BAND */}
      {metricEntries.length > 0 && (
        <section
          aria-label="Verified results"
          className="bg-[#080B2E] py-12 text-white sm:py-14"
        >
          <div className="shell grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <h2 className="font-heading text-2xl font-bold tracking-tight !text-white">
                The results
              </h2>
            </div>
            <dl className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-9">
              {metricEntries.slice(0, 3).map(([label, value], idx) => (
                <div key={`${label}-${idx}`}>
                  <dd className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    {value}
                  </dd>
                  <dt className="mt-1.5 text-xs text-white/65 sm:text-sm">
                    {label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* PREV / NEXT & MORE CASE STUDIES */}
      <div className="bg-[#EEF1F5] py-12 sm:py-16">
        <div className="shell space-y-12">
          <ProjectPrevNextNav
            previous={
              prevItem
                ? {
                    title: prevItem.title,
                    href: `/case-studies/${encodeURIComponent(prevItem.slug)}`,
                  }
                : null
            }
            next={
              nextItem
                ? {
                    title: nextItem.title,
                    href: `/case-studies/${encodeURIComponent(nextItem.slug)}`,
                  }
                : null
            }
          />

          {relatedCaseStudies.length > 0 && (
            <section>
              <div className="flex items-end justify-between gap-4">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-navy">
                  More case studies
                </h2>
                <Link
                  href="/case-studies"
                  className="text-xs font-semibold text-[#C24018] transition-colors hover:text-navy"
                >
                  All case studies
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {relatedCaseStudies.map((item) => {
                  const itemVisuals = resolveProjectVisualSet({
                    slug: item.slug,
                    title: item.title,
                    category: item.category,
                    industry: item.industry,
                    primaryImageUrl: item.cover_image_url,
                  });
                  const firstMetric = Array.isArray(item.metrics)
                    ? Object.entries(item.metrics[0] ?? {})[0]
                    : undefined;

                  return (
                    <Link
                      key={item.id}
                      href={`/case-studies/${encodeURIComponent(item.slug)}`}
                      className="group block overflow-hidden rounded-xl border border-navy/10 bg-white shadow-card transition-all hover:border-navy/25 hover:shadow-elevated"
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#080B2E]">
                        <SafeMediaImage
                          src={itemVisuals.featured}
                          alt={item.title}
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
                        />
                      </div>
                      <div className="p-5">
                        {(item.industry || item.category) && (
                          <p className="text-xs font-medium text-muted">
                            {item.industry || item.category}
                          </p>
                        )}
                        <h3 className="mt-1 font-heading text-base font-bold text-navy transition-colors group-hover:text-[#D8561A]">
                          {item.title}
                        </h3>
                        {firstMetric ? (
                          <p className="mt-2 text-xs font-medium text-[#0D9488]">
                            {firstMetric[1]} {firstMetric[0]}
                          </p>
                        ) : (
                          item.summary && (
                            <p className="mt-2 line-clamp-2 text-xs text-muted">
                              {item.summary}
                            </p>
                          )
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* BOTTOM CTA */}
      <ProjectDetailBottomCta
        heading="Need something similar?"
        description="Tell us your requirements and we'll scope timelines and team fit."
      />
    </div>
  );
}
