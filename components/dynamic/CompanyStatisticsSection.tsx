"use client";

import { useState } from "react";
import {
  getCompanyStatistics,
  hasNonEmptyStatisticValue,
  type CompanyStatisticPublicOut,
} from "@/lib/site-sections";
import { DynamicIcon, SiteErrorState } from "./SiteSectionPrimitives";

export function CompanyStatisticsSection({
  initialItems,
  initialError,
  hideWhenEmpty = true,
  heading = "Operational metrics & verified milestones",
  intro,
}: {
  initialItems: CompanyStatisticPublicOut[];
  initialError?: string | null;
  hideWhenEmpty?: boolean;
  heading?: string;
  intro?: string;
}) {
  const [items, setItems] = useState<CompanyStatisticPublicOut[]>(() =>
    initialItems.filter(hasNonEmptyStatisticValue)
  );
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(initialError ?? null);

  const categories = Array.from(
    new Set(
      initialItems
        .filter(hasNonEmptyStatisticValue)
        .map((s) => s.category)
        .filter((c): c is string => Boolean(c && c.trim()))
    )
  );

  if (hideWhenEmpty && !error && !loading && items.length === 0) {
    return null;
  }

  async function handleCategorySelect(nextCat: string) {
    setSelectedCategory(nextCat);
    setLoading(true);
    setError(null);
    const res = await getCompanyStatistics(
      { category: nextCat || undefined, page_size: 20 },
      { revalidate: false }
    );
    setLoading(false);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    const valid = (Array.isArray(res.data) ? res.data : []).filter(
      hasNonEmptyStatisticValue
    );
    setItems(valid);
  }

  if (items.length === 0 && !error && !loading) {
    return null;
  }

  return (
    <section
      id="statistics"
      aria-label={heading}
      className="scroll-mt-24 border-t border-navy/10 bg-[#FAFBFD] py-12 text-navy sm:py-16"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              {heading}
            </h2>
            {intro && (
              <p className="mt-2.5 text-sm leading-relaxed text-navy2/80 sm:text-base">
                {intro}
              </p>
            )}
          </div>

          {categories.length > 1 && (
            <div role="group" aria-label="Statistic categories" className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleCategorySelect("")}
                aria-pressed={!selectedCategory}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  !selectedCategory
                    ? "bg-navy text-white"
                    : "border border-navy/15 bg-white text-navy2 hover:border-navy"
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() =>
                    handleCategorySelect(selectedCategory === cat ? "" : cat)
                  }
                  aria-pressed={selectedCategory === cat}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    selectedCategory === cat
                      ? "bg-[#D8561A] text-white"
                      : "border border-navy/15 bg-white text-navy2 hover:border-navy"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {error && (
          <div className="mt-6">
            <SiteErrorState
              message={error}
              onRetry={() => handleCategorySelect(selectedCategory)}
            />
          </div>
        )}

        {loading ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="h-32 animate-pulse rounded-xl border border-line bg-white p-6" />
            ))}
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((stat) => (
              <div
                key={stat.id}
                className="flex flex-col justify-between rounded-xl border border-navy/10 bg-white p-6 shadow-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    {stat.category && (
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D8561A]">
                        {stat.category}
                      </p>
                    )}
                    <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy tabular-nums sm:text-4xl">
                      {stat.value}
                      {stat.unit && (
                        <span className="ml-1 text-lg font-semibold text-navy2/75">
                          {stat.unit}
                        </span>
                      )}
                    </p>
                  </div>
                  {stat.icon && (
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FAF8F4] text-[#D8561A]">
                      <DynamicIcon name={stat.icon} fallback="chart" className="h-5 w-5" />
                    </div>
                  )}
                </div>

                <div className="mt-4">
                  <p className="font-heading text-sm font-bold text-navy">
                    {stat.label}
                  </p>
                  {stat.description && (
                    <p className="mt-1.5 text-xs leading-relaxed text-navy2/80">
                      {stat.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
