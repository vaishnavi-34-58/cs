import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink, Mail, Star } from "lucide-react";
import {
  DynamicSectionHeader,
  SafeMediaImage,
  SiteErrorState,
} from "@/components/dynamic/SiteSectionPrimitives";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import {
  getLeadershipMemberBySlug,
  resolveApprovedCorporateEmail,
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
  const res = await getLeadershipMemberBySlug(params.slug, { revalidate: 60 });
  if (!res.ok) return { title: "Leadership Profile" };
  const member = res.data;
  const photoUrl = resolveBackendMediaUrl(member.photo_url);

  return {
    title: `${member.full_name} | ${member.role_title}`,
    description: member.short_bio || member.bio.slice(0, 160),
    openGraph: {
      title: `${member.full_name} — ${member.role_title} | Coral Swift`,
      description: member.short_bio || member.bio.slice(0, 160),
      type: "profile",
      images: photoUrl ? [{ url: photoUrl, alt: member.full_name }] : [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function LeadershipMemberDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const res = await getLeadershipMemberBySlug(params.slug, { revalidate: 60 });

  if (!res.ok && res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    return (
      <>
        <DynamicSectionHeader
          eyebrow="LEADERSHIP"
          title="Profile unavailable"
          description="We could not retrieve this leadership profile from the server."
          backHref="/leadership"
          backLabel="Back to Leadership"
        />
        <section className="bg-white py-12 sm:py-16">
          <div className="shell max-w-4xl">
            <SiteErrorState message={res.message} />
          </div>
        </section>
      </>
    );
  }

  const member = res.data;
  const linkedinHref = resolveSafeLinkUrl(member.linkedin_url);
  const corporateEmail = resolveApprovedCorporateEmail(member.email);

  return (
    <>
      <DynamicSectionHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Leadership", href: "/leadership" },
          { label: member.full_name },
        ]}
        eyebrow={member.department || "LEADERSHIP"}
        title={member.full_name}
        description={member.role_title}
        backHref="/leadership"
        backLabel="All Leadership Profiles"
      />

      <section className="bg-white py-12 text-navy sm:py-16">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-xl border border-navy/12 bg-[#FAF8F4]">
                <div className="relative aspect-[4/4] w-full bg-[#F4F5F7]">
                  <SafeMediaImage
                    src={member.photo_url}
                    alt={`${member.full_name} — ${member.role_title}`}
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    fallbackLabel={member.full_name}
                  />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    {member.is_featured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-orange/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#C24018]">
                        <Star className="h-3 w-3" aria-hidden="true" />
                        <span>Executive Leadership</span>
                      </span>
                    )}
                    {member.department && (
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-navy">
                        {member.department}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 space-y-2.5">
                    {linkedinHref && (
                      <a
                        href={linkedinHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-navy px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#D8561A]"
                      >
                        <span>LinkedIn Profile</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {corporateEmail && (
                      <a
                        href={`mailto:${corporateEmail}`}
                        className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-navy/20 bg-white px-4 py-2 text-xs font-semibold text-navy transition-colors hover:border-navy hover:bg-soft"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{corporateEmail}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">
                Biography
              </h2>
              {member.short_bio && (
                <p className="mt-3 text-base font-medium leading-relaxed text-navy">
                  {member.short_bio}
                </p>
              )}
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
                {member.bio}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
