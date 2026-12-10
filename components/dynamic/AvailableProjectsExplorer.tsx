"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarClock,
  Clock,
  Layers,
  MapPin,
  Star,
} from "lucide-react";
import type { ApiPaginationMeta } from "@/lib/api";
import {
  formatPublicDate,
  getAvailableProjects,
  resolveSafeLinkUrl,
  type AvailableProjectPublicOut,
} from "@/lib/site-sections";
import {
  SafeMediaImage,
  SiteEmptyState,
  SiteErrorState,
  SiteListControls,
  SiteLoadingCards,
  SitePaginationControls,
} from "./SiteSectionPrimitives";
import { useSiteListQuery } from "./useSiteListQuery";

function getDeadlineStatusLabel(deadlineIso: string | null): string | null {
  if (!deadlineIso) return null;
  const deadline = new Date(deadlineIso);
  if (Number.isNaN(deadline.getTime())) return null;
  return deadline.getTime() < Date.now()
    ? "Application window closed"
    : "Open for applications";
}

export function AvailableProjectsExplorer({
  initialItems,
  initialMeta,
  initialError,
}: {
  initialItems: AvailableProjectPublicOut[];
  initialMeta?: ApiPaginationMeta | null;
  initialError?: string | null;
}) {
  const {
    items,
    meta,
    loading,
    error,
    q,
    category,
    featuredOnly,
    page,
    hasActiveFilters,
    setPage,
    updateSearch,
    updateCategory,
    updateFeaturedOnly,
    clearFilters,
    retry,
  } = useSiteListQuery<AvailableProjectPublicOut>({
    initialItems,
    initialMeta,
    initialError,
    pageSize: 12,
    fetcher: (params, signal) =>
      getAvailableProjects(params, { revalidate: false, signal }),
  });

  const [knownCategories, setKnownCategories] = useState<string[]>(() =>
    Array.from(new Set(initialItems.map((p) => p.category).filter(Boolean)))
  );

  useEffect(() => {
    setKnownCategories((prev) => {
      const merged = new Set(prev);
      for (const item of items) {
        if (item.category) merged.add(item.category);
      }
      return Array.from(merged);
    });
  }, [items]);

  return (
    <div className="space-y-6">
      <SiteListControls
        searchValue={q}
        onSearchChange={updateSearch}
        searchPlaceholder="Search available projects by title, scope, or capability…"
        categories={knownCategories}
        selectedCategory={category}
        onCategoryChange={updateCategory}
        featuredOnly={featuredOnly}
        onFeaturedToggle={updateFeaturedOnly}
        totalCount={meta.total}
      />

      {error && <SiteErrorState message={error} onRetry={retry} />}

      {loading ? (
        <SiteLoadingCards count={3} />
      ) : items.length === 0 ? (
        <SiteEmptyState
          title={
            hasActiveFilters
              ? "No matching projects found"
              : "No published project requirements right now"
          }
          description={
            hasActiveFilters
              ? "Try adjusting your search query, category filter, or featured selection."
              : "Published client project briefs will appear here once approved and released. Organizations interested in delivery collaboration may submit an application or contact Coral Swift directly."
          }
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearFilters}
          actionHref="/collaborate/apply"
          actionLabel="Collaboration Application"
        />
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((project) => {
              const deadlineFormatted = formatPublicDate(project.application_deadline);
              const statusLabel = getDeadlineStatusLabel(project.application_deadline);
              const ctaHref = resolveSafeLinkUrl(project.cta_url);

              return (
                <article
                  key={project.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-navy/12 bg-white shadow-xs transition-all duration-200 hover:border-navy/35 hover:shadow-md"
                >
                  {project.image_url && (
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-navy/10 bg-[#F4F5F7]">
                      <SafeMediaImage
                        src={project.image_url}
                        alt={project.title}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-[#FAF8F4] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-navy">
                          {project.category}
                        </span>
                        {project.is_featured && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-orange/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#C24018]">
                            <Star className="h-3 w-3" aria-hidden="true" />
                            <span>Featured</span>
                          </span>
                        )}
                      </div>

                      <h2 className="mt-3.5 font-heading text-lg font-bold leading-snug text-navy sm:text-xl">
                        <Link
                          href={`/projects/${encodeURIComponent(project.slug)}`}
                          className="transition-colors hover:text-[#D8561A]"
                        >
                          {project.title}
                        </Link>
                      </h2>

                      {(project.summary || project.description) && (
                        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-navy2/85">
                          {project.summary || project.description}
                        </p>
                      )}

                      <dl className="mt-4 space-y-1.5 border-t border-navy/10 pt-3.5 text-xs text-navy2/80">
                        {project.location && (
                          <div className="flex items-center gap-2">
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D8561A]" aria-hidden="true" />
                            <dt className="sr-only">Location</dt>
                            <dd>{project.location}</dd>
                          </div>
                        )}
                        {project.timeline && (
                          <div className="flex items-center gap-2">
                            <Clock className="h-3.5 w-3.5 shrink-0 text-[#D8561A]" aria-hidden="true" />
                            <dt className="sr-only">Timeline</dt>
                            <dd>{project.timeline}</dd>
                          </div>
                        )}
                        {project.engagement_type && (
                          <div className="flex items-center gap-2">
                            <Layers className="h-3.5 w-3.5 shrink-0 text-[#D8561A]" aria-hidden="true" />
                            <dt className="sr-only">Engagement Type</dt>
                            <dd>{project.engagement_type}</dd>
                          </div>
                        )}
                        {project.budget_range && (
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-navy">Budget:</span>
                            <dd>{project.budget_range}</dd>
                          </div>
                        )}
                        {deadlineFormatted && (
                          <div className="flex items-center gap-2">
                            <CalendarClock className="h-3.5 w-3.5 shrink-0 text-[#D8561A]" aria-hidden="true" />
                            <dt className="sr-only">Application Deadline</dt>
                            <dd>
                              Deadline: {deadlineFormatted}
                              {statusLabel ? ` · ${statusLabel}` : ""}
                            </dd>
                          </div>
                        )}
                      </dl>

                      {project.required_capabilities.length > 0 && (
                        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Required capabilities">
                          {project.required_capabilities.slice(0, 4).map((cap) => (
                            <li
                              key={cap}
                              className="rounded-md border border-navy/10 bg-[#FAFBFD] px-2 py-0.5 text-[11px] font-medium text-navy2"
                            >
                              {cap}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-4">
                      <Link
                        href={`/projects/${encodeURIComponent(project.slug)}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-[#D8561A]"
                      >
                        <span>View details</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>

                      {ctaHref && (
                        ctaHref.startsWith("https://") ? (
                          <a
                            href={ctaHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#D8561A]"
                          >
                            <span>{project.cta_label || "Apply"}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            href={ctaHref}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#D8561A]"
                          >
                            <span>{project.cta_label || "Apply"}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        )
                      )}
                    </div>
                  </div>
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
