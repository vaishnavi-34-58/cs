import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarClock, CheckCircle2, Clock, Layers, MapPin, Star } from "lucide-react";
import {
  DynamicSectionHeader,
  SafeMediaImage,
  SiteErrorState,
} from "@/components/dynamic/SiteSectionPrimitives";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import {
  formatPublicDate,
  getAvailableProjectBySlug,
  resolveBackendMediaUrl,
  resolveSafeLinkUrl,
} from "@/lib/site-sections";

export const dynamicParams = true;
export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const res = await getAvailableProjectBySlug(params.slug, { revalidate: 60 });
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
  const res = await getAvailableProjectBySlug(params.slug, { revalidate: 60 });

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
  const deadlineFormatted = formatPublicDate(project.application_deadline);
  const publishedFormatted = formatPublicDate(project.published_at);
  const ctaHref = resolveSafeLinkUrl(project.cta_url);
  const deadlinePassed =
    project.application_deadline &&
    !Number.isNaN(new Date(project.application_deadline).getTime()) &&
    new Date(project.application_deadline).getTime() < Date.now();

  return (
    <>
      <DynamicSectionHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Available Projects", href: "/projects" },
          { label: project.title },
        ]}
        eyebrow={project.category}
        title={project.title}
        description={project.summary || project.description}
        backHref="/projects"
        backLabel="All Available Projects"
      />

      <section className="bg-white py-12 text-navy sm:py-16">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              {project.image_url && (
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-navy/10 bg-[#F4F5F7]">
                  <SafeMediaImage
                    src={project.image_url}
                    alt={project.title}
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />
                </div>
              )}

              <div>
                <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">
                  Project Overview
                </h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                  {project.description}
                </p>
              </div>

              {project.scope && (
                <div className="border-t border-navy/10 pt-6">
                  <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">
                    Scope of Work
                  </h2>
                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                    {project.scope}
                  </p>
                </div>
              )}

              {project.required_capabilities.length > 0 && (
                <div className="border-t border-navy/10 pt-6">
                  <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">
                    Required Capabilities
                  </h2>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {project.required_capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 rounded-lg border border-navy/10 bg-[#FAFBFD] px-4 py-3 text-sm font-medium text-navy"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <aside className="lg:col-span-4">
              <div className="rounded-xl border border-navy/12 bg-[#FAF8F4] p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-navy">
                    Engagement Summary
                  </h2>
                  {project.is_featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-orange/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#C24018]">
                      <Star className="h-3 w-3" aria-hidden="true" />
                      <span>Featured</span>
                    </span>
                  )}
                </div>

                <dl className="mt-5 space-y-4 text-sm">
                  {project.location && (
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
                      <div>
                        <dt className="text-xs text-navy2/70">Location</dt>
                        <dd className="font-semibold text-navy">{project.location}</dd>
                      </div>
                    </div>
                  )}
                  {project.timeline && (
                    <div className="flex items-start gap-2.5">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
                      <div>
                        <dt className="text-xs text-navy2/70">Timeline</dt>
                        <dd className="font-semibold text-navy">{project.timeline}</dd>
                      </div>
                    </div>
                  )}
                  {project.engagement_type && (
                    <div className="flex items-start gap-2.5">
                      <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
                      <div>
                        <dt className="text-xs text-navy2/70">Engagement Type</dt>
                        <dd className="font-semibold text-navy">{project.engagement_type}</dd>
                      </div>
                    </div>
                  )}
                  {project.budget_range && (
                    <div>
                      <dt className="text-xs text-navy2/70">Budget Range</dt>
                      <dd className="font-semibold text-navy">{project.budget_range}</dd>
                    </div>
                  )}
                  {deadlineFormatted && (
                    <div className="flex items-start gap-2.5">
                      <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
                      <div>
                        <dt className="text-xs text-navy2/70">Application Deadline</dt>
                        <dd className="font-semibold text-navy">
                          {deadlineFormatted}
                          <span className="ml-2 text-xs font-medium text-navy2/75">
                            ({deadlinePassed ? "Closed" : "Open"})
                          </span>
                        </dd>
                      </div>
                    </div>
                  )}
                  {publishedFormatted && (
                    <div>
                      <dt className="text-xs text-navy2/70">Published</dt>
                      <dd className="text-xs font-medium text-navy">{publishedFormatted}</dd>
                    </div>
                  )}
                </dl>

                {ctaHref && (
                  <div className="mt-6 border-t border-navy/10 pt-5">
                    {ctaHref.startsWith("https://") ? (
                      <a
                        href={ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#D8561A]"
                      >
                        <span>{project.cta_label || "Apply for this project"}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={ctaHref}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#D8561A]"
                      >
                        <span>{project.cta_label || "Apply for this project"}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
