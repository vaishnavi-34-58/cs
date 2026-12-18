"use client";

import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import type { ApiPaginationMeta } from "@/lib/api";
import {
  getCertifications,
  type CertificationPublicOut,
} from "@/lib/site-sections";
import {
  CertificateLightboxModal,
  StaggeredCertificateShowcaseGrid,
} from "./CertificateShowcaseModal";
import {
  SiteEmptyState,
  SiteErrorState,
  SiteLoadingCards,
  SitePaginationControls,
} from "./SiteSectionPrimitives";
import { useSiteListQuery } from "./useSiteListQuery";

export function CertificationsExplorer({
  initialItems,
  initialMeta,
  initialError,
}: {
  initialItems: CertificationPublicOut[];
  initialMeta?: ApiPaginationMeta | null;
  initialError?: string | null;
}) {
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificationPublicOut | null>(null);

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
  } = useSiteListQuery<CertificationPublicOut>({
    initialItems,
    initialMeta,
    initialError,
    pageSize: 12,
    fetcher: (params, signal) =>
      getCertifications(params, { revalidate: false, signal }),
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

  const resultLabel = `${meta.total} ${
    meta.total === 1 ? "certification" : "certifications"
  }`;

  return (
    <div className="space-y-6">
      {/* Compact inline filter and search controls */}
      <div className="flex flex-col gap-3 border-b border-navy/10 pb-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Filter by category"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              onClick={() => updateCategory("")}
              aria-pressed={!category}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                !category
                  ? "bg-navy text-white"
                  : "border border-navy/15 bg-white text-navy2 hover:border-navy hover:text-navy"
              }`}
            >
              All
            </button>
            {knownCategories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => updateCategory(active ? "" : cat)}
                  aria-pressed={active}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#D8561A] text-white"
                      : "border border-navy/15 bg-white text-navy2 hover:border-navy hover:text-navy"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <span className="ml-1 text-xs font-medium text-navy2/70 tabular-nums">
            {resultLabel}
          </span>
        </div>

        <div className="relative w-full md:w-64 lg:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-navy2/50"
            aria-hidden="true"
          />
          <input
            type="search"
            value={q}
            onChange={(event) => updateSearch(event.target.value)}
            placeholder="Search certifications…"
            aria-label="Search certifications"
            className="h-9 w-full rounded-lg border border-navy/15 bg-[#FAFBFD] pr-8 pl-8 text-xs text-navy placeholder:text-navy2/50 focus:border-navy focus:bg-white focus:outline-none"
          />
          {q && (
            <button
              type="button"
              onClick={() => updateSearch("")}
              aria-label="Clear search query"
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-navy2/55 hover:text-navy"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {error && <SiteErrorState message={error} onRetry={retry} />}

      {loading ? (
        <SiteLoadingCards count={2} />
      ) : items.length === 0 ? (
        <SiteEmptyState
          title={
            hasActiveFilters
              ? "No matching certifications found"
              : "No published certifications available"
          }
          description={
            hasActiveFilters
              ? "Try clearing your search query or category filter."
              : "Coral Swift publishes verified certification and compliance credentials here only after formal confirmation and issuance."
          }
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearFilters}
          actionHref="/security"
          actionLabel="View Security & Data Handling"
        />
      ) : (
        <>
          <div className="rounded-2xl bg-[#080B2E] px-5 py-10 shadow-[0_24px_60px_rgba(8,11,46,0.12)] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            <StaggeredCertificateShowcaseGrid
              items={items}
              onSelect={setSelectedCertificate}
            />
          </div>

          <SitePaginationControls
            page={page}
            pages={meta.pages}
            total={meta.total}
            onPageChange={setPage}
          />
        </>
      )}

      <CertificateLightboxModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </div>
  );
}
