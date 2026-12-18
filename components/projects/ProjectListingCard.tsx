import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SafeMediaImage } from "@/components/dynamic/SiteSectionPrimitives";

/**
 * Shared project card component reused by Available Projects and Completed Projects
 * to maintain identical dimensions, alignment, borders, and spacing across sections.
 */
export function ProjectListingCard({
  href,
  imageSrc,
  title,
  primaryBadge,
  statusLabel,
  statusTone = "neutral",
  summary,
  capabilities = [],
  metaLine,
  ctaLabel,
}: {
  href: string;
  imageSrc: string;
  title: string;
  primaryBadge: string;
  statusLabel?: string | null;
  statusTone?: "orange" | "neutral";
  summary?: string | null;
  capabilities?: string[];
  metaLine?: string | null;
  ctaLabel: string;
}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-navy/12 bg-[#FAFBFD] transition-all duration-200 hover:border-navy/30 hover:bg-white hover:shadow-card">
      <Link
        href={href}
        className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-navy/10 bg-[#EAECF2]"
      >
        <SafeMediaImage
          src={imageSrc}
          alt={title}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full border border-navy/15 bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.11em] text-navy">
              {primaryBadge}
            </span>

            {statusLabel && (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] ${
                  statusTone === "orange"
                    ? "bg-[#FFF7F2] text-[#C24018]"
                    : "border border-navy/12 bg-white text-navy2/80"
                }`}
              >
                {statusTone === "orange" && (
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                )}
                <span>{statusLabel}</span>
              </span>
            )}
          </div>

          <h3 className="mt-3.5 font-heading text-lg font-bold text-navy">
            <Link href={href} className="transition-colors hover:text-[#D8561A]">
              {title}
            </Link>
          </h3>

          {summary && (
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-navy2/80">
              {summary}
            </p>
          )}

          {capabilities.length > 0 && (
            <ul
              className="mt-4 flex flex-wrap gap-1.5"
              aria-label="Required capabilities"
            >
              {capabilities.slice(0, 3).map((cap) => (
                <li
                  key={cap}
                  className="rounded border border-navy/10 bg-white px-2 py-0.5 text-[11px] font-medium text-navy2"
                >
                  {cap}
                </li>
              ))}
            </ul>
          )}

          {metaLine && (
            <p className="mt-3 text-xs font-medium text-navy2/70">{metaLine}</p>
          )}
        </div>

        <div className="mt-6 border-t border-navy/10 pt-4">
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-navy transition-colors hover:text-[#D8561A]"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
