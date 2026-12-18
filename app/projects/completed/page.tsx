import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import {
  SafeMediaImage,
  SiteEmptyState,
  SiteErrorState,
} from "@/components/dynamic/SiteSectionPrimitives";
import { fetchBackendGet, type PublicContentItem } from "@/lib/api";
import { resolveProjectVisualSet } from "@/lib/project-media";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import { formatPublicDate, getCaseStudies } from "@/lib/site-sections";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Completed Projects",
  description:
    "Completed technology and business-operations projects delivered through CoralSwift.",
  openGraph: {
    title: "Completed Projects | Coral Swift",
    description:
      "Completed technology and business-operations projects delivered through CoralSwift.",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function CompletedProjectsPage() {
  const [csRes, cmsRes] = await Promise.all([
    getCaseStudies(
      { category: "Completed project", page: 1, page_size: 24 },
      { revalidate: false }
    ),
    fetchBackendGet<PublicContentItem[]>(
      "/api/v1/content?category=Completed%20Projects&page=1&page_size=20",
      { revalidate: false }
    ),
  ]);

  const completedCaseStudies =
    csRes.ok && Array.isArray(csRes.data) ? csRes.data : [];
  const cmsCompleted =
    cmsRes.ok && Array.isArray(cmsRes.data) ? cmsRes.data : [];

  const cards = [
    ...completedCaseStudies.map((item) => ({
      key: `cs-${item.id}`,
      slug: item.slug,
      title: item.title,
      category: item.industry || item.category || "Completed project",
      summary: item.summary || item.outcome,
      publishedAt: item.published_at,
      imageSrc: resolveProjectVisualSet({
        slug: item.slug,
        title: item.title,
        category: item.category,
        industry: item.industry,
        primaryImageUrl: item.cover_image_url,
      }).featured,
    })),
    ...cmsCompleted.map((item) => ({
      key: `cms-${item.slug}`,
      slug: item.slug,
      title: item.title,
      category: item.category || "Completed project",
      summary: item.summary || "",
      publishedAt: item.published_at,
      imageSrc: resolveProjectVisualSet({
        slug: item.slug,
        title: item.title,
        category: item.category,
        primaryImageUrl: item.image_url,
      }).featured,
    })),
  ];

  const errorMessage = !csRes.ok ? csRes.message : !cmsRes.ok ? cmsRes.message : null;

  return (
    <div className="min-h-[70vh] bg-[#EEF1F5]">
      <section className="pt-8 pb-6 sm:pt-12 sm:pb-8">
        <div className="shell">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-navy2/65">
              <li className="flex items-center gap-1.5">
                <Link href="/" className="transition-colors hover:text-navy">
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                <Link href="/projects" className="transition-colors hover:text-navy">
                  Projects
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                <span aria-current="page" className="font-semibold text-navy">
                  Completed Projects
                </span>
              </li>
            </ol>
          </nav>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-heading text-4xl font-bold tracking-tight text-navy sm:text-5xl lg:text-[54px] lg:leading-[1.06]">
                Completed Projects
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-navy2/80 sm:text-base">
                Published records of completed client delivery projects coordinated by CoralSwift.
              </p>
            </div>

            <Link
              href="/case-studies"
              className="inline-flex shrink-0 items-center self-start text-xs font-semibold uppercase tracking-[0.14em] text-[#C24018] transition-colors hover:text-navy sm:self-end"
            >
              <span>[ Case Studies ]</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="shell">
          {errorMessage && cards.length === 0 ? (
            <SiteErrorState message={errorMessage} />
          ) : cards.length === 0 ? (
            <SiteEmptyState
              title="No completed projects published yet"
              description="Completed project records will appear here once published from the backend platform."
              actionHref="/projects"
              actionLabel="Back to Projects"
            />
          ) : (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {cards.map((item) => {
                const publishedDate = formatPublicDate(item.publishedAt);
                return (
                  <article key={item.key} className="flex flex-col">
                    <Link
                      href={`/projects/completed/${encodeURIComponent(item.slug)}`}
                      className="group flex flex-1 flex-col rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-navy/10 bg-[#EAECF2]">
                        <SafeMediaImage
                          src={item.imageSrc}
                          alt={item.title}
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
                        />
                      </div>

                      <div className="mt-2.5 flex flex-1 flex-col justify-between rounded-xl border border-navy/10 bg-white p-5 transition-colors duration-200 group-hover:border-navy/25 sm:p-6">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="rounded-full border border-navy/15 bg-[#FAFBFD] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.11em] text-navy2">
                              {item.category}
                            </span>
                            {publishedDate && item.publishedAt && (
                              <time
                                dateTime={item.publishedAt}
                                className="rounded-full border border-navy/15 px-2.5 py-0.5 text-[11px] font-medium tabular-nums text-navy2/75"
                              >
                                {publishedDate}
                              </time>
                            )}
                          </div>

                          <h2 className="mt-3.5 font-heading text-lg font-bold leading-snug tracking-tight text-navy transition-colors duration-200 group-hover:text-[#C24018] sm:text-xl">
                            {item.title}
                          </h2>

                          {item.summary && (
                            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-navy2/75">
                              {item.summary}
                            </p>
                          )}
                        </div>

                        <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-navy group-hover:text-[#C24018]">
                          <span>View project details</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </div>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
