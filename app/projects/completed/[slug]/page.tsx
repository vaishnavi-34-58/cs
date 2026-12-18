import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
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
import { getPublishedCmsItem } from "@/lib/cms";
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
  const [csRes, relatedRes] = await Promise.all([
    getCaseStudyBySlug(params.slug, { revalidate: false }),
    getCaseStudies(
      { category: "Completed project", page: 1, page_size: 4 },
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
  const industry = cs?.industry || "Enterprise Delivery";
  const summary = cs ? cs.subtitle || cs.summary || cs.outcome : cmsFallback!.summary;
  const clientDisplay = cs ? resolveCaseStudyClientDisplay(cs) : null;
  const publishedDate = formatPublicDate(
    cs ? cs.published_at : cmsFallback?.published_at
  );

  const visuals = resolveProjectVisualSet({
    slug: params.slug,
    title,
    category,
    industry: cs?.industry,
    primaryImageUrl: cs ? cs.cover_image_url : cmsFallback?.image_url,
  });

  const metadataItems: DetailMetadataItem[] = [
    { label: "Category", value: category },
    { label: "Industry", value: industry },
    { label: "Delivery Status", value: "Completed" },
    {
      label: clientDisplay ? "Client" : "Published",
      value: clientDisplay || publishedDate || "Delivered",
    },
  ];

  const relatedProjects: RelatedProjectLink[] =
    relatedRes.ok && Array.isArray(relatedRes.data)
      ? relatedRes.data
          .filter((item) => item.slug !== params.slug)
          .slice(0, 3)
          .map((item) => ({
            slug: item.slug,
            title: item.title,
            category: item.industry || item.category || "Completed project",
            summary: item.summary || item.outcome,
            href: `/projects/completed/${encodeURIComponent(item.slug)}`,
            imageSrc: resolveProjectVisualSet({
              slug: item.slug,
              title: item.title,
              category: item.category,
              industry: item.industry,
              primaryImageUrl: item.cover_image_url,
            }).featured,
          }))
      : [];

  return (
    <ProjectDetailEditorialShell
      categoryLabel="Completed Projects"
      categoryHref="/projects/completed"
      title={title}
      intro={summary}
      metadata={metadataItems}
      visuals={visuals}
      relatedHeading="Related Completed Projects"
      relatedProjects={relatedProjects}
      backHref="/projects/completed"
      backLabel="Back to Completed Projects"
      actions={
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/contact?enquiry=Project+Enquiry"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-navy px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#D8561A]"
          >
            <span>Discuss a Similar Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          {cs && (
            <Link
              href={`/case-studies/${encodeURIComponent(cs.slug)}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-navy/25 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy transition-colors hover:border-navy hover:bg-soft"
            >
              <span>View Case Study View</span>
            </Link>
          )}
        </div>
      }
    >
      {/* SECTION 1: Delivery Overview & Scope of Work */}
      <section className="rounded-2xl bg-white p-7 shadow-card sm:p-10 lg:p-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C24018]">
              Project Delivery
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              Overview &amp; Services Delivered
            </h2>

            <dl className="mt-7 space-y-4 border-t border-line pt-6 text-sm">
              <div>
                <dt className="text-xs text-muted">Domain / Industry</dt>
                <dd className="mt-0.5 font-semibold text-navy">{industry}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Services Delivered</dt>
                <dd className="mt-0.5 font-semibold text-navy">{category}</dd>
              </div>
              {publishedDate && (
                <div>
                  <dt className="text-xs text-muted">Record Published</dt>
                  <dd className="mt-0.5 font-medium text-navy">{publishedDate}</dd>
                </div>
              )}
              {cs && cs.tags.length > 0 && (
                <div>
                  <dt className="text-xs text-muted">Deliverables &amp; Focus Areas</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {cs.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-navy/10 bg-[#FAFBFD] px-2.5 py-1 text-xs font-medium text-navy2"
                      >
                        {tag}
                      </span>
                    ))}
                  </dd>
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
                {cs ? cs.summary || cs.outcome : cmsFallback!.body}
              </p>
            </div>

            {cs && (
              <div className="border-t border-line pt-7">
                <h3 className="font-heading text-lg font-bold text-navy">
                  Scope of Work
                </h3>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                  {cs.challenge}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 2: Execution Approach & Supporting Project Gallery */}
      <section className="rounded-2xl bg-white p-7 shadow-card sm:p-10 lg:p-14">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C24018]">
                Delivery Execution
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                Execution Approach &amp; Completion
              </h2>
            </div>

            {cs && (
              <>
                <div>
                  <h3 className="font-heading text-base font-bold text-navy">
                    Execution Approach
                  </h3>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                    {cs.solution}
                  </p>
                </div>

                <div className="border-t border-line pt-5">
                  <h3 className="font-heading text-base font-bold text-navy">
                    Completion Summary
                  </h3>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                    {cs.outcome}
                  </p>
                </div>
              </>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {visuals.gallery.slice(1, 3).map((imgSrc, idx) => (
              <div
                key={`${imgSrc}-${idx}`}
                className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-navy/10 bg-[#EAECF2]"
              >
                <SafeMediaImage
                  src={imgSrc}
                  alt={`${title} supporting view ${idx + 1}`}
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </ProjectDetailEditorialShell>
  );
}
