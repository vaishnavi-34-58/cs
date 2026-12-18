import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ChevronRight } from "lucide-react";
import { CaseStudiesExplorer } from "@/components/dynamic/CaseStudiesExplorer";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import { getCaseStudies } from "@/lib/site-sections";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Explore approved project delivery case studies spanning software engineering, cloud, healthcare operations, and financial workflows.",
  openGraph: {
    title: "Case Studies | Coral Swift",
    description:
      "Verified challenge, solution, and outcome summaries from Coral Swift coordinated delivery engagements.",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
};

const BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Case Studies" },
];

export default async function CaseStudiesPage() {
  const res = await getCaseStudies({ page: 1, page_size: 12 }, { revalidate: false });

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10 bg-[#080B2E] py-10 text-white sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#F37336]"
        />
        <div className="shell">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/65">
              {BREADCRUMBS.map((item, idx) => {
                const isLast = idx === BREADCRUMBS.length - 1;
                return (
                  <li key={item.label} className="flex items-center gap-1.5">
                    {idx > 0 && (
                      <ChevronRight className="h-3.5 w-3.5 opacity-55" aria-hidden="true" />
                    )}
                    {item.href && !isLast ? (
                      <Link href={item.href} className="transition-colors hover:text-white">
                        {item.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="font-semibold text-white">
                        {item.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#FF7A38] uppercase">
                DELIVERY PORTFOLIO &amp; CASE RECORD
              </p>
              <h1 className="mt-3 max-w-2xl font-heading text-3xl font-bold leading-[1.08] tracking-tight !text-white sm:text-4xl lg:text-[46px]">
                Case Studies
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                Published project engagements examining real client challenges, structured execution models, and verified delivery outcomes across technology and enterprise operations.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-xl border border-white/15 bg-white/[0.04] p-5 sm:p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#FF7A38] uppercase">
                  Engagement Scope
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  Review technical implementations, operational workflows, and confidential client engagements coordinated by Coral Swift.
                </p>
                <Link
                  href="/projects"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white transition-colors hover:text-[#FF7A38]"
                >
                  <span>Browse All Projects</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 sm:py-14">
        <div className="shell">
          <CaseStudiesExplorer
            initialItems={res.ok && Array.isArray(res.data) ? res.data : []}
            initialMeta={res.ok ? res.meta : null}
            initialError={!res.ok ? res.message : null}
          />
        </div>
      </section>
    </>
  );
}
