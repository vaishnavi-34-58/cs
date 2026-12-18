import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { CertificationsExplorer } from "@/components/dynamic/CertificationsExplorer";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import { getCertifications } from "@/lib/site-sections";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Certifications & Compliance",
  description:
    "View confirmed corporate certifications, issuing authorities, verification links, and scope published by Coral Swift.",
  openGraph: {
    title: "Certifications & Compliance | Coral Swift",
    description:
      "Published compliance credentials and verification references for Coral Swift.",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
};

const BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Certifications & Compliance" },
];

export default async function CertificationsPage() {
  const res = await getCertifications({ page: 1, page_size: 12 }, { revalidate: false });

  return (
    <>
      <section className="border-b border-navy/10 bg-[#F7F8FB] py-10 text-navy sm:py-14">
        <div className="shell">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-navy2/65">
              {BREADCRUMBS.map((item, idx) => {
                const isLast = idx === BREADCRUMBS.length - 1;
                return (
                  <li key={item.label} className="flex items-center gap-1.5">
                    {idx > 0 && (
                      <ChevronRight className="h-3.5 w-3.5 opacity-55" aria-hidden="true" />
                    )}
                    {item.href && !isLast ? (
                      <Link href={item.href} className="transition-colors hover:text-navy">
                        {item.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="font-semibold text-navy">
                        {item.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#D8561A] uppercase">
                ASSURANCE &amp; GOVERNANCE
              </p>
              <h1 className="mt-3 max-w-2xl font-heading text-3xl font-bold leading-[1.08] tracking-tight text-navy sm:text-4xl lg:text-[46px]">
                Certifications &amp; Compliance
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-navy2/80 sm:text-lg">
                Published project completion credentials and compliance records verified for formal client and governance review.
              </p>
            </div>

            <div
              aria-hidden="true"
              className="hidden lg:col-span-5 lg:flex lg:items-center lg:justify-end"
            >
              <div className="relative h-48 w-full max-w-[360px]">
                {/* Abstract overlapping geometric credential layers in Coral Swift navy, white, and orange */}
                <div className="absolute top-2 right-12 h-36 w-52 rounded-lg border border-navy/10 bg-navy/[0.04]" />
                <div className="absolute top-6 right-6 h-36 w-56 rounded-lg border border-navy/12 bg-white p-5 shadow-[0_14px_34px_rgba(8,11,46,0.06)]">
                  <div className="flex items-center justify-between">
                    <span className="h-1.5 w-14 rounded-full bg-navy/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F37336]" />
                  </div>
                  <div className="mt-5 space-y-2.5">
                    <div className="h-2.5 w-36 rounded-full bg-navy/85" />
                    <div className="h-2 w-28 rounded-full bg-navy/15" />
                    <div className="h-2 w-20 rounded-full bg-navy/10" />
                  </div>
                  <div className="mt-6 flex items-center gap-2 border-t border-navy/10 pt-3">
                    <span className="h-4 w-4 rounded-full border-2 border-[#F37336] bg-[#F37336]/15" />
                    <span className="h-1.5 w-20 rounded-full bg-navy/20" />
                  </div>
                </div>
                <div className="absolute right-0 bottom-0 flex h-24 w-40 flex-col justify-between rounded-lg border border-white/15 bg-[#080B2E] p-4 shadow-[0_18px_36px_rgba(8,11,46,0.18)]">
                  <span className="h-1.5 w-12 rounded-full bg-[#F37336]" />
                  <div className="space-y-1.5">
                    <span className="block h-2 w-24 rounded-full bg-white/85" />
                    <span className="block h-1.5 w-16 rounded-full bg-white/30" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 sm:py-14">
        <div className="shell">
          <CertificationsExplorer
            initialItems={res.ok && Array.isArray(res.data) ? res.data : []}
            initialMeta={res.ok ? res.meta : null}
            initialError={!res.ok ? res.message : null}
          />
        </div>
      </section>
    </>
  );
}
