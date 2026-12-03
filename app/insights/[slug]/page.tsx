import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowLeft, ArrowRight, FileDown } from "lucide-react";
import { Cta, PageHero, Section } from "@/components/ui";
import { API_BASE_URL, getPublishedContentBySlug } from "@/lib/api";
import { IMAGES } from "@/lib/images";

function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const res = await getPublishedContentBySlug(params.slug);
  if (!res.ok) {
    return {
      title: "Article | Insights",
      description:
        "Coral Swift resource briefing and editorial publication record.",
    };
  }

  const item = res.data;
  const title = item.seo_title?.trim() || item.title;
  const description = item.seo_description?.trim() || item.summary || undefined;

  return {
    title,
    description,
    alternates: item.canonical_url ? { canonical: item.canonical_url } : undefined,
    openGraph: {
      title: item.og_title?.trim() || title,
      description: item.og_description?.trim() || description,
      type: "article",
    },
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const res = await getPublishedContentBySlug(params.slug);

  if (!res.ok && res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    return (
      <>
        <PageHero
          tone="white"
          title="Insights briefing unavailable"
          lead="This editorial article could not be loaded because the live content service returned an upstream response error."
          image={{
            ...IMAGES.insightsHero,
            caption: "No placeholder article text is published when content cannot be retrieved.",
          }}
        />
        <Section>
          <div
            role="alert"
            className="flex items-start gap-3 border-l-2 border-magenta bg-magenta/5 px-5 py-5 text-sm text-navy"
          >
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-magenta"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-magenta">
                Live CMS article unavailable (HTTP {res.status || "error"}).
              </p>
              <p className="mt-1 text-navy2">
                {res.message}. No placeholder article text is fabricated when
                published content cannot be retrieved.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Cta href="/insights" variant="line">
                  Return to Insights
                </Cta>
                <Cta href="/contact">Contact our team</Cta>
              </div>
            </div>
          </div>
        </Section>
      </>
    );
  }

  const article = res.data;
  const paragraphs = article.body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <>
      <PageHero
        tone="white"
        eyebrow={article.category ?? "Editorial Briefing"}
        title={article.title}
        lead={article.summary ?? undefined}
        image={{
          src:
            article.image_url && article.image_url.startsWith("/")
              ? article.image_url
              : IMAGES.insightsHero.src,
          alt: article.image_url ? article.title : IMAGES.insightsHero.alt,
          priority: true,
        }}
      >
        <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
          {article.published_at && (
            <span>
              Published{" "}
              {new Date(article.published_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
          )}
          {article.last_reviewed_at && (
            <span>
              Last reviewed{" "}
              {new Date(article.last_reviewed_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
          )}
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <article className="space-y-5 text-base leading-relaxed text-navy2 lg:col-span-8">
            {paragraphs.length > 0 ? (
              paragraphs.map((block, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {block}
                </p>
              ))
            ) : (
              <p>{article.body}</p>
            )}

            {article.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 border-t border-line pt-6">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-line bg-soft px-2.5 py-1 text-xs font-medium text-navy"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="border-t border-line pt-6">
              <Link
                href="/insights"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-magenta"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Insights</span>
              </Link>
            </div>
          </article>

          <aside className="space-y-6 lg:col-span-4">
            {article.attachment && (
              <div className="border-t border-navy/20 pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-magenta">
                  Supporting Publication
                </p>
                <h2 className="mt-2 font-heading text-xl font-semibold text-navy">
                  {article.attachment.filename}
                </h2>
                <p className="mt-1 text-xs text-muted">
                  {[
                    article.attachment.content_type,
                    typeof article.attachment.size === "number"
                      ? formatFileSize(article.attachment.size)
                      : null,
                    article.attachment.version_label,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <a
                  href={`${API_BASE_URL}/api/v1/content/${encodeURIComponent(article.slug)}/download`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex h-10 items-center gap-2 rounded-sm bg-navy px-4 text-xs font-semibold text-white hover:bg-navy2"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download document</span>
                </a>
              </div>
            )}

            {article.related.length > 0 && (
              <div className="border-y border-navy/20 bg-white py-5">
                <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-navy">
                  Related Briefings
                </h2>
                <ul className="mt-3 divide-y divide-line">
                  {article.related.map((rel) => (
                    <li key={rel.slug} className="py-3">
                      <Link
                        href={`/insights/${encodeURIComponent(rel.slug)}`}
                        className="group block text-sm font-medium text-navy hover:text-magenta"
                      >
                        <span>{rel.title}</span>
                        <ArrowRight
                          className="ml-1 inline h-3.5 w-3.5 text-muted group-hover:text-magenta"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </Section>
    </>
  );
}

