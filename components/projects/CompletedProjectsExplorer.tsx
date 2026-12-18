"use client";

import { useMemo } from "react";
import type { ApiPaginationMeta, PublicContentItem } from "@/lib/api";
import { resolveProjectVisualSet } from "@/lib/project-media";
import {
  formatPublicDate,
  getCaseStudies,
  type CaseStudyPublicOut,
} from "@/lib/site-sections";
import {
  SiteEmptyState,
  SiteErrorState,
  SiteLoadingCards,
  SitePaginationControls,
} from "@/components/dynamic/SiteSectionPrimitives";
import { useSiteListQuery } from "@/components/dynamic/useSiteListQuery";
import { ProjectListingCard } from "./ProjectListingCard";

export interface CompletedProjectCardRecord {
  key: string;
  slug: string;
  title: string;
  industry: string | null;
  category: string | null;
  tags: string[];
  summary: string;
  searchableText: string[];
  publishedAt: string | null;
  imageSrc: string;
}

export function normalizeCompletedProjects(
  caseStudies: CaseStudyPublicOut[],
  cmsCompleted: PublicContentItem[] = []
): CompletedProjectCardRecord[] {
  const fromCs: CompletedProjectCardRecord[] = caseStudies.map((item) => ({
    key: `cs-${item.id}`,
    slug: item.slug,
    title: item.title,
    industry: item.industry?.trim() || null,
    category: item.category?.trim() || null,
    tags: item.tags.map((t) => t.trim()).filter(Boolean),
    summary: item.summary || item.outcome || "",
    searchableText: [
      item.title,
      item.subtitle,
      item.summary,
      item.challenge,
      item.solution,
      item.outcome,
      item.industry,
      item.category,
      ...item.tags,
    ].filter((v): v is string => Boolean(v)),
    publishedAt: item.published_at,
    imageSrc: resolveProjectVisualSet({
      slug: item.slug,
      title: item.title,
      category: item.category,
      industry: item.industry,
      primaryImageUrl: item.cover_image_url,
    }).featured,
  }));

  const fromCms: CompletedProjectCardRecord[] = cmsCompleted.map((item) => ({
    key: `cms-${item.slug}`,
    slug: item.slug,
    title: item.title,
    industry: null,
    category: item.category?.trim() || "Completed project",
    tags: [],
    summary: item.summary || "",
    searchableText: [item.title, item.summary, item.category].filter(
      (v): v is string => Boolean(v)
    ),
    publishedAt: item.published_at,
    imageSrc: resolveProjectVisualSet({
      slug: item.slug,
      title: item.title,
      category: item.category,
      primaryImageUrl: item.image_url,
    }).featured,
  }));

  return [...fromCs, ...fromCms];
}

export function CompletedProjectsExplorer({
  initialCaseStudies,
  initialCmsCompleted = [],
  initialMeta,
  initialError,
}: {
  initialCaseStudies: CaseStudyPublicOut[];
  initialCmsCompleted?: PublicContentItem[];
  initialMeta?: ApiPaginationMeta | null;
  initialError?: string | null;
}) {
  const { items, meta, loading, error, page, setPage, retry } =
    useSiteListQuery<CaseStudyPublicOut>({
      initialItems: initialCaseStudies,
      initialMeta,
      initialError,
      pageSize: 24,
      fetcher: (params, signal) =>
        getCaseStudies(
          { ...params, category: "Completed project" },
          { revalidate: false, signal }
        ),
    });

  const allRecords = useMemo(
    () => normalizeCompletedProjects(items, initialCmsCompleted),
    [items, initialCmsCompleted]
  );

  return (
    <div>
      {error && allRecords.length === 0 ? (
        <SiteErrorState message={error} onRetry={retry} />
      ) : loading ? (
        <SiteLoadingCards count={3} />
      ) : allRecords.length === 0 ? (
        <SiteEmptyState
          title="No completed projects published yet"
          description="Completed project records will appear here once published from the backend platform."
          actionHref="/projects"
          actionLabel="Back to Projects"
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {allRecords.map((item) => {
              const publishedDate = formatPublicDate(item.publishedAt);
              return (
                <ProjectListingCard
                  key={item.key}
                  href={`/projects/completed/${encodeURIComponent(item.slug)}`}
                  imageSrc={item.imageSrc}
                  title={item.title}
                  primaryBadge={
                    item.industry || item.category || "Completed project"
                  }
                  statusLabel={publishedDate || "Completed"}
                  statusTone="neutral"
                  summary={item.summary}
                  capabilities={item.tags}
                  ctaLabel="View Project"
                />
              );
            })}
          </div>

          <SitePaginationControls
            page={page}
            pages={meta.pages}
            total={meta.total}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}
