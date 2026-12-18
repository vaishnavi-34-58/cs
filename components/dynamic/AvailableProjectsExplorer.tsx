"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ApiPaginationMeta } from "@/lib/api";
import {
  formatPublicDate,
  getAvailableProjects,
  type AvailableProjectPublicOut,
} from "@/lib/site-sections";
import {
  SafeMediaImage,
  SiteEmptyState,
  SiteErrorState,
  SitePaginationControls,
} from "./SiteSectionPrimitives";
import { useSiteListQuery } from "./useSiteListQuery";

function extractPublishedYear(isoOrDate: string | null | undefined): string | null {
  if (!isoOrDate) return null;
  const d = new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return null;
  return String(d.getUTCFullYear());
}

function EditorialLoadingGrid() {
  return (
    <div
      role="status"
      aria-label="Loading published projects"
      className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8"
    >
      {[0, 1, 2, 3].map((idx) => (
        <div key={idx} className="animate-pulse">
          <div className="aspect-[16/10] w-full rounded-xl border border-navy/10 bg-white/70" />
          <div className="mt-2.5 rounded-xl border border-navy/10 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="h-5 w-28 rounded-full bg-soft" />
              <div className="h-5 w-14 rounded-full bg-soft" />
            </div>
            <div className="mt-4 h-6 w-2/3 rounded bg-soft" />
            <div className="mt-2.5 h-4 w-full rounded bg-soft" />
            <div className="mt-1.5 h-4 w-4/5 rounded bg-soft" />
          </div>
        </div>
      ))}
      <span className="sr-only">Loading published projects…</span>
    </div>
  );
}

export function AvailableProjectsExplorer({
  initialItems,
  initialCategories,
  initialMeta,
  initialError,
}: {
  initialItems: AvailableProjectPublicOut[];
  initialCategories?: string[];
  initialMeta?: ApiPaginationMeta | null;
  initialError?: string | null;
}) {
  const {
    items,
    meta,
    loading,
    error,
    category,
    page,
    hasActiveFilters,
    setPage,
    updateCategory,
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

  const [knownCategories, setKnownCategories] = useState<string[]>(() => {
    if (initialCategories && initialCategories.length > 0) {
      return initialCategories;
    }
    return Array.from(
      new Set(initialItems.map((p) => p.category?.trim()).filter(Boolean) as string[])
    );
  });

  useEffect(() => {
    setKnownCategories((prev) => {
      const merged = new Set(prev);
      for (const item of items) {
        const label = item.category?.trim();
        if (label) merged.add(label);
      }
      return Array.from(merged);
    });
  }, [items]);

  return (
    <div className="space-y-7">
      {knownCategories.length > 0 && (
        <div
          role="group"
          aria-label="Filter projects by category"
          className="-mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible"
        >
          <button
            type="button"
            onClick={() => updateCategory("")}
            aria-pressed={!category}
            className={`shrink-0 rounded px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
              !category
                ? "bg-[#C24018] text-white"
                : "text-navy2/80 hover:bg-white hover:text-navy"
            }`}
          >
            All Projects
          </button>

          {knownCategories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => updateCategory(active ? "" : cat)}
                aria-pressed={active}
                className={`shrink-0 rounded px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? "bg-[#C24018] text-white"
                    : "border border-navy/10 bg-white/75 text-navy2/85 hover:border-navy/30 hover:bg-white hover:text-navy"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {error && <SiteErrorState message={error} onRetry={retry} />}

      {loading ? (
        <EditorialLoadingGrid />
      ) : items.length === 0 ? (
        <SiteEmptyState
          title={
            hasActiveFilters
              ? "No matching projects found"
              : "No published project requirements right now"
          }
          description={
            hasActiveFilters
              ? "No published projects match the selected category right now."
              : "Published project opportunities will appear here once approved and released. Organizations interested in collaborating with CoralSwift may submit an application directly."
          }
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearFilters}
          actionHref="/collaborate/apply"
          actionLabel="Collaboration Application"
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
            {items.map((project) => {
              const publishedYear = extractPublishedYear(project.published_at);
              const publishedFullDate = formatPublicDate(project.published_at);
              const shortSummary = project.summary || project.description;

              return (
                <article key={project.id} className="flex flex-col">
                  <Link
                    href={`/projects/${encodeURIComponent(project.slug)}`}
                    className="group flex flex-1 flex-col rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-navy/10 bg-[#EAECF2]">
                      <SafeMediaImage
                        src={project.image_url}
                        alt={project.title}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
                        containerClassName="bg-[#EAECF2]"
                        fallbackLabel={project.category || "CoralSwift"}
                      />

                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded bg-[#C24018] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100"
                      >
                        [ View Project ]
                      </span>
                    </div>

                    <div className="mt-2.5 flex flex-1 flex-col justify-between rounded-xl border border-navy/10 bg-white p-5 transition-colors duration-200 group-hover:border-navy/25 sm:p-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {project.category && (
                              <span className="rounded-full border border-navy/15 bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.11em] text-navy2">
                                {project.category}
                              </span>
                            )}
                            {project.is_featured && (
                              <span className="rounded-full border border-[#D8561A]/30 bg-[#FFF7F2] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.11em] text-[#C24018]">
                                Featured
                              </span>
                            )}
                          </div>

                          {publishedYear && project.published_at && (
                            <time
                              dateTime={project.published_at}
                              title={publishedFullDate ?? undefined}
                              className="rounded-full border border-navy/15 px-2.5 py-0.5 text-[11px] font-medium tabular-nums text-navy2/75"
                            >
                              {publishedYear}
                            </time>
                          )}
                        </div>

                        <h2 className="mt-3.5 font-heading text-lg font-bold leading-snug tracking-tight text-navy transition-colors duration-200 group-hover:text-[#C24018] sm:text-xl">
                          {project.title}
                        </h2>

                        {shortSummary && (
                          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-navy2/75">
                            {shortSummary}
                          </p>
                        )}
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
