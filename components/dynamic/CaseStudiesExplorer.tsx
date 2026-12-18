"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ApiPaginationMeta } from "@/lib/api";
import {
  getCaseStudies,
  type CaseStudyPublicOut,
} from "@/lib/site-sections";
import {
  SafeMediaImage,
  SiteEmptyState,
  SiteErrorState,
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
  const { items, meta, loading, error, page, setPage, retry } =
    useSiteListQuery<CaseStudyPublicOut>({
      initialItems,
      initialMeta,
      initialError,
      pageSize: 12,
      fetcher: (params, signal) =>
        getCaseStudies(params, { revalidate: false, signal }),
    });

  return (
    <div>
      {error && <SiteErrorState message={error} onRetry={retry} />}

      {loading ? (
        <SiteLoadingCards count={3} />
      ) : items.length === 0 ? (
        <SiteEmptyState
          title="No published case studies yet"
          description="Approved project delivery case studies will appear here once finalized and cleared for public release."
          actionHref="/services"
          actionLabel="Explore IT & Non-IT Solutions"
        />
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((cs) => {
              const shortDescription = cs.summary || cs.outcome;
              const detailHref = `/case-studies/${encodeURIComponent(cs.slug)}`;
              return (
                <article
                  key={cs.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-navy/12 bg-white shadow-xs transition-all duration-200 hover:border-navy/35 hover:shadow-md"
                >
                  {cs.cover_image_url && (
                    <Link
                      href={detailHref}
                      className="group relative block aspect-[16/9] w-full overflow-hidden border-b border-navy/10 bg-[#F4F5F7]"
                    >
                      <SafeMediaImage
                        src={cs.cover_image_url}
                        alt={cs.title}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
                      />
                    </Link>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h2 className="font-heading text-lg font-bold leading-snug text-navy sm:text-xl">
                        <Link
                          href={detailHref}
                          className="transition-colors hover:text-[#D8561A]"
                        >
                          {cs.title}
                        </Link>
                      </h2>

                      {shortDescription && (
                        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-navy2/80">
                          {shortDescription}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 border-t border-navy/10 pt-4">
                      <Link
                        href={detailHref}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-navy transition-colors hover:text-[#D8561A]"
                      >
                        <span>Read Case Study</span>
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
