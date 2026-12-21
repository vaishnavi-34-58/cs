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
import { getPublishedCmsItem } from "@/lib/cms";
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

function extractYear(isoOrDate: string | null | undefined): string | null {
  if (!isoOrDate) return null;
  const d = new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return null;
  return String(d.getFullYear());
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const csRes = await getCaseStudyBySlug(params.slug, { revalidate: false });
  if (csRes.ok) {
    const cs = csRes.data;
    const ogImg = resolveBackendMediaUrl(cs.cover_image_url);
    return {
      title: cs.title,
      description: (cs.summary || cs.outcome).slice(0, 160),
      openGraph: {
        title: `${cs.title} | Coral Swift`,
        description: (cs.summary || cs.outcome).slice(0, 160),
        type: "article",
        images: ogImg ? [{ url: ogImg, alt: cs.title }] : [DEFAULT_OG_IMAGE],
      },
    };
  }
  const cmsItem = await getPublishedCmsItem(params.slug);
  if (!cmsItem) return { title: "Completed Project" };
  return {
    title: cmsItem.title,
    description: cmsItem.summary || undefined,
  };
}

export default async function CompletedProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const [csRes, listRes] = await Promise.all([
    getCaseStudyBySlug(params.slug, { revalidate: false }),
    getCaseStudies(
      { category: "Completed project", page: 1, page_size: 24 },
      { revalidate: false }
    ),
  ]);

  let cmsFallback = null;
  if (!csRes.ok && csRes.status === 404) {
    cmsFallback = await getPublishedCmsItem(params.slug);
    if (!cmsFallback) {
      notFound();
    }
  }

  if (!csRes.ok && !cmsFallback) {
    return (
      <>
        <DynamicSectionHeader
          eyebrow="COMPLETED PROJECTS"
          title="Completed project unavailable"
          description="We could not retrieve this completed project record right now."
          backHref="/projects/completed"
          backLabel="Back to Completed Projects"
        />
        <section className="bg-white py-12 sm:py-16">
          <div className="shell max-w-4xl">
            <SiteErrorState message={csRes.message} />
          </div>
        </section>
      </>
    );
  }

  const cs = csRes.ok ? csRes.data : null;
  const title = cs ? cs.title : cmsFallback!.title;
  const category = cs?.category || cmsFallback?.category || "Completed project";
  const industry = cs?.industry || null;
  const summary = cs ? cs.subtitle || cs.summary || cs.outcome : cmsFallback!.summary;
  const clientDisplay = cs ? resolveCaseStudyClientDisplay(cs) : null;
  const publishedRaw = cs ? cs.published_at : cmsFallback?.published_at;
  const publishedYear = extractYear(publishedRaw);
  const publishedDate = formatPublicDate(publishedRaw);

  const safeAuthor =
    cs &&
    cs.is_client_anonymized &&
    cs.testimonial_author &&
    cs.client_name &&
    cs.testimonial_author.toLowerCase().includes(cs.client_name.toLowerCase())
      ? "Client Stakeholder"
      : cs?.testimonial_author;

  const visuals = resolveProjectVisualSet({
    slug: params.slug,
    title,
    category,
    industry: cs?.industry,
    primaryImageUrl: cs ? cs.cover_image_url : cmsFallback?.image_url,
  });

  const parsedSolution = cs
    ? parseCaseStudySolution(cs.solution, cs.tags)
    : { overviewNarrative: cmsFallback!.body, keyFeatures: [], technologies: cmsFallback!.tags };

  const metricEntries =
    cs && Array.isArray(cs.metrics)
      ? cs.metrics
          .map((m) => Object.entries(m)[0])
          .filter((entry): entry is [string, string] => Boolean(entry && entry[0] && entry[1]))
      : [];

  const sidebarFacts = [
    industry ? { label: "Industry", value: industry } : null,
    publishedYear ? { label: "Year", value: publishedYear } : null,
    !publishedYear && publishedDate
      ? { label: "Published", value: publishedDate }
      : null,
    category ? { label: "Services", value: category } : null,
    clientDisplay ? { label: "Client", value: clientDisplay } : null,
  ].filter((item): item is { label: string; value: string } => item !== null);

  // Previous / Next navigation
  const allCompleted =
    listRes.ok && Array.isArray(listRes.data) ? listRes.data : [];
  const currentIdx = allCompleted.findIndex((item) => item.slug === params.slug);
  const prevItem = currentIdx > 0 ? allCompleted[currentIdx - 1] : null;
  const nextItem =
    currentIdx >= 0 && currentIdx < allCompleted.length - 1
      ? allCompleted[currentIdx + 1]
      : null;

  return (
    <div className="bg-[#EEF1F5] text-navy">
      {/* DARK NAVY HERO */}
      <section
        className={`relative overflow-hidden bg-[#080B2E] pt-8 text-white sm:pt-12 ${
          metricEntries.length > 0 ? "pb-24 sm:pb-28" : "pb-14 sm:pb-16"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,41,77,0.75),rgba(8,11,46,1)_70%)]"
        />
        <div className="shell relative">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
              {publishedYear ? `Completed ${publishedYear}` : "Completed"}
            </span>
            {(industry || category) && (
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
                {industry || category}
              </span>
            )}
          </div>

          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-bold leading-[1.12] tracking-tight !text-white sm:text-4xl lg:text-[44px]">
            {title}
          </h1>

          {summary && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
              {summary}
            </p>
          )}
        </div>
      </section>

      {/* OVERLAPPING VERIFIED METRICS CARD */}
      {metricEntries.length > 0 && (
        <div className="shell relative z-10 -mt-12 sm:-mt-14">
          <dl
            className={`grid divide-y divide-line overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-elevated sm:divide-x sm:divide-y-0 ${
              metricEntries.length === 1
                ? "grid-cols-1"
                : metricEntries.length === 2
                  ? "sm:grid-cols-2"
                  : "sm:grid-cols-3"
            }`}
          >
            {metricEntries.slice(0, 3).map(([label, value], idx) => (
              <div key={`${label}-${idx}`} className="px-7 py-6 sm:px-8 sm:py-7">
                <dd className="font-heading text-3xl font-bold tracking-tight text-[#D8561A] sm:text-4xl">
                  {value}
                </dd>
                <dt className="mt-1.5 text-xs font-medium text-muted sm:text-sm">
                  {label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      )}

      {/* MAIN CONTENT + SIDEBAR */}
      <div className="shell py-12 sm:py-16">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* LEFT MAIN EDITORIAL COLUMN */}
          <div className="space-y-10 lg:col-span-8">
            {/* CHALLENGE */}
            {cs?.challenge && (
              <section className="flex flex-col gap-3 sm:flex-row sm:gap-8">
                <h2 className="shrink-0 font-heading text-sm font-bold text-[#C24018] sm:w-36">
                  Challenge
                </h2>
                <div className="flex-1">
                  <p className="whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                    {cs.challenge}
                  </p>
                </div>
              </section>
            )}

            {/* WHAT WE DELIVERED */}
            {parsedSolution.overviewNarrative && (
              <section className="flex flex-col gap-3 sm:flex-row sm:gap-8">
                <h2 className="shrink-0 font-heading text-sm font-bold text-[#C24018] sm:w-36">
                  What we delivered
                </h2>
                <div className="flex-1 space-y-5">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-navy/10 bg-[#080B2E]">
                    <SafeMediaImage
                      src={visuals.featured}
                      alt={title}
                      sizes="(max-width: 1024px) 100vw, 620px"
                      className="object-contain"
                    />
                  </div>

                  <p className="whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                    {parsedSolution.overviewNarrative}
                  </p>

                  {parsedSolution.keyFeatures.length > 0 && (
                    <ul
                      className="grid gap-2.5 sm:grid-cols-2"
                      aria-label="Implementation details"
                    >
                      {parsedSolution.keyFeatures.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 rounded-lg border border-navy/10 bg-white px-3.5 py-2.5 text-xs font-medium text-navy sm:text-sm"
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
                </div>
              </section>
            )}

            {/* RESULT */}
            {cs?.outcome && (
              <section className="flex flex-col gap-3 sm:flex-row sm:gap-8">
                <h2 className="shrink-0 font-heading text-sm font-bold text-[#C24018] sm:w-36">
                  Result
                </h2>
                <div className="flex-1">
                  <p className="whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                    {cs.outcome}
                  </p>
                </div>
              </section>
            )}

            {/* CLIENT TESTIMONIAL (ONLY IF APPROVED / PRESENT) */}
            {cs?.testimonial_quote && (
              <blockquote className="rounded-2xl bg-[#080B2E] p-7 text-white shadow-card sm:p-9">
                <p className="font-heading text-lg font-medium leading-relaxed text-white sm:text-xl">
                  &ldquo;{cs.testimonial_quote}&rdquo;
                </p>
                {(safeAuthor || cs.testimonial_role) && (
                  <footer className="mt-4 text-xs font-medium text-white/65">
                    {[safeAuthor, cs.testimonial_role].filter(Boolean).join(", ")}
                  </footer>
                )}
              </blockquote>
            )}
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-card lg:sticky lg:top-24">
              {sidebarFacts.length > 0 && (
                <dl className="divide-y divide-line text-sm">
                  {sidebarFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex items-center justify-between gap-4 py-3 first:pt-0"
                    >
                      <dt className="text-muted">{fact.label}</dt>
                      <dd className="text-right font-semibold text-navy">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {parsedSolution.technologies.length > 0 && (
                <div
                  className={
                    sidebarFacts.length > 0
                      ? "mt-5 border-t border-line pt-5"
                      : ""
                  }
                >
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                    Technologies used
                  </p>
                  <ul className="flex flex-wrap gap-1.5">
                    {parsedSolution.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-navy/12 bg-[#FAFBFD] px-2.5 py-1 text-xs font-medium text-navy2"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6">
                <Link
                  href="/contact?enquiry=Project+Enquiry"
                  className="inline-flex w-full items-center justify-center rounded-lg bg-[#F37336] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D8561A]"
                >
                  Discuss a similar project
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* PREVIOUS / NEXT PROJECT NAVIGATION */}
        <div className="mt-14">
          <ProjectPrevNextNav
            previous={
              prevItem
                ? {
                    title: prevItem.title,
                    href: `/projects/completed/${encodeURIComponent(prevItem.slug)}`,
                  }
                : null
            }
            next={
              nextItem
                ? {
                    title: nextItem.title,
                    href: `/projects/completed/${encodeURIComponent(nextItem.slug)}`,
                  }
                : null
            }
          />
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
