import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CompletedProjectsExplorer } from "@/components/projects/CompletedProjectsExplorer";
import { fetchBackendGet, type PublicContentItem } from "@/lib/api";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import { getCaseStudies } from "@/lib/site-sections";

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
          <CompletedProjectsExplorer
            initialCaseStudies={completedCaseStudies}
            initialCmsCompleted={cmsCompleted}
            initialMeta={csRes.ok ? csRes.meta : null}
            initialError={errorMessage}
          />
        </div>
      </section>
    </div>
  );
}
