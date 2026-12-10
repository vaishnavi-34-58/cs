"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { ApiPaginationMeta } from "@/lib/api";
import {
  formatPublicDate,
  getCertifications,
  resolveSafeLinkUrl,
  type CertificationPublicOut,
} from "@/lib/site-sections";
import {
  DynamicIcon,
  SafeMediaImage,
  SiteEmptyState,
  SiteErrorState,
  SiteListControls,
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

  return (
    <div className="space-y-6">
      <SiteListControls
        searchValue={q}
        onSearchChange={updateSearch}
        searchPlaceholder="Search certifications by name, code, or issuing body…"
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
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((cert) => {
              const issued = formatPublicDate(cert.issued_date);
              const validUntil = formatPublicDate(cert.valid_until);
              const verifyHref = resolveSafeLinkUrl(cert.verification_url);

              return (
                <article
                  key={cert.id}
                  className="flex flex-col justify-between rounded-xl border border-navy/12 bg-white p-6 shadow-xs transition-all duration-200 hover:border-navy/35 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      {cert.badge_image_url ? (
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-navy/10 bg-[#FAFBFD]">
                          <SafeMediaImage
                            src={cert.badge_image_url}
                            alt={`${cert.name} credential badge`}
                            className="object-contain p-1.5"
                            sizes="56px"
                          />
                        </div>
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange/10 text-[#D8561A]">
                          <DynamicIcon fallback="award" className="h-6 w-6" />
                        </div>
                      )}

                      <div className="flex flex-wrap justify-end gap-1.5">
                        {cert.code && (
                          <span className="rounded-md bg-navy px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
                            {cert.code}
                          </span>
                        )}
                        {cert.category && (
                          <span className="rounded-full bg-[#FAF8F4] px-2.5 py-1 text-[11px] font-semibold text-navy2">
                            {cert.category}
                          </span>
                        )}
                      </div>
                    </div>

                    <h2 className="mt-4 font-heading text-lg font-bold leading-snug text-navy">
                      <Link
                        href={`/certifications/${encodeURIComponent(cert.slug)}`}
                        className="transition-colors hover:text-[#D8561A]"
                      >
                        {cert.name}
                      </Link>
                    </h2>

                    <p className="mt-1 text-xs font-semibold text-navy2/75">
                      Issued by {cert.issuing_body}
                    </p>

                    {(cert.summary || cert.description) && (
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-navy2/85">
                        {cert.summary || cert.description}
                      </p>
                    )}

                    <dl className="mt-4 space-y-1.5 border-t border-navy/10 pt-3.5 text-xs text-navy2/80">
                      {cert.certificate_number && (
                        <div className="flex items-center justify-between gap-2">
                          <dt className="text-navy2/65">Certificate No.</dt>
                          <dd className="font-mono font-semibold text-navy">
                            {cert.certificate_number}
                          </dd>
                        </div>
                      )}
                      {issued && (
                        <div className="flex items-center justify-between gap-2">
                          <dt className="text-navy2/65">Issued</dt>
                          <dd>{issued}</dd>
                        </div>
                      )}
                      {validUntil && (
                        <div className="flex items-center justify-between gap-2">
                          <dt className="text-navy2/65">Valid Until</dt>
                          <dd>{validUntil}</dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-4">
                    <Link
                      href={`/certifications/${encodeURIComponent(cert.slug)}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-[#D8561A]"
                    >
                      <span>View details</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {verifyHref && (
                      <a
                        href={verifyHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D8561A] transition-colors hover:text-navy"
                      >
                        <span>Verify credential</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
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
