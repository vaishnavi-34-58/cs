import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ArrowRight, Clock } from "lucide-react";
import { Cta, Note, PageHero, Section } from "@/components/ui";
import { getPublishedContent } from "@/lib/api";
import { INSIGHTS_TOPICS } from "@/lib/content";
import { IMAGES } from "@/lib/images";
import { DEFAULT_OG_IMAGE } from "@/lib/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Coral Swift resource center and planned briefs on cross-border project delivery governance, team qualification, and operational controls.",
  openGraph: {
    title: "Insights | Coral Swift",
    description:
      "Articles and resource briefs will be published here once reviewed and approved for publication.",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
};

const TOPIC_IMAGES = [
  IMAGES.businessOps,
  IMAGES.healthcareOps,
  IMAGES.financialOps,
  IMAGES.applyHero,
] as const;

export default async function InsightsPage() {
  const contentRes = await getPublishedContent("article");
  const publishedArticles = contentRes.ok ? contentRes.data : [];

  return (
    <>
      <PageHero
        tone="white"
        title="Insights & briefings"
        lead="Articles, capability notes, and industry analyses appear here once formally reviewed and published via the Coral Swift content governance workflow."
        image={{
          ...IMAGES.insightsHero,
          caption:
            "Editorial briefings are released only after factual verification and business-owner sign-off.",
          priority: true,
        }}
      >
        <div className="flex flex-wrap gap-3">
          <Cta href="/services" arrow>
            Explore solutions
          </Cta>
          <Cta href="/contact" variant="line">
            Contact our team
          </Cta>
        </div>
      </PageHero>

      <Section
        title={
          publishedArticles.length > 0
            ? "Published articles"
            : "Planned publication focus areas"
        }
        intro={
          publishedArticles.length > 0
            ? "Approved publications served live from Coral Swift’s editorial publishing system."
            : "No approved articles are live yet. The themes below are undergoing subject-matter and compliance review prior to release."
        }
        action={
          publishedArticles.length > 0 ? undefined : (
            <Cta href="/contact" variant="line">
              Suggest a briefing topic
            </Cta>
          )
        }
      >
        {!contentRes.ok && (
          <div
            role="alert"
            className="mb-8 flex items-start gap-3 border-l-2 border-magenta bg-magenta/5 px-4 py-4 text-sm text-navy"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-magenta"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-magenta">
                Live CMS articles feed unavailable (HTTP {contentRes.status || "error"}).
              </p>
              <p className="mt-1 text-xs leading-relaxed text-navy2">
                The upstream editorial service returned an error while content
                records are being finalized. No unverified articles are
                fabricated below.
              </p>
            </div>
          </div>
        )}

        {publishedArticles.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {publishedArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${encodeURIComponent(article.slug)}`}
                className="group relative isolate flex h-[300px] flex-col justify-end overflow-hidden bg-navy outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2"
              >
                <Image
                  src={
                    article.image_url && article.image_url.startsWith("/")
                      ? article.image_url
                      : "/images/insights-editorial.jpg"
                  }
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-navy/15"
                />
                <div className="relative p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em]">
                    <span className="text-orange">
                      {article.category ?? "Article"}
                    </span>
                    {article.published_at && (
                      <span className="font-normal text-white/65">
                        {new Date(article.published_at).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2 font-heading text-lg font-semibold leading-snug !text-white sm:text-xl">
                    {article.title}
                  </h2>
                  {article.summary && (
                    <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-white/80">
                      {article.summary}
                    </p>
                  )}
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-orange">
                    Read full brief
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div>
            <div className="flex flex-col gap-3 border-l-2 border-navy bg-soft p-5 md:flex-row md:items-center md:justify-between md:gap-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-magenta">
                  Editorial standard — Verified publication workflow only
                </p>
                <p className="mt-1.5 max-w-2xl text-[14.5px] leading-relaxed text-navy2">
                  Coral Swift intentionally publishes briefings only after
                  factual verification and business-owner review. Upcoming
                  roadmap themes are previewed below—never presented as
                  published research.
                </p>
              </div>
              <p className="shrink-0 border-t border-line pt-3 text-[13px] leading-relaxed text-muted md:max-w-[260px] md:border-l md:border-t-0 md:pl-5 md:pt-0">
                No approved articles are live yet. Editorial publication follows
                factual verification and business-owner sign-off.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {INSIGHTS_TOPICS.map((topic, index) => {
                const image = TOPIC_IMAGES[index];
                return (
                  <article
                    key={topic.title}
                    className="relative isolate flex h-[250px] flex-col justify-between overflow-hidden bg-navy p-5"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/65 to-navy/30"
                    />
                    <span className="relative inline-flex w-fit items-center gap-1.5 bg-navy/90 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {topic.status}
                    </span>
                    <div className="relative">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                        {topic.category}
                      </p>
                      <h2 className="mt-1.5 font-heading text-base font-semibold leading-snug !text-white">
                        {topic.title}
                      </h2>
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-white/85">
                        {topic.summary}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        <Note title="Editorial control notice">
          Coral Swift publishes corporate articles, case analyses, and
          downloadable briefs only after factual verification and owner sign-off.
          Reach out via our Contact or Solutions pages for current scoping
          information.
        </Note>
      </Section>
    </>
  );
}
