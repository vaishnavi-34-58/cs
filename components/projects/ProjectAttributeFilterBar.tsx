"use client";

import { RotateCcw, Search, X } from "lucide-react";

export interface DynamicSelectFilter {
  id: string;
  label: string;
  allLabel: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

/**
 * Reusable accessible filter and search bar for Available Projects and Completed Projects.
 * Renders attribute dropdowns dynamically only for non-empty backend option sets.
 */
export function ProjectAttributeFilterBar({
  searchValue,
  onSearchChange,
  searchPlaceholder,
  searchAriaLabel,
  filters,
  totalCount,
  filteredCount,
  itemNoun = "projects",
  hasActiveFilters,
  onClearFilters,
  variant = "white",
}: {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
  searchAriaLabel: string;
  filters: DynamicSelectFilter[];
  totalCount: number;
  filteredCount: number;
  itemNoun?: string;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  variant?: "white" | "soft";
}) {
  const populatedFilters = filters.filter((f) => f.options.length > 0);
  const surfaceClass =
    variant === "soft"
      ? "border-navy/12 bg-white"
      : "border-navy/10 bg-[#FAFBFD]";

  const singular = itemNoun.endsWith("s") ? itemNoun.slice(0, -1) : itemNoun;
  const countNoun = filteredCount === 1 ? singular : itemNoun;
  const countText =
    hasActiveFilters && filteredCount !== totalCount
      ? `Showing ${filteredCount} of ${totalCount} ${itemNoun}`
      : `${filteredCount} ${countNoun}`;

  return (
    <div
      className={`rounded-xl border p-4 shadow-xs sm:p-5 ${surfaceClass}`}
      role="region"
      aria-label={`Filter ${itemNoun}`}
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-navy2/55"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchAriaLabel}
            className="h-10 w-full rounded-lg border border-navy/15 bg-white pr-9 pl-10 text-sm text-navy placeholder:text-navy2/50 focus:border-navy focus:outline-none"
          />
          {searchValue && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search query"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-navy2/60 hover:text-navy"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#D8561A]/35 bg-[#FFF7F2] px-3 text-xs font-semibold text-[#C24018] transition-colors hover:border-[#D8561A] hover:bg-[#D8561A] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear Filters</span>
            </button>
          )}
          <span className="text-xs font-semibold text-navy2/75 tabular-nums">
            {countText}
          </span>
        </div>
      </div>

      {populatedFilters.length > 0 && (
        <div className="mt-3.5 grid grid-cols-1 gap-3 border-t border-navy/10 pt-3.5 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center">
          {populatedFilters.map((filter) => (
            <div key={filter.id} className="flex flex-col gap-1 sm:min-w-[190px]">
              <label
                htmlFor={filter.id}
                className="text-[11px] font-semibold uppercase tracking-[0.12em] text-navy2/70"
              >
                {filter.label}
              </label>
              <select
                id={filter.id}
                value={filter.value}
                onChange={(event) => filter.onChange(event.target.value)}
                aria-label={filter.label}
                className="h-9 rounded-lg border border-navy/15 bg-white px-3 text-xs font-medium text-navy focus:border-navy focus:outline-none"
              >
                <option value="">{filter.allLabel}</option>
                {filter.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** Extracts sorted unique non-empty strings from items. */
export function collectUniqueFilterOptions(
  values: Array<string | null | undefined>
): string[] {
  const seen = new Set<string>();
  for (const val of values) {
    const trimmed = val?.trim();
    if (trimmed) seen.add(trimmed);
  }
  return Array.from(seen).sort((a, b) => a.localeCompare(b));
}

/** Checks whether a free-text query matches across normalized searchable fragments. */
export function matchesSearchFragments(
  query: string,
  fragments: Array<string | null | undefined>
): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return fragments.some((frag) => Boolean(frag && frag.toLowerCase().includes(q)));
}
