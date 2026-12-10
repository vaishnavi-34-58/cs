import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Calendar, CheckCircle2 } from "lucide-react";
import {
  DynamicIcon,
  DynamicSectionHeader,
  SiteErrorState,
} from "@/components/dynamic/SiteSectionPrimitives";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import { formatPublicDate, getSecurityItemBySlug } from "@/lib/site-sections";

export const dynamicParams = true;
export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const res = await getSecurityItemBySlug(params.slug, { revalidate: 60 });
  if (!res.ok) return { title: "Security & Data Handling" };
  const item = res.data;
  return {
    title: item.title,
    description: item.summary || item.description.slice(0, 160),
    openGraph: {
      title: `${item.title} | Coral Swift`,
      description: item.summary || item.description.slice(0, 160),
      type: "article",
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function SecurityDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const res = await getSecurityItemBySlug(params.slug, { revalidate: 60 });

  if (!res.ok && res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    return (
      <>
        <DynamicSectionHeader
          eyebrow="SECURITY & DATA HANDLING"
          title="Security information unavailable"
          description="We could not retrieve this security record from the server."
          backHref="/security"
          backLabel="Back to Security & Data Handling"
        />
        <section className="bg-white py-12 sm:py-16">
          <div className="shell max-w-4xl">
            <SiteErrorState message={res.message} />
          </div>
        </section>
      </>
    );
  }

  const item = res.data;
  const reviewedDate = formatPublicDate(item.last_reviewed_at);

  return (
    <>
      <DynamicSectionHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Security & Data Handling", href: "/security" },
          { label: item.title },
        ]}
        eyebrow={item.category || "SECURITY & DATA HANDLING"}
        title={item.title}
        description={item.summary || item.description}
        backHref="/security"
        backLabel="All Security & Data Handling"
      />

      <section className="bg-white py-12 text-navy sm:py-16">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div>
                <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">
                  Practice Overview
                </h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                  {item.description}
                </p>
              </div>

              {item.controls.length > 0 && (
                <div className="border-t border-navy/10 pt-6">
                  <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">
                    Implemented Controls
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {item.controls.map((ctrl) => (
                      <li
                        key={ctrl}
                        className="flex items-start gap-3 rounded-lg border border-navy/10 bg-[#FAFBFD] px-4 py-3 text-sm text-navy2"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]"
                          aria-hidden="true"
                        />
                        <span>{ctrl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <aside className="lg:col-span-4">
              <div className="rounded-xl border border-navy/12 bg-[#FAF8F4] p-6 sm:p-7">
                <div className="flex items-center gap-3 border-b border-navy/10 pb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#D8561A]">
                    <DynamicIcon name={item.icon} fallback="lock" className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D8561A]">
                      Category
                    </p>
                    <p className="font-heading text-sm font-bold text-navy">
                      {item.category || "Security Practice"}
                    </p>
                  </div>
                </div>

                {item.compliance_frameworks.length > 0 && (
                  <div className="mt-5">
                    <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-navy">
                      Aligned Frameworks
                    </h3>
                    <ul className="mt-2.5 flex flex-wrap gap-1.5">
                      {item.compliance_frameworks.map((fw) => (
                        <li
                          key={fw}
                          className="rounded-md border border-navy/15 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-navy"
                        >
                          {fw}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {reviewedDate && (
                  <div className="mt-5 flex items-center gap-2 border-t border-navy/10 pt-4 text-xs text-navy2">
                    <Calendar className="h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
                    <span>Last reviewed: {reviewedDate}</span>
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
