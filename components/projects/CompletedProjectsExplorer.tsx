"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { ApiPaginationMeta, PublicContentItem } from "@/lib/api";
import { resolveProjectVisualSet } from "@/lib/project-media";
import {
  formatPublicDate,
  getCaseStudies,
  type CaseStudyPublicOut,
} from "@/lib/site-sections";
import {
  SafeMediaImage,
  SiteEmptyState,
  SiteErrorState,
  SiteLoadingCards,
  SitePaginationControls,
} from "@/components/dynamic/SiteSectionPrimitives";
import { useSiteListQuery } from "@/components/dynamic/useSiteListQuery";
import {
  collectUniqueFilterOptions,
  matchesSearchFragments,
  ProjectAttributeFilterBar,
  type DynamicSelectFilter,
} from "./ProjectAttributeFilterBar";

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
  const {
    items,
    meta,
    loading,
    error,
    q,
    page,
    setPage,
    updateSearch,
    clearFilters: clearServerFilters,
    retry,
  } = useSiteListQuery<CaseStudyPublicOut>({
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

  const [localSearch, setLocalSearch] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  const isMultiPage = meta.pages > 1 || page > 1;
  const activeSearchQuery = isMultiPage ? q : localSearch;

  const handleSearchChange = (value: string) => {
    setLocalSearch(value);
    if (isMultiPage || q) {
      updateSearch(value);
    }
  };

  // Track complete option lists seen from initial full page so dropdowns keep available choices
  const [knownIndustries, setKnownIndustries] = useState<string[]>(() =>
    collectUniqueFilterOptions(initialCaseStudies.map((i) => i.industry))
  );
  const [knownCategories, setKnownCategories] = useState<string[]>(() =>
    collectUniqueFilterOptions([
      ...initialCaseStudies.map((i) => i.category),
      ...initialCmsCompleted.map((i) => i.category),
    ])
  );
  const [knownTags, setKnownTags] = useState<string[]>(() =>
    collectUniqueFilterOptions(initialCaseStudies.flatMap((i) => i.tags))
  );

  useEffect(() => {
    setKnownIndustries((prev) =>
      collectUniqueFilterOptions([...prev, ...items.map((i) => i.industry)])
    );
    setKnownCategories((prev) =>
      collectUniqueFilterOptions([...prev, ...items.map((i) => i.category)])
    );
    setKnownTags((prev) =>
      collectUniqueFilterOptions([...prev, ...items.flatMap((i) => i.tags)])
    );
  }, [items]);

  const allRecords = useMemo(
    () => normalizeCompletedProjects(items, initialCmsCompleted),
    [items, initialCmsCompleted]
  );

  const filteredRecords = useMemo(
    () =>
      allRecords.filter((rec) => {
        if (selectedIndustry && rec.industry !== selectedIndustry) return false;
        if (selectedCategory && rec.category !== selectedCategory) return false;
        if (selectedTag && !rec.tags.includes(selectedTag)) return false;
        if (!matchesSearchFragments(activeSearchQuery, rec.searchableText)) {
          return false;
        }
        return true;
      }),
    [allRecords, selectedIndustry, selectedCategory, selectedTag, activeSearchQuery]
  );

  const hasActiveFilters = Boolean(
    activeSearchQuery.trim() ||
      selectedIndustry ||
      selectedCategory ||
      selectedTag
  );

  const handleClearFilters = () => {
    setLocalSearch("");
    setSelectedIndustry("");
    setSelectedCategory("");
    setSelectedTag("");
    if (q || page > 1) {
      clearServerFilters();
    }
  };

  const filters: DynamicSelectFilter[] = [
    {
      id: "completed-filter-industry",
      label: "Industry",
      allLabel: "All Industries",
      value: selectedIndustry,
      options: knownIndustries,
      onChange: setSelectedIndustry,
    },
    {
      id: "completed-filter-category",
      label: "Category",
      allLabel: "All Categories",
      value: selectedCategory,
      options: knownCategories,
      onChange: setSelectedCategory,
    },
    {
      id: "completed-filter-technology",
      label: "Technologies / Tags",
      allLabel: "All Technologies",
      value: selectedTag,
      options: knownTags,
      onChange: setSelectedTag,
    },
  ];

  return (
    <div className="space-y-7">
      {(allRecords.length > 0 || hasActiveFilters) && (
        <ProjectAttributeFilterBar
          searchValue={activeSearchQuery}
          onSearchChange={handleSearchChange}
          searchPlaceholder="Search completed projects by title, description, industry, or tag…"
          searchAriaLabel="Search completed projects"
          filters={filters}
          totalCount={allRecords.length}
          filteredCount={filteredRecords.length}
          itemNoun="completed projects"
          hasActiveFilters={hasActiveFilters}
          onClearFilters={handleClearFilters}
          variant="soft"
        />
      )}

      {error && filteredRecords.length === 0 ? (
        <SiteErrorState message={error} onRetry={retry} />
      ) : loading ? (
        <SiteLoadingCards count={3} />
      ) : filteredRecords.length === 0 ? (
        <SiteEmptyState
          title={
            hasActiveFilters
              ? "No matching completed projects found"
              : "No completed projects published yet"
          }
          description={
            hasActiveFilters
              ? "Try adjusting your industry, category, or search criteria."
              : "Completed project records will appear here once published from the backend platform."
          }
          hasActiveFilters={hasActiveFilters}
          onClearFilters={handleClearFilters}
          actionHref="/projects"
          actionLabel="Back to Projects"
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {filteredRecords.map((item) => {
              const publishedDate = formatPublicDate(item.publishedAt);
              const badgeLabel =
                item.industry || item.category || "Completed project";

              return (
                <article key={item.key} className="flex flex-col">
                  <Link
                    href={`/projects/completed/${encodeURIComponent(item.slug)}`}
                    className="group flex flex-1 flex-col rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-navy/10 bg-[#EAECF2]">
                      <SafeMediaImage
                        src={item.imageSrc}
                        alt={item.title}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="mt-2.5 flex flex-1 flex-col justify-between rounded-xl border border-navy/10 bg-white p-5 transition-colors duration-200 group-hover:border-navy/25 sm:p-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full border border-navy/15 bg-[#FAFBFD] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.11em] text-navy2">
                            {badgeLabel}
                          </span>
                          {publishedDate && item.publishedAt && (
                            <time
                              dateTime={item.publishedAt}
                              className="rounded-full border border-navy/15 px-2.5 py-0.5 text-[11px] font-medium tabular-nums text-navy2/75"
                            >
                              {publishedDate}
                            </time>
                          )}
                        </div>

                        <h2 className="mt-3.5 font-heading text-lg font-bold leading-snug tracking-tight text-navy transition-colors duration-200 group-hover:text-[#C24018] sm:text-xl">
                          {item.title}
                        </h2>

                        {item.summary && (
                          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-navy2/75">
                            {item.summary}
                          </p>
                        )}
                      </div>

                      <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-navy group-hover:text-[#C24018]">
                        <span>View project details</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                    </div>
                  </Link>
                </article>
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
