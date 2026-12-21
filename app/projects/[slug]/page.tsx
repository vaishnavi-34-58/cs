import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  DynamicSectionHeader,
  SafeMediaImage,
  SiteErrorState,
} from "@/components/dynamic/SiteSectionPrimitives";
import {
  ProjectDetailBottomCta,
} from "@/components/projects/ProjectDetailPrimitives";
import { resolveProjectVisualSet } from "@/lib/project-media";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import {
  formatPublicDate,
  getAvailableProjectBySlug,
  getAvailableProjects,
  resolveBackendMediaUrl,
  resolveSafeLinkUrl,
} from "@/lib/site-sections";

export const dynamic = "force-dynamic";

function parseScopeItems(scope: string | null | undefined): string[] {
  if (!scope) return [];
  const lines = scope
    .split(/\r?\n|;/)
    .map((line) => line.replace(/^[-*•]\s*/, "").trim())
    .filter(Boolean);
  return lines.length >= 2 ? lines : [];
}

function parseTimelinePhases(timeline: string | null | undefined): string[] {
  if (!timeline) return [];
  const parts = timeline
    .split(/\s*(?:->|→|\||;)\s*/)
    .map((part) => part.trim())
    .filter(Boolean);
  return parts.length >= 2 ? parts : [];
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const res = await getAvailableProjectBySlug(params.slug, { revalidate: false });
  if (!res.ok) {
    return { title: "Available Project" };
  }
  const project = res.data;
  const ogImg = resolveBackendMediaUrl(project.image_url);
  return {
    title: project.title,
    description: project.summary || project.description.slice(0, 160),
    openGraph: {
      title: `${project.title} | Coral Swift`,
      description: project.summary || project.description.slice(0, 160),
      type: "article",
      images: ogImg ? [{ url: ogImg, alt: project.title }] : [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function AvailableProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const [res, relatedRes] = await Promise.all([
    getAvailableProjectBySlug(params.slug, { revalidate: false }),
    getAvailableProjects({ page: 1, page_size: 4 }, { revalidate: false }),
  ]);

  if (!res.ok && res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    return (
      <>
        <DynamicSectionHeader
          eyebrow="AVAILABLE PROJECTS"
          title="Project details unavailable"
          description="We could not retrieve this project brief from the server right now."
          backHref="/projects"
          backLabel="Back to Available Projects"
        />
        <section className="bg-white py-12 sm:py-16">
          <div className="shell max-w-4xl">
            <SiteErrorState message={res.message} />
          </div>
        </section>
      </>
    );
  }

  const project = res.data;
  const visuals = resolveProjectVisualSet({
    slug: project.slug,
    title: project.title,
    category: project.category,
    primaryImageUrl: project.image_url,
  });

  const deadlineFormatted = formatPublicDate(project.application_deadline);
  const publishedFormatted = formatPublicDate(project.published_at);
  const ctaHref = resolveSafeLinkUrl(project.cta_url);
  const deadlinePassed =
    Boolean(project.application_deadline) &&
    !Number.isNaN(new Date(project.application_deadline as string).getTime()) &&
    new Date(project.application_deadline as string).getTime() < Date.now();

  const availabilityStatus = project.application_deadline
    ? deadlinePassed
      ? "Closed"
      : "Open"
    : "Open";

  const expressInterestHref =
    ctaHref && ctaHref.startsWith("/collaborate")
      ? ctaHref
      : `/collaborate/apply?project=${encodeURIComponent(project.slug)}`;

  const deliverableItems = parseScopeItems(project.scope);
  const timelinePhases = parseTimelinePhases(project.timeline);

  const sidebarFacts = [
    project.timeline ? { label: "Duration", value: project.timeline } : null,
    project.engagement_type
      ? { label: "Model", value: project.engagement_type }
      : null,
    project.location ? { label: "Location / Time zone", value: project.location } : null,
    project.budget_range
      ? { label: "Budget range", value: project.budget_range }
      : null,
    deadlineFormatted ? { label: "Apply by", value: deadlineFormatted } : null,
    !deadlineFormatted && publishedFormatted
      ? { label: "Published", value: publishedFormatted }
      : null,
  ].filter((item): item is { label: string; value: string } => item !== null);

  const relatedProjects =
    relatedRes.ok && Array.isArray(relatedRes.data)
      ? relatedRes.data
          .filter((item) => item.slug !== project.slug)
          .slice(0, 3)
      : [];

  return (
    <div className="bg-[#EEF1F5] text-navy">
      {/* DARK NAVY HERO */}
      <section className="relative overflow-hidden bg-[#080B2E] pb-24 pt-8 text-white sm:pb-28 sm:pt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,41,77,0.75),rgba(8,11,46,1)_70%)]"
        />
        <div className="shell relative">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={
                deadlinePassed
                  ? "inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white/85"
                  : "inline-flex items-center rounded-full bg-[#14B8A6]/20 px-3 py-1 text-xs font-semibold text-[#5EEAD4]"
              }
            >
              {availabilityStatus}
            </span>
            {project.category && (
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
                {project.category}
              </span>
            )}
          </div>

          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-bold leading-[1.12] tracking-tight !text-white sm:text-4xl lg:text-[44px]">
            {project.title}
          </h1>

          {project.summary && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
              {project.summary}
            </p>
          )}
        </div>
      </section>

      {/* MAIN CONTENT + SIDEBAR */}
      <div className="shell relative z-10 -mt-14 pb-14 sm:-mt-16 sm:pb-20">
        <div className="grid items-start gap-7 lg:grid-cols-12">
          {/* LEFT MAIN COLUMN */}
          <div className="space-y-6 lg:col-span-8">
            {/* OVERVIEW CARD */}
            <section className="rounded-2xl border border-navy/10 bg-white p-6 shadow-card sm:p-8">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-navy/10 bg-[#080B2E]">
                <SafeMediaImage
                  src={visuals.featured}
                  alt={project.title}
                  sizes="(max-width: 1024px) 100vw, 760px"
                  className="object-contain"
                />
              </div>

              <h2 className="mt-7 font-heading text-xl font-bold tracking-tight text-navy sm:text-2xl">
                Overview
              </h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy2/85 sm:text-base">
                {project.description}
              </p>
            </section>

            {/* DELIVERABLES / SCOPE CARD */}
            {project.scope && (
              <section className="rounded-2xl border border-navy/10 bg-white p-6 shadow-card sm:p-8">
                <h2 className="font-heading text-xl font-bold tracking-tight text-navy">
                  Deliverables
                </h2>
                {deliverableItems.length > 0 ? (
                  <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                    {deliverableItems.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-navy2/90"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy2/85 sm:text-base">
                    {project.scope}
                  </p>
                )}
              </section>
            )}

            {/* SKILLS & TIMELINE CARD */}
            {(project.required_capabilities.length > 0 || project.timeline) && (
              <section className="rounded-2xl border border-navy/10 bg-white p-6 shadow-card sm:p-8">
                {project.required_capabilities.length > 0 && (
                  <div>
                    <h2 className="font-heading text-xl font-bold tracking-tight text-navy">
                      Skills we need
                    </h2>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {project.required_capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="rounded-md border border-navy/15 bg-[#FAFBFD] px-3 py-1.5 text-xs font-medium text-navy2"
                        >
                          {cap}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.timeline && (
                  <div
                    className={
                      project.required_capabilities.length > 0
                        ? "mt-7 border-t border-line pt-6"
                        : ""
                    }
                  >
                    <h2 className="font-heading text-xl font-bold tracking-tight text-navy">
                      Timeline
                    </h2>
                    <div className="mt-4">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E2E5F0]">
                        <div className="h-full w-1/3 rounded-full bg-[#F37336]" />
                      </div>
                      {timelinePhases.length > 0 ? (
                        <div className="mt-4 grid gap-4 sm:grid-cols-3">
                          {timelinePhases.map((phase) => (
                            <div key={phase} className="text-sm font-semibold text-navy">
                              {phase}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-3 text-sm font-semibold text-navy">
                          {project.timeline}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </section>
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

              <div className={sidebarFacts.length > 0 ? "mt-6 space-y-3" : "space-y-3"}>
                {!deadlinePassed && (
                  <Link
                    href={expressInterestHref}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F37336] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D8561A]"
                  >
                    <span>Submit collaboration profile</span>
                  </Link>
                )}

                {ctaHref &&
                  ctaHref !== expressInterestHref &&
                  (ctaHref.startsWith("https://") ? (
                    <a
                      href={ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-navy/15 bg-[#FAFBFD] px-4 py-2.5 text-xs font-semibold text-navy transition-colors hover:border-navy/30 hover:bg-white"
                    >
                      <span>{project.cta_label || "View Context"}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={ctaHref}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-navy/15 bg-[#FAFBFD] px-4 py-2.5 text-xs font-semibold text-navy transition-colors hover:border-navy/30 hover:bg-white"
                    >
                      <span>{project.cta_label || "View Context"}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ))}
              </div>
            </div>
          </aside>
        </div>

        {/* RELATED AVAILABLE PROJECTS */}
        {relatedProjects.length > 0 && (
          <section className="mt-14 border-t border-navy/10 pt-10">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-heading text-2xl font-bold tracking-tight text-navy">
                Related open projects
              </h2>
              <Link
                href="/projects#available-projects"
                className="text-xs font-semibold text-[#C24018] transition-colors hover:text-navy"
              >
                View all
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedProjects.map((item) => {
                const itemVisuals = resolveProjectVisualSet({
                  slug: item.slug,
                  title: item.title,
                  category: item.category,
                  primaryImageUrl: item.image_url,
                });
                return (
                  <Link
                    key={item.id}
                    href={`/projects/${encodeURIComponent(item.slug)}`}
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
                      {item.category && (
                        <p className="text-xs font-medium text-muted">
                          {item.category}
                        </p>
                      )}
                      <h3 className="mt-1 font-heading text-base font-bold text-navy transition-colors group-hover:text-[#D8561A]">
                        {item.title}
                      </h3>
                      {(item.timeline || item.engagement_type) && (
                        <p className="mt-2 text-xs text-muted">
                          {item.timeline || item.engagement_type}
                        </p>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {/* BOTTOM CTA */}
      <ProjectDetailBottomCta
        heading="Not sure you fit?"
        description="Tell us your requirements and we'll scope timelines and team fit."
      />
    </div>
  );
}
