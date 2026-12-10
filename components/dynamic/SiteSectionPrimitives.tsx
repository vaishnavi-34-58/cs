"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileCheck2,
  FolderOpen,
  Globe,
  Layers,
  Lock,
  RefreshCw,
  Search,
  Shield,
  ShieldCheck,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import type { Crumb } from "@/components/ui";
import { resolveBackendMediaUrl } from "@/lib/site-sections";

/** Maps backend icon identifiers cleanly to Lucide icons without importing arbitrary bundles. */
export function DynamicIcon({
  name,
  className = "h-5 w-5",
  fallback = "shield",
}: {
  name?: string | null;
  className?: string;
  fallback?: "shield" | "chart" | "award" | "briefcase" | "lock";
}) {
  const normalized = (name ?? "").trim().toLowerCase().replace(/[\s_]+/g, "-");

  switch (normalized) {
    case "shield":
    case "shield-check":
    case "security":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "lock":
    case "key":
    case "privacy":
      return <Lock className={className} aria-hidden="true" />;
    case "chart":
    case "bar-chart":
    case "bar-chart-3":
    case "analytics":
      return <BarChart3 className={className} aria-hidden="true" />;
    case "trending":
    case "trending-up":
    case "growth":
      return <TrendingUp className={className} aria-hidden="true" />;
    case "award":
    case "certificate":
    case "certification":
      return <Award className={className} aria-hidden="true" />;
    case "file-check":
    case "compliance":
      return <FileCheck2 className={className} aria-hidden="true" />;
    case "users":
    case "team":
    case "leadership":
      return <Users className={className} aria-hidden="true" />;
    case "building":
    case "company":
      return <Building2 className={className} aria-hidden="true" />;
    case "globe":
    case "global":
      return <Globe className={className} aria-hidden="true" />;
    case "layers":
    case "stack":
      return <Layers className={className} aria-hidden="true" />;
    case "briefcase":
    case "project":
      return <Briefcase className={className} aria-hidden="true" />;
    case "clock":
    case "timeline":
      return <Clock className={className} aria-hidden="true" />;
    case "check":
    case "check-circle":
      return <CheckCircle2 className={className} aria-hidden="true" />;
    default:
      if (fallback === "chart") return <BarChart3 className={className} aria-hidden="true" />;
      if (fallback === "award") return <Award className={className} aria-hidden="true" />;
      if (fallback === "briefcase") return <Briefcase className={className} aria-hidden="true" />;
      if (fallback === "lock") return <Shield className={className} aria-hidden="true" />;
      return <ShieldCheck className={className} aria-hidden="true" />;
  }
}

/**
 * Safely renders backend media (`/media/...`, `/api/v1/media/...`, local `/images/...`,
 * or approved `https://` URLs) with graceful fallback on missing or failed images.
 */
export function SafeMediaImage({
  src,
  alt,
  className = "object-cover",
  containerClassName = "",
  sizes = "(max-width: 768px) 100vw, 33vw",
  fallbackLabel,
}: {
  src: string | null | undefined;
  alt: string;
  className?: string;
  containerClassName?: string;
  sizes?: string;
  fallbackLabel?: string;
}) {
  const [failed, setFailed] = useState(false);
  const resolved = resolveBackendMediaUrl(src);

  if (!resolved || failed) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || "Image unavailable"}
        className={`flex h-full w-full items-center justify-center bg-[#F4F5F7] text-navy/40 ${containerClassName}`}
      >
        <div className="flex flex-col items-center gap-1.5 px-4 text-center">
          <FolderOpen className="h-6 w-6" aria-hidden="true" />
          {fallbackLabel && (
            <span className="text-[11px] font-medium text-navy2/60">
              {fallbackLabel}
            </span>
          )}
        </div>
      </div>
    );
  }

  const isLocal = resolved.startsWith("/images/");
  return (
    <Image
      src={resolved}
      alt={alt}
      fill
      unoptimized={!isLocal}
      sizes={sizes}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function DynamicSectionHeader({
  breadcrumbs,
  eyebrow,
  title,
  description,
  backHref,
  backLabel,
}: {
  breadcrumbs?: Crumb[];
  eyebrow: string;
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <section className="border-b border-white/10 bg-[#080B2E] py-12 text-white sm:py-16">
      <div className="shell">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/65">
              {breadcrumbs.map((item, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
                    {idx > 0 && (
                      <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                    )}
                    {item.href && !isLast ? (
                      <Link href={item.href} className="hover:text-white">
                        {item.label}
                      </Link>
                    ) : (
                      <span aria-current={isLast ? "page" : undefined} className="text-white">
                        {item.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        {backHref && backLabel && (
          <Link
            href={backHref}
            className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white/75 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>
        )}

        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F98F33]">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold leading-tight tracking-tight !text-white sm:text-4xl lg:text-[44px]">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
          {description}
        </p>
      </div>
    </section>
  );
}

export function SiteLoadingCards({ count = 3 }: { count?: number }) {
  return (
    <div
      role="status"
      aria-label="Loading published content"
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="animate-pulse rounded-xl border border-line bg-white p-6"
        >
          <div className="h-4 w-24 rounded bg-soft" />
          <div className="mt-4 h-6 w-3/4 rounded bg-soft" />
          <div className="mt-3 h-4 w-full rounded bg-soft" />
          <div className="mt-2 h-4 w-5/6 rounded bg-soft" />
        </div>
      ))}
      <span className="sr-only">Loading published records…</span>
    </div>
  );
}

export function SiteEmptyState({
  title,
  description,
  hasActiveFilters,
  onClearFilters,
  actionHref = "/contact",
  actionLabel = "Contact Us",
}: {
  title: string;
  description: string;
  hasActiveFilters?: boolean;
  onClearFilters?: () => void;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="rounded-xl border border-navy/12 bg-[#FAFBFD] p-8 text-center sm:p-10">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 bg-white text-navy/70">
        <FolderOpen className="h-5 w-5" aria-hidden="true" />
      </div>
      <h2 className="mt-4 font-heading text-xl font-bold text-navy">{title}</h2>
      <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-navy2/80">
        {description}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {hasActiveFilters && onClearFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-navy/20 bg-white px-5 py-2 text-xs font-semibold text-navy transition-colors hover:border-navy hover:bg-soft sm:text-sm"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Clear filters</span>
          </button>
        )}
        <Link
          href={actionHref}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-navy px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#D8561A] sm:text-sm"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export function SiteErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start justify-between gap-4 rounded-xl border border-[#C42466]/30 bg-[#C42466]/5 p-5 sm:flex-row sm:items-center sm:p-6"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C42466]" aria-hidden="true" />
        <div>
          <h2 className="font-heading text-sm font-bold text-navy">
            Unable to load published records
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-navy2 sm:text-sm">
            {message}
          </p>
        </div>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-navy/20 bg-white px-4 py-2 text-xs font-semibold text-navy transition-colors hover:border-navy hover:bg-soft"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Retry</span>
        </button>
      )}
    </div>
  );
}

export function SiteListControls({
  searchValue,
  onSearchChange,
  searchPlaceholder = "Search…",
  categories,
  selectedCategory,
  onCategoryChange,
  featuredOnly,
  onFeaturedToggle,
  totalCount,
}: {
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  searchPlaceholder?: string;
  categories?: string[];
  selectedCategory?: string;
  onCategoryChange?: (cat: string) => void;
  featuredOnly?: boolean;
  onFeaturedToggle?: (next: boolean) => void;
  totalCount?: number;
}) {
  return (
    <div className="space-y-4 rounded-xl border border-navy/10 bg-[#FAFBFD] p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {onSearchChange !== undefined && (
          <div className="relative flex-1 sm:max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy2/50"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchValue ?? ""}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="h-10 w-full rounded-lg border border-navy/15 bg-white pl-10 pr-3.5 text-sm text-navy placeholder:text-navy2/50 focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy"
            />
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          {onFeaturedToggle && (
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-navy/15 bg-white px-3 py-2 text-xs font-semibold text-navy">
              <input
                type="checkbox"
                checked={Boolean(featuredOnly)}
                onChange={(e) => onFeaturedToggle(e.target.checked)}
                className="h-4 w-4 rounded border-navy/30 accent-[#D8561A]"
              />
              <span>Featured only</span>
            </label>
          )}
          {typeof totalCount === "number" && (
            <span className="text-xs font-medium text-navy2/70 tabular-nums">
              {totalCount} {totalCount === 1 ? "result" : "results"}
            </span>
          )}
        </div>
      </div>

      {categories && categories.length > 0 && onCategoryChange && (
        <div
          role="group"
          aria-label="Filter by category"
          className="flex flex-wrap items-center gap-2 border-t border-navy/10 pt-3"
        >
          <button
            type="button"
            onClick={() => onCategoryChange("")}
            aria-pressed={!selectedCategory}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              !selectedCategory
                ? "bg-navy text-white"
                : "border border-navy/15 bg-white text-navy2 hover:border-navy hover:text-navy"
            }`}
          >
            All
          </button>
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryChange(active ? "" : cat)}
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
      )}
    </div>
  );
}

export function SitePaginationControls({
  page,
  pages,
  total,
  onPageChange,
}: {
  page: number;
  pages: number;
  total: number;
  onPageChange: (nextPage: number) => void;
}) {
  if (pages <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6"
    >
      <p className="text-xs font-medium text-navy2/75 tabular-nums">
        Page {page} of {pages} ({total} total)
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-navy/20 bg-white px-3.5 text-xs font-semibold text-navy transition-colors hover:border-navy hover:bg-soft disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Previous</span>
        </button>
        <button
          type="button"
          disabled={page >= pages}
          onClick={() => onPageChange(page + 1)}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-navy/20 bg-white px-3.5 text-xs font-semibold text-navy transition-colors hover:border-navy hover:bg-soft disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span>Next</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
