import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import {
  DynamicIcon,
  DynamicSectionHeader,
  SafeMediaImage,
  SiteErrorState,
} from "@/components/dynamic/SiteSectionPrimitives";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import {
  formatPublicDate,
  getCertificationBySlug,
  resolveBackendMediaUrl,
  resolveSafeLinkUrl,
} from "@/lib/site-sections";

export const dynamicParams = true;
export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const res = await getCertificationBySlug(params.slug, { revalidate: 60 });
  if (!res.ok) return { title: "Certification" };
  const cert = res.data;
  const badgeUrl = resolveBackendMediaUrl(cert.badge_image_url);
  return {
    title: cert.name,
    description: cert.summary || `${cert.name} issued by ${cert.issuing_body}.`,
    openGraph: {
      title: `${cert.name} | Coral Swift`,
      description: cert.summary || `${cert.name} issued by ${cert.issuing_body}.`,
      type: "article",
      images: badgeUrl ? [{ url: badgeUrl, alt: cert.name }] : [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function CertificationDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const res = await getCertificationBySlug(params.slug, { revalidate: 60 });

  if (!res.ok && res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    return (
      <>
        <DynamicSectionHeader
          eyebrow="CERTIFICATIONS & COMPLIANCE"
          title="Certification unavailable"
          description="We could not retrieve this certification record from the server."
          backHref="/certifications"
          backLabel="Back to Certifications"
        />
        <section className="bg-white py-12 sm:py-16">
          <div className="shell max-w-4xl">
            <SiteErrorState message={res.message} />
          </div>
        </section>
      </>
    );
  }

  const cert = res.data;
  const issuedDate = formatPublicDate(cert.issued_date);
  const validUntil = formatPublicDate(cert.valid_until);
  const verifyHref = resolveSafeLinkUrl(cert.verification_url);

  return (
    <>
      <DynamicSectionHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Certifications", href: "/certifications" },
          { label: cert.name },
        ]}
        eyebrow={cert.category || "CERTIFICATION"}
        title={cert.name}
        description={cert.summary || `Issued by ${cert.issuing_body}`}
        backHref="/certifications"
        backLabel="All Certifications"
      />

      <section className="bg-white py-12 text-navy sm:py-16">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              {cert.description && (
                <div>
                  <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">
                    Certification Overview
                  </h2>
                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                    {cert.description}
                  </p>
                </div>
              )}

              {cert.scope && (
                <div className="border-t border-navy/10 pt-6">
                  <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">
                    Certified Scope
                  </h2>
                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                    {cert.scope}
                  </p>
                </div>
              )}
            </div>

            <aside className="lg:col-span-4">
              <div className="rounded-xl border border-navy/12 bg-[#FAF8F4] p-6 sm:p-7">
                <div className="flex items-center gap-4 border-b border-navy/10 pb-5">
                  {cert.badge_image_url ? (
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-navy/10 bg-white">
                      <SafeMediaImage
                        src={cert.badge_image_url}
                        alt={`${cert.name} badge`}
                        className="object-contain p-1.5"
                        sizes="64px"
                      />
                    </div>
                  ) : (
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white text-[#D8561A]">
                      <DynamicIcon fallback="award" className="h-7 w-7" />
                    </div>
                  )}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D8561A]">
                      {cert.code || "Credential"}
                    </p>
                    <p className="font-heading text-sm font-bold text-navy">
                      {cert.issuing_body}
                    </p>
                  </div>
                </div>

                <dl className="mt-5 space-y-3.5 text-sm">
                  {cert.certificate_number && (
                    <div>
                      <dt className="text-xs text-navy2/70">Certificate Number</dt>
                      <dd className="font-mono font-semibold text-navy">
                        {cert.certificate_number}
                      </dd>
                    </div>
                  )}
                  {issuedDate && (
                    <div>
                      <dt className="text-xs text-navy2/70">Issue Date</dt>
                      <dd className="font-semibold text-navy">{issuedDate}</dd>
                    </div>
                  )}
                  {validUntil && (
                    <div>
                      <dt className="text-xs text-navy2/70">Expiry Date</dt>
                      <dd className="font-semibold text-navy">{validUntil}</dd>
                    </div>
                  )}
                </dl>

                {verifyHref && (
                  <div className="mt-6 border-t border-navy/10 pt-5">
                    <a
                      href={verifyHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#D8561A]"
                    >
                      <span>Verify Certificate</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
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
