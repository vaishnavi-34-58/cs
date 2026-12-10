import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Quote, Star } from "lucide-react";
import {
  DynamicSectionHeader,
  SafeMediaImage,
  SiteErrorState,
} from "@/components/dynamic/SiteSectionPrimitives";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import {
  formatPublicDate,
  getCaseStudyBySlug,
  resolveBackendMediaUrl,
  resolveCaseStudyClientDisplay,
} from "@/lib/site-sections";

export const dynamicParams = true;
export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const res = await getCaseStudyBySlug(params.slug, { revalidate: 60 });
  if (!res.ok) return { title: "Case Study" };
  const cs = res.data;
  const coverImg = resolveBackendMediaUrl(cs.cover_image_url);
  const safeDescription =
    cs.is_client_anonymized && cs.client_name
      ? (cs.summary || cs.outcome).replaceAll(cs.client_name, "Enterprise Client")
      : cs.summary || cs.outcome;

  return {
    title: cs.title,
    description: safeDescription.slice(0, 160),
    openGraph: {
      title: `${cs.title} | Coral Swift`,
      description: safeDescription.slice(0, 160),
      type: "article",
      images: coverImg ? [{ url: coverImg, alt: cs.title }] : [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const res = await getCaseStudyBySlug(params.slug, { revalidate: 60 });

  if (!res.ok && res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    return (
      <>
        <DynamicSectionHeader
          eyebrow="CASE STUDIES"
          title="Case study unavailable"
          description="We could not retrieve this case study from the server right now."
          backHref="/case-studies"
          backLabel="Back to Case Studies"
        />
        <section className="bg-white py-12 sm:py-16">
          <div className="shell max-w-4xl">
            <SiteErrorState message={res.message} />
          </div>
        </section>
      </>
    );
  }

  const cs = res.data;
  const clientDisplay = resolveCaseStudyClientDisplay(cs);
  const publishedDate = formatPublicDate(cs.published_at);
  const safeAuthor =
    cs.is_client_anonymized &&
    cs.testimonial_author &&
    cs.client_name &&
    cs.testimonial_author.toLowerCase().includes(cs.client_name.toLowerCase())
      ? "Client Stakeholder"
      : cs.testimonial_author;

  return (
    <>
      <DynamicSectionHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/case-studies" },
          { label: cs.title },
        ]}
        eyebrow={cs.category || cs.industry || "CASE STUDY"}
        title={cs.title}
        description={cs.subtitle || cs.summary || ""}
        backHref="/case-studies"
        backLabel="All Case Studies"
      />

      <section className="bg-white py-12 text-navy sm:py-16">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              {cs.cover_image_url && (
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-navy/10 bg-[#F4F5F7]">
                  <SafeMediaImage
                    src={cs.cover_image_url}
                    alt={cs.title}
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />
                </div>
              )}

              <div>
                <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">
                  Challenge
                </h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                  {cs.challenge}
                </p>
              </div>

              <div className="border-t border-navy/10 pt-6">
                <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">
                  Solution
                </h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                  {cs.solution}
                </p>
              </div>

              <div className="border-t border-navy/10 pt-6">
                <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">
                  Outcome
                </h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                  {cs.outcome}
                </p>
              </div>

              {cs.testimonial_quote && (
                <blockquote className="rounded-xl border border-navy/12 bg-[#FAF8F4] p-6 sm:p-8">
                  <Quote className="h-5 w-5 text-[#D8561A]" aria-hidden="true" />
                  <p className="mt-3 text-base font-medium italic leading-relaxed text-navy">
                    &ldquo;{cs.testimonial_quote}&rdquo;
                  </p>
                  {(safeAuthor || cs.testimonial_role) && (
                    <footer className="mt-3 text-xs font-semibold text-navy2/80">
                      {[safeAuthor, cs.testimonial_role].filter(Boolean).join(" · ")}
                    </footer>
                  )}
                </blockquote>
              )}
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-xl border border-navy/12 bg-[#FAFBFD] p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-navy">
                    Engagement Details
                  </h2>
                  {cs.is_featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-orange/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#C24018]">
                      <Star className="h-3 w-3" aria-hidden="true" />
                      <span>Featured</span>
                    </span>
                  )}
                </div>

                <dl className="mt-5 space-y-3.5 text-sm">
                  <div>
                    <dt className="text-xs text-navy2/70">Client</dt>
                    <dd className="font-semibold text-navy">
                      {clientDisplay ?? "Confidential Enterprise Client"}
                    </dd>
                  </div>
                  {cs.industry && (
                    <div>
                      <dt className="text-xs text-navy2/70">Industry</dt>
                      <dd className="font-semibold text-navy">{cs.industry}</dd>
                    </div>
                  )}
                  {cs.category && (
                    <div>
                      <dt className="text-xs text-navy2/70">Category</dt>
                      <dd className="font-semibold text-navy">{cs.category}</dd>
                    </div>
                  )}
                  {publishedDate && (
                    <div>
                      <dt className="text-xs text-navy2/70">Published</dt>
                      <dd className="text-xs font-medium text-navy">{publishedDate}</dd>
                    </div>
                  )}
                </dl>

                {cs.metrics.length > 0 && (
                  <div className="mt-6 border-t border-navy/10 pt-5">
                    <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-navy">
                      Reported Metrics
                    </h3>
                    <dl className="mt-3 space-y-2.5">
                      {cs.metrics.map((metric, idx) => {
                        const entry = Object.entries(metric)[0];
                        if (!entry) return null;
                        return (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-2 rounded-lg border border-navy/10 bg-white px-3.5 py-2.5"
                          >
                            <dt className="text-xs text-navy2/80">{entry[0]}</dt>
                            <dd className="font-heading text-sm font-bold text-[#D8561A]">
                              {entry[1]}
                            </dd>
                          </div>
                        );
                      })}
                    </dl>
                  </div>
                )}

                {cs.tags.length > 0 && (
                  <div className="mt-6 border-t border-navy/10 pt-5">
                    <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-navy">
                      Tags
                    </h3>
                    <ul className="mt-2.5 flex flex-wrap gap-1.5">
                      {cs.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md border border-navy/10 bg-white px-2.5 py-1 text-xs font-medium text-navy2"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
