"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Calendar, CheckCircle2 } from "lucide-react";
import type { ApiPaginationMeta } from "@/lib/api";
import {
  formatPublicDate,
  getSecurityItems,
  type SecurityHandlingPublicOut,
} from "@/lib/site-sections";
import {
  DynamicIcon,
  SiteEmptyState,
  SiteErrorState,
  SiteListControls,
  SiteLoadingCards,
  SitePaginationControls,
} from "./SiteSectionPrimitives";
import { useSiteListQuery } from "./useSiteListQuery";

export function SecurityHandlingExplorer({
  initialItems,
  initialMeta,
  initialError,
}: {
  initialItems: SecurityHandlingPublicOut[];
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
    page,
    hasActiveFilters,
    setPage,
    updateSearch,
    updateCategory,
    clearFilters,
    retry,
  } = useSiteListQuery<SecurityHandlingPublicOut>({
    initialItems,
    initialMeta,
    initialError,
    pageSize: 12,
    fetcher: (params, signal) =>
      getSecurityItems(params, { revalidate: false, signal }),
  });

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

  return (
    <div className="space-y-6">
      <SiteListControls
        searchValue={q}
        onSearchChange={updateSearch}
        searchPlaceholder="Search security controls, frameworks, or topics…"
        categories={knownCategories}
        selectedCategory={category}
        onCategoryChange={updateCategory}
        totalCount={meta.total}
      />

      {error && <SiteErrorState message={error} onRetry={retry} />}

      {loading ? (
        <SiteLoadingCards count={3} />
      ) : items.length === 0 ? (
        <SiteEmptyState
          title={
            hasActiveFilters
              ? "No matching security documentation found"
              : "No published security & data-handling notices"
          }
          description={
            hasActiveFilters
              ? "Try clearing your search query or category filter."
              : "Published operational security controls and data-handling policies will appear here once formally reviewed and released."
          }
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearFilters}
          actionHref="/data-protection"
          actionLabel="View Data Protection Notice"
        />
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => {
              const reviewedDate = formatPublicDate(item.last_reviewed_at);
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-navy/12 bg-white p-6 shadow-xs transition-all duration-200 hover:border-navy/35 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange/10 text-[#D8561A]">
                        <DynamicIcon name={item.icon} fallback="lock" className="h-5 w-5" />
                      </div>
                      {item.category && (
                        <span className="rounded-full bg-[#FAF8F4] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-navy">
                          {item.category}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-4 font-heading text-lg font-bold leading-snug text-navy">
                      <Link
                        href={`/security/${encodeURIComponent(item.slug)}`}
                        className="transition-colors hover:text-[#D8561A]"
                      >
                        {item.title}
                      </Link>
                    </h2>

                    {(item.summary || item.description) && (
                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-navy2/85">
                        {item.summary || item.description}
                      </p>
                    )}

                    {item.controls.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-t border-navy/10 pt-3.5 text-xs text-navy2/85">
                        {item.controls.slice(0, 3).map((ctrl) => (
                          <li key={ctrl} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D8561A]"
                              aria-hidden="true"
                            />
                            <span>{ctrl}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {item.compliance_frameworks.length > 0 && (
                      <ul
                        aria-label="Compliance frameworks"
                        className="mt-4 flex flex-wrap gap-1.5"
                      >
                        {item.compliance_frameworks.map((fw) => (
                          <li
                            key={fw}
                            className="rounded-md border border-navy/15 bg-[#FAFBFD] px-2 py-0.5 font-mono text-[11px] font-semibold text-navy"
                          >
                            {fw}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-navy/10 pt-4">
                    <Link
                      href={`/security/${encodeURIComponent(item.slug)}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-[#D8561A]"
                    >
                      <span>View details</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {reviewedDate && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-navy2/70">
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        <span>Reviewed {reviewedDate}</span>
                      </span>
                    )}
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
