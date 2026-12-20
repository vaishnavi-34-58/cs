import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export type BreadcrumbSegment = {
  label: string;
  href?: string;
};

export function ProjectDetailBreadcrumb({
  segments,
}: {
  segments: BreadcrumbSegment[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/65">
        {segments.map((seg, idx) => {
          const isLast = idx === segments.length - 1;
          return (
            <li key={`${seg.label}-${idx}`} className="flex items-center gap-1.5 min-w-0">
              {idx > 0 && (
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 opacity-55"
                  aria-hidden="true"
                />
              )}
              {seg.href && !isLast ? (
                <Link
                  href={seg.href}
                  className="transition-colors hover:text-white"
                >
                  {seg.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className="max-w-[240px] truncate font-semibold text-white sm:max-w-md"
                >
                  {seg.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export type PrevNextItem = {
  title: string;
  href: string;
};

export function ProjectPrevNextNav({
  previous,
  next,
}: {
  previous?: PrevNextItem | null;
  next?: PrevNextItem | null;
}) {
  if (!previous && !next) return null;

  return (
    <nav
      aria-label="Adjacent projects navigation"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2"
    >
      {previous ? (
        <Link
          href={previous.href}
          className="group flex flex-col justify-between rounded-xl border border-navy/10 bg-white p-5 shadow-card transition-all hover:border-navy/30 hover:shadow-elevated"
        >
          <span className="inline-flex items-center gap-1 text-xs font-medium text-muted">
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Previous</span>
          </span>
          <span className="mt-1.5 font-heading text-base font-bold text-navy transition-colors group-hover:text-[#D8561A]">
            {previous.title}
          </span>
        </Link>
      ) : (
        <div className="hidden sm:block" />
      )}

      {next ? (
        <Link
          href={next.href}
          className="group flex flex-col justify-between rounded-xl border border-navy/10 bg-white p-5 text-right shadow-card transition-all hover:border-navy/30 hover:shadow-elevated"
        >
          <span className="inline-flex items-center justify-end gap-1 text-xs font-medium text-muted">
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="mt-1.5 font-heading text-base font-bold text-navy transition-colors group-hover:text-[#D8561A]">
            {next.title}
          </span>
        </Link>
      ) : (
        <div className="hidden sm:block" />
      )}
    </nav>
  );
}

export function ProjectDetailBottomCta({
  heading = "Need something similar?",
  description = "Tell us your requirements and we'll scope timelines and team fit.",
  ctaLabel = "Contact Coral Swift",
  ctaHref = "/contact?enquiry=Project+Enquiry",
}: {
  heading?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section
      aria-label="Contact Coral Swift"
      className="bg-[#080B2E] py-12 text-white sm:py-14"
    >
      <div className="shell flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="max-w-xl">
          <h2 className="font-heading text-2xl font-bold tracking-tight !text-white sm:text-[28px]">
            {heading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/75 sm:text-base">
            {description}
          </p>
        </div>

        <Link
          href={ctaHref}
          className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#F37336] px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#D8561A]"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
