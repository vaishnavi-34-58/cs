"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Quote, Star } from "lucide-react";
import type { ApiPaginationMeta } from "@/lib/api";
import {
  getCaseStudies,
  resolveCaseStudyClientDisplay,
  type CaseStudyPublicOut,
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

export function CaseStudiesExplorer({
  initialItems,
  initialMeta,
  initialError,
}: {
  initialItems: CaseStudyPublicOut[];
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
  } = useSiteListQuery<CaseStudyPublicOut>({
    initialItems,
    initialMeta,
    initialError,
    pageSize: 12,
    fetcher: (params, signal) =>
      getCaseStudies(params, { revalidate: false, signal }),
  });

  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [knownCategories, setKnownCategories] = useState<string[]>(() =>
    Array.from(
      new Set(
        initialItems
          .map((item) => item.category)
          .filter((v): v is string => Boolean(v && v.trim()))
      )
    )
  );

  useEffect(() => {
    setKnownCategories((prev) => {
      const merged = new Set(prev);
      for (const item of items) {
        if (item.category?.trim()) merged.add(item.category.trim());
      }
      return Array.from(merged);
    });
  }, [items]);

  const industries = useMemo(
    () =>
      Array.from(
        new Set(
          items
            .map((item) => item.industry)
            .filter((v): v is string => Boolean(v && v.trim()))
        )
      ),
    [items]
  );

  const visibleItems = useMemo(
    () =>
      selectedIndustry
        ? items.filter((item) => item.industry?.trim() === selectedIndustry)
        : items,
    [items, selectedIndustry]
  );

  const combinedFiltersActive = hasActiveFilters || Boolean(selectedIndustry);

  const handleClearAll = () => {
    setSelectedIndustry("");
    clearFilters();
  };

  return (
    <div className="space-y-6">
      <SiteListControls
        searchValue={q}
        onSearchChange={updateSearch}
        searchPlaceholder="Search case studies by title, challenge, outcome, or tag…"
        categories={knownCategories}
        selectedCategory={category}
        onCategoryChange={updateCategory}
        featuredOnly={featuredOnly}
        onFeaturedToggle={updateFeaturedOnly}
        totalCount={selectedIndustry ? visibleItems.length : meta.total}
      />

      {industries.length > 0 && (
        <div
          role="group"
          aria-label="Filter by industry"
          className="flex flex-wrap items-center gap-2"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy2/70">
            Industry:
          </span>
          <button
            type="button"
            onClick={() => setSelectedIndustry("")}
            aria-pressed={!selectedIndustry}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              !selectedIndustry
                ? "bg-navy text-white"
                : "border border-navy/15 bg-white text-navy2 hover:border-navy"
            }`}
          >
            All industries
          </button>
          {industries.map((ind) => {
            const active = selectedIndustry === ind;
            return (
              <button
                key={ind}
                type="button"
                onClick={() => setSelectedIndustry(active ? "" : ind)}
                aria-pressed={active}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#D8561A] text-white"
                    : "border border-navy/15 bg-white text-navy2 hover:border-navy"
                }`}
              >
                {ind}
              </button>
            );
          })}
        </div>
      )}

      {error && <SiteErrorState message={error} onRetry={retry} />}

      {loading ? (
        <SiteLoadingCards count={3} />
      ) : visibleItems.length === 0 ? (
        <SiteEmptyState
          title={
            combinedFiltersActive
              ? "No matching case studies found"
              : "No published case studies yet"
          }
          description={
            combinedFiltersActive
              ? "Try adjusting your search query, category, or industry filter."
              : "Approved project delivery case studies will appear here once finalized and cleared for public release."
          }
          hasActiveFilters={combinedFiltersActive}
          onClearFilters={handleClearAll}
          actionHref="/services"
          actionLabel="Explore IT & Non-IT Solutions"
        />
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((cs) => {
              const clientDisplay = resolveCaseStudyClientDisplay(cs);
              return (
                <article
                  key={cs.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-navy/12 bg-white shadow-xs transition-all duration-200 hover:border-navy/35 hover:shadow-md"
                >
                  {cs.cover_image_url && (
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-navy/10 bg-[#F4F5F7]">
                      <SafeMediaImage
                        src={cs.cover_image_url}
                        alt={cs.title}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {cs.category && (
                            <span className="rounded-full bg-[#FAF8F4] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-navy">
                              {cs.category}
                            </span>
                          )}
                          {cs.industry && (
                            <span className="rounded-full border border-navy/10 px-2.5 py-0.5 text-[11px] font-medium text-navy2">
                              {cs.industry}
                            </span>
                          )}
                        </div>
                        {cs.is_featured && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-orange/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#C24018]">
                            <Star className="h-3 w-3" aria-hidden="true" />
                            <span>Featured</span>
                          </span>
                        )}
                      </div>

                      <h2 className="mt-3.5 font-heading text-lg font-bold leading-snug text-navy sm:text-xl">
                        <Link
                          href={`/case-studies/${encodeURIComponent(cs.slug)}`}
                          className="transition-colors hover:text-[#D8561A]"
                        >
                          {cs.title}
                        </Link>
                      </h2>

                      {cs.subtitle && (
                        <p className="mt-1 text-xs font-semibold text-navy2/75">
                          {cs.subtitle}
                        </p>
                      )}

                      <p className="mt-2 text-xs font-medium text-navy2/70">
                        {clientDisplay
                          ? `Client: ${clientDisplay}`
                          : "Confidential Client Engagement"}
                      </p>

                      {(cs.summary || cs.outcome) && (
                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-navy2/85">
                          {cs.summary || cs.outcome}
                        </p>
                      )}

                      {cs.metrics.length > 0 && (
                        <dl className="mt-4 grid grid-cols-2 gap-2.5 border-t border-navy/10 pt-3.5">
                          {cs.metrics.slice(0, 2).map((metric, idx) => {
                            const entry = Object.entries(metric)[0];
                            if (!entry) return null;
                            return (
                              <div key={idx} className="rounded-lg bg-[#FAFBFD] p-2.5">
                                <dt className="text-[10px] font-semibold uppercase tracking-wider text-navy2/70">
                                  {entry[0]}
                                </dt>
                                <dd className="mt-0.5 font-heading text-sm font-bold text-navy">
                                  {entry[1]}
                                </dd>
                              </div>
                            );
                          })}
                        </dl>
                      )}

                      {cs.testimonial_quote && (
                        <blockquote className="mt-4 border-l-2 border-orange pl-3 text-xs italic leading-relaxed text-navy2/85">
                          <Quote className="mb-1 h-3.5 w-3.5 text-[#D8561A]" aria-hidden="true" />
                          <p className="line-clamp-2">&ldquo;{cs.testimonial_quote}&rdquo;</p>
                        </blockquote>
                      )}

                      {cs.tags.length > 0 && (
                        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Case study tags">
                          {cs.tags.slice(0, 4).map((tag) => (
                            <li
                              key={tag}
                              className="rounded border border-navy/10 bg-[#FAFBFD] px-2 py-0.5 text-[11px] font-medium text-navy2"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-5 border-t border-navy/10 pt-4">
                      <Link
                        href={`/case-studies/${encodeURIComponent(cs.slug)}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-[#D8561A]"
                      >
                        <span>Read full case study</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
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
