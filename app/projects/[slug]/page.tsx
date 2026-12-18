import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarClock, CheckCircle2, Clock, Layers, MapPin } from "lucide-react";
import {
  DynamicSectionHeader,
  SafeMediaImage,
  SiteErrorState,
} from "@/components/dynamic/SiteSectionPrimitives";
import {
  ProjectDetailEditorialShell,
  type DetailMetadataItem,
  type RelatedProjectLink,
} from "@/components/projects/ProjectDetailEditorialShell";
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
      ? "Application Window Closed"
      : "Open for Applications"
    : "Open for Engagement";

  const metadataItems: DetailMetadataItem[] = [
    { label: "Category", value: project.category || "Available Project" },
    { label: "Status", value: availabilityStatus },
    {
      label: project.location ? "Location" : "Engagement",
      value: project.location || project.engagement_type || "Coordinated Delivery",
    },
    {
      label: project.timeline ? "Timeline" : "Published",
      value: project.timeline || publishedFormatted || "Active",
    },
  ];

  const expressInterestHref =
    ctaHref && ctaHref.startsWith("/collaborate")
      ? ctaHref
      : `/collaborate/apply?project=${encodeURIComponent(project.slug)}`;

  const relatedProjects: RelatedProjectLink[] =
    relatedRes.ok && Array.isArray(relatedRes.data)
      ? relatedRes.data
          .filter((item) => item.slug !== project.slug)
          .slice(0, 3)
          .map((item) => ({
            slug: item.slug,
            title: item.title,
            category: item.category || "Available Project",
            summary: item.summary || item.description,
            href: `/projects/${encodeURIComponent(item.slug)}`,
            imageSrc: resolveProjectVisualSet({
              slug: item.slug,
              title: item.title,
              category: item.category,
              primaryImageUrl: item.image_url,
            }).featured,
          }))
      : [];

  return (
    <ProjectDetailEditorialShell
      categoryLabel="Available Projects"
      categoryHref="/projects?tab=available"
      title={project.title}
      intro={project.summary || project.description}
      metadata={metadataItems}
      visuals={visuals}
      relatedHeading="More Available Projects"
      relatedProjects={relatedProjects}
      backHref="/projects?tab=available"
      backLabel="Back to Available Projects"
      actions={
        <div className="flex flex-wrap items-center gap-3">
          {!deadlinePassed && (
            <Link
              href={expressInterestHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-navy px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#D8561A]"
            >
              <span>Express Interest</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
          <Link
            href="/contact?enquiry=Project+Enquiry"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-navy/25 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy transition-colors hover:border-navy hover:bg-soft"
          >
            <span>Contact Coral Swift</span>
          </Link>
          {ctaHref &&
            ctaHref !== expressInterestHref &&
            (ctaHref.startsWith("https://") ? (
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-3 text-xs font-semibold text-[#C24018] underline underline-offset-4 hover:text-navy"
              >
                <span>{project.cta_label || "View Service Context"}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href={ctaHref}
                className="inline-flex min-h-[44px] items-center gap-1.5 px-3 text-xs font-semibold text-[#C24018] underline underline-offset-4 hover:text-navy"
              >
                <span>{project.cta_label || "View Service Context"}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ))}
        </div>
      }
    >
      {/* SECTION 1: Project Overview & Business Requirements */}
      <section className="rounded-2xl bg-white p-7 shadow-card sm:p-10 lg:p-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C24018]">
              Opportunity Overview
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              Project Overview &amp; Engagement Details
            </h2>

            <dl className="mt-7 space-y-4 border-t border-line pt-6 text-sm">
              {project.location && (
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-muted">Location</dt>
                    <dd className="font-semibold text-navy">{project.location}</dd>
                  </div>
                </div>
              )}
              {project.timeline && (
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-muted">Expected Timeline</dt>
                    <dd className="font-semibold text-navy">{project.timeline}</dd>
                  </div>
                </div>
              )}
              {project.engagement_type && (
                <div className="flex items-start gap-3">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-muted">Engagement Model</dt>
                    <dd className="font-semibold text-navy">{project.engagement_type}</dd>
                  </div>
                </div>
              )}
              {project.budget_range && (
                <div>
                  <dt className="text-xs text-muted">Indicative Budget Range</dt>
                  <dd className="mt-0.5 font-semibold text-navy">{project.budget_range}</dd>
                </div>
              )}
              {deadlineFormatted && (
                <div className="flex items-start gap-3">
                  <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-muted">Application Deadline</dt>
                    <dd className="font-semibold text-navy">{deadlineFormatted}</dd>
                  </div>
                </div>
              )}
              {publishedFormatted && (
                <div>
                  <dt className="text-xs text-muted">Published</dt>
                  <dd className="mt-0.5 font-medium text-navy">{publishedFormatted}</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <div>
              <h3 className="font-heading text-lg font-bold text-navy">
                Project Overview
              </h3>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                {project.description}
              </p>
            </div>

            {project.scope && (
              <div className="border-t border-line pt-7">
                <h3 className="font-heading text-lg font-bold text-navy">
                  Business Requirements
                </h3>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                  {project.scope}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 2: Capabilities Involved & Asymmetric Editorial Visual */}
      <section className="grid items-center gap-8 rounded-2xl bg-white p-7 shadow-card sm:p-10 lg:grid-cols-12 lg:p-14">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-navy/10 bg-[#EAECF2] lg:col-span-6">
          <SafeMediaImage
            src={visuals.gallery[1] ?? visuals.featured}
            alt={`${project.title} capability focus`}
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="lg:col-span-6 lg:pl-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C24018]">
            Delivery Readiness
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            Required Capabilities
          </h2>

          {project.required_capabilities.length > 0 ? (
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.required_capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 rounded-lg border border-navy/10 bg-[#FAFBFD] px-4 py-3 text-sm font-medium text-navy"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]"
                    aria-hidden="true"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm leading-relaxed text-navy2/85">
              Specific capability thresholds and team composition details are
              confirmed with interested delivery organizations during formal
              scoping.
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-line pt-6">
            {!deadlinePassed && (
              <Link
                href={expressInterestHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-navy px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#D8561A]"
              >
                <span>Express Interest</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            <Link
              href="/contact?enquiry=Project+Enquiry"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-navy/25 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy transition-colors hover:border-navy hover:bg-soft"
            >
              <span>Contact Coral Swift</span>
            </Link>
          </div>
        </div>
      </section>
    </ProjectDetailEditorialShell>
  );
}
