import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ChevronRight, Grid3X3 } from "lucide-react";
import type { ProjectVisualSet } from "@/lib/project-media";
import { SafeMediaImage } from "@/components/dynamic/SiteSectionPrimitives";

export type DetailMetadataItem = {
  label: string;
  value: string;
};

export type RelatedProjectLink = {
  slug: string;
  title: string;
  category: string;
  summary?: string | null;
  href: string;
  imageSrc: string;
};

export function ProjectDetailEditorialShell({
  categoryLabel,
  categoryHref,
  title,
  intro,
  metadata,
  visuals,
  actions,
  children,
  relatedHeading,
  relatedProjects = [],
  backHref,
  backLabel,
}: {
  categoryLabel: string;
  categoryHref: string;
  title: string;
  intro?: string | null;
  metadata: DetailMetadataItem[];
  visuals: ProjectVisualSet;
  actions?: ReactNode;
  children: ReactNode;
  relatedHeading?: string;
  relatedProjects?: RelatedProjectLink[];
  backHref: string;
  backLabel: string;
}) {
  const safeMeta = metadata.filter((m) => m.value && m.value.trim().length > 0);

  return (
    <div className="bg-[#EEF1F5] text-navy">
      {/* IMMERSIVE LAYERED HERO CANVAS */}
      <div className="relative overflow-x-clip bg-[#DCE7F0] pb-12 pt-6 sm:pb-16 sm:pt-10 lg:pb-24 lg:pt-12">
        {/* Full-bleed atmospheric background imagery */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <SafeMediaImage
            src={visuals.background}
            alt=""
            sizes="100vw"
            className="object-cover opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#EAF1F7]/85 via-[#DFE9F2]/55 to-[#EEF1F5]"
          />
        </div>

        <div className="shell relative">
          {/* Upper-Right Floating Project Image (Desktop overlapping layer; clean block on smaller screens if needed) */}
          <div className="relative z-10 ml-auto hidden aspect-[16/10] w-[62%] overflow-hidden rounded-2xl border border-white/70 bg-white shadow-[0_24px_60px_-20px_rgba(8,11,46,0.28)] md:block lg:w-[50%]">
            <SafeMediaImage
              src={visuals.floatingTop}
              alt={`${title} architectural context`}
              sizes="(max-width: 1024px) 62vw, 50vw"
            />
          </div>

          {/* Central White Editorial Panel */}
          <div className="relative z-20 mx-auto max-w-[940px] rounded-xl border border-navy/5 bg-white p-6 shadow-[0_26px_80px_-20px_rgba(8,11,46,0.18)] sm:p-10 lg:p-12 md:-mt-20 lg:-mt-28">
            {/* Subtle rotated vertical scroll indicator on desktop left margin */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-12 left-3 hidden -translate-x-1/2 -rotate-90 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted xl:flex"
            >
              <span>— Scroll to explore</span>
            </div>

            {/* Minimal Top Bar inside Panel */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
              <nav aria-label="Breadcrumb" className="min-w-0">
                <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted">
                  <li>
                    <Link
                      href="/projects"
                      className="font-semibold text-navy transition-colors hover:text-[#D8561A]"
                    >
                      Projects
                    </Link>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                    <Link
                      href={categoryHref}
                      className="transition-colors hover:text-navy"
                    >
                      {categoryLabel}
                    </Link>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                    <span
                      aria-current="page"
                      className="max-w-[220px] truncate font-semibold text-navy sm:max-w-xs"
                    >
                      {title}
                    </span>
                  </li>
                </ol>
              </nav>

              <Link
                href={backHref}
                aria-label={backLabel}
                title={backLabel}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-white transition-colors hover:bg-[#D8561A]"
              >
                <Grid3X3 className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Project Title & Concise Intro */}
            <div className="mt-7 sm:mt-9 lg:pl-3">
              <h1 className="max-w-3xl font-heading text-3xl font-bold leading-[1.1] tracking-tight text-navy sm:text-4xl lg:text-[44px]">
                {title}
              </h1>

              {intro && (
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-navy2/80 sm:text-base">
                  {intro}
                </p>
              )}

              {/* Horizontal Metadata Grid */}
              {safeMeta.length > 0 && (
                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 sm:grid-cols-4">
                  {safeMeta.slice(0, 4).map((item) => (
                    <div key={item.label}>
                      <dt className="text-[11px] font-medium text-muted">
                        {item.label}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-navy">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {actions && <div className="mt-7">{actions}</div>}
            </div>

            {/* Large Featured Project Image inside Central Panel */}
            <div className="relative mt-8 overflow-hidden rounded-xl border border-navy/10 bg-[#F4F5F7]">
              <div className="relative aspect-[16/9] w-full">
                <SafeMediaImage
                  src={visuals.featured}
                  alt={title}
                  sizes="(max-width: 1024px) 100vw, 860px"
                />
              </div>

              <a
                href="#detail-overview"
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-navy shadow-sm backdrop-blur-sm transition-colors hover:bg-navy hover:text-white"
              >
                <span>Overview</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Lower-Left Wide Floating Image (overlaps beneath central panel on desktop; clean vertical image on mobile) */}
          <div className="relative z-10 mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/70 bg-white shadow-[0_24px_60px_-20px_rgba(8,11,46,0.22)] md:-mt-24 md:w-[68%] lg:-mt-32 lg:w-[56%]">
            <SafeMediaImage
              src={visuals.floatingBottom}
              alt={`${title} operational environment`}
              sizes="(max-width: 768px) 100vw, 56vw"
            />
          </div>
        </div>
      </div>

      {/* EDITORIAL CONTENT SECTIONS BELOW HERO */}
      <div id="detail-overview" className="scroll-mt-24 py-10 sm:py-14 lg:py-16">
        <div className="shell space-y-10 sm:space-y-14">{children}</div>
      </div>

      {/* RELATED PROJECTS & RETURN NAVIGATION */}
      <section className="border-t border-navy/10 bg-white py-12 sm:py-16">
        <div className="shell">
          {relatedProjects.length > 0 && (
            <div className="mb-12">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C24018]">
                    Continue Exploring
                  </p>
                  <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight text-navy">
                    {relatedHeading || "Related Projects"}
                  </h2>
                </div>
                <Link
                  href={backHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy hover:text-[#D8561A]"
                >
                  <span>{backLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
                {relatedProjects.slice(0, 3).map((item) => (
                  <Link
                    key={item.slug}
                    href={item.href}
                    className="group block overflow-hidden rounded-xl border border-navy/10 bg-[#FAFBFD] transition-all duration-200 hover:border-navy/30 hover:bg-white hover:shadow-card"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAECF2]">
                      <SafeMediaImage
                        src={item.imageSrc}
                        alt={item.title}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C24018]">
                        {item.category}
                      </p>
                      <h3 className="mt-1.5 font-heading text-base font-bold text-navy group-hover:text-[#D8561A]">
                        {item.title}
                      </h3>
                      {item.summary && (
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-navy2/75">
                          {item.summary}
                        </p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <Link
              href={backHref}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-navy transition-colors hover:text-[#D8561A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{backLabel}</span>
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:text-navy"
            >
              <span>All Projects Overview</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
