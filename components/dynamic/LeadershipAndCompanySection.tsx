"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Calendar,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Star,
} from "lucide-react";
import type { ApiPaginationMeta } from "@/lib/api";
import {
  getLeadershipMembers,
  resolveApprovedCorporateEmail,
  resolveSafeLinkUrl,
  type CompanyInfoPublicOut,
  type LeadershipMemberPublicOut,
} from "@/lib/site-sections";
import {
  SafeMediaImage,
  SiteEmptyState,
  SiteErrorState,
  SiteListControls,
  SiteLoadingCards,
  SitePaginationControls,
} from "./SiteSectionPrimitives";
import { useSiteListQuery } from "./useSiteListQuery";

export function CompanyInfoPanel({
  companyInfo,
}: {
  companyInfo: CompanyInfoPublicOut | null;
}) {
  if (!companyInfo) return null;

  const websiteHref = resolveSafeLinkUrl(companyInfo.website_url);

  return (
    <section
      id="company-profile"
      aria-label="Company Overview"
      className="scroll-mt-24 border-t border-navy/10 bg-white py-12 text-navy sm:py-16"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D8561A]">
              Company Profile
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              {companyInfo.company_name}
            </h2>
            {companyInfo.tagline && (
              <p className="mt-2 text-base font-medium text-navy2">
                {companyInfo.tagline}
              </p>
            )}
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-navy2/90 sm:text-base">
              {companyInfo.overview}
            </p>

            {(companyInfo.vision || companyInfo.mission) && (
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {companyInfo.vision && (
                  <div className="rounded-xl border border-navy/10 bg-[#FAFBFD] p-5">
                    <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
                      Vision
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy2/85">
                      {companyInfo.vision}
                    </p>
                  </div>
                )}
                {companyInfo.mission && (
                  <div className="rounded-xl border border-navy/10 bg-[#FAFBFD] p-5">
                    <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
                      Mission
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy2/85">
                      {companyInfo.mission}
                    </p>
                  </div>
                )}
              </div>
            )}

            {companyInfo.values.length > 0 && (
              <div className="mt-8">
                <h3 className="font-heading text-base font-bold text-navy">
                  Core Values
                </h3>
                <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                  {companyInfo.values.map((val, idx) => {
                    const heading = val.title || val.label || `Value ${idx + 1}`;
                    const desc = val.description || "";
                    return (
                      <li
                        key={`${heading}-${idx}`}
                        className="rounded-lg border border-navy/10 bg-white p-4"
                      >
                        <p className="font-heading text-sm font-bold text-navy">
                          {heading}
                        </p>
                        {desc && (
                          <p className="mt-1 text-xs leading-relaxed text-navy2/80">
                            {desc}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-xl border border-navy/12 bg-[#FAF8F4] p-6 sm:p-8">
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-navy">
                Organization Details
              </h3>
              <dl className="mt-5 space-y-4 text-sm">
                {companyInfo.founded_year && (
                  <div className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-navy2/70">Founded</dt>
                      <dd className="font-semibold text-navy">{companyInfo.founded_year}</dd>
                    </div>
                  </div>
                )}
                {companyInfo.headquarters && (
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-navy2/70">Headquarters</dt>
                      <dd className="font-semibold text-navy">{companyInfo.headquarters}</dd>
                    </div>
                  </div>
                )}
                {companyInfo.registration_number && (
                  <div className="flex items-start gap-3">
                    <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-navy2/70">Registration Number</dt>
                      <dd className="font-mono text-xs font-semibold text-navy">
                        {companyInfo.registration_number}
                      </dd>
                    </div>
                  </div>
                )}
                {companyInfo.contact_email && (
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-navy2/70">Email</dt>
                      <dd>
                        <a
                          href={`mailto:${companyInfo.contact_email.trim()}`}
                          className="font-semibold text-navy underline underline-offset-2 hover:text-[#D8561A]"
                        >
                          {companyInfo.contact_email.trim()}
                        </a>
                      </dd>
                    </div>
                  </div>
                )}
                {companyInfo.contact_phone && (
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-navy2/70">Phone</dt>
                      <dd>
                        <a
                          href={`tel:${companyInfo.contact_phone.replace(/[^+\d]/g, "")}`}
                          className="font-semibold text-navy underline underline-offset-2 hover:text-[#D8561A]"
                        >
                          {companyInfo.contact_phone.trim()}
                        </a>
                      </dd>
                    </div>
                  </div>
                )}
                {websiteHref && (
                  <div className="flex items-start gap-3">
                    <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-navy2/70">Official Website</dt>
                      <dd>
                        <a
                          href={websiteHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-navy underline underline-offset-2 hover:text-[#D8561A]"
                        >
                          {websiteHref}
                        </a>
                      </dd>
                    </div>
                  </div>
                )}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export function LeadershipExplorer({
  initialItems,
  initialMeta,
  initialError,
}: {
  initialItems: LeadershipMemberPublicOut[];
  initialMeta?: ApiPaginationMeta | null;
  initialError?: string | null;
}) {
  const {
    items,
    meta,
    loading,
    error,
    q,
    featuredOnly,
    page,
    hasActiveFilters,
    setPage,
    updateSearch,
    updateFeaturedOnly,
    clearFilters,
    retry,
  } = useSiteListQuery<LeadershipMemberPublicOut>({
    initialItems,
    initialMeta,
    initialError,
    pageSize: 12,
    fetcher: (params, signal) =>
      getLeadershipMembers(params, { revalidate: false, signal }),
  });

  return (
    <div className="space-y-6">
      <SiteListControls
        searchValue={q}
        onSearchChange={updateSearch}
        searchPlaceholder="Search leadership profiles by name, role, or department…"
        featuredOnly={featuredOnly}
        onFeaturedToggle={updateFeaturedOnly}
        totalCount={meta.total}
      />

      {error && <SiteErrorState message={error} onRetry={retry} />}

      {loading ? (
        <SiteLoadingCards count={3} />
      ) : items.length === 0 ? (
        <SiteEmptyState
          title={
            hasActiveFilters
              ? "No matching leadership profiles found"
              : "Leadership profiles are pending publication"
          }
          description={
            hasActiveFilters
              ? "Try adjusting your search query or featured filter."
              : "Published executive leadership biographies and profiles will appear here once finalized and approved."
          }
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearFilters}
          actionHref="/about"
          actionLabel="Back to About Coral Swift"
        />
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((member) => {
              const linkedinHref = resolveSafeLinkUrl(member.linkedin_url);
              const corporateEmail = resolveApprovedCorporateEmail(member.email);

              return (
                <article
                  key={member.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-navy/12 bg-white shadow-xs transition-all duration-200 hover:border-navy/35 hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-navy/10 bg-[#F4F5F7]">
                    <SafeMediaImage
                      src={member.photo_url}
                      alt={`${member.full_name} — ${member.role_title}`}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-top"
                      fallbackLabel={member.full_name}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        {member.department && (
                          <span className="rounded-full bg-[#FAF8F4] px-2.5 py-0.5 text-[11px] font-semibold text-navy">
                            {member.department}
                          </span>
                        )}
                        {member.is_featured && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-orange/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#C24018]">
                            <Star className="h-3 w-3" aria-hidden="true" />
                            <span>Executive</span>
                          </span>
                        )}
                      </div>

                      <h2 className="mt-3 font-heading text-lg font-bold text-navy">
                        <Link
                          href={`/leadership/${encodeURIComponent(member.slug)}`}
                          className="transition-colors hover:text-[#D8561A]"
                        >
                          {member.full_name}
                        </Link>
                      </h2>
                      <p className="mt-0.5 text-xs font-semibold text-[#D8561A]">
                        {member.role_title}
                      </p>

                      {(member.short_bio || member.bio) && (
                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-navy2/85">
                          {member.short_bio || member.bio}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-4">
                      <Link
                        href={`/leadership/${encodeURIComponent(member.slug)}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-[#D8561A]"
                      >
                        <span>View profile</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>

                      <div className="flex items-center gap-3">
                        {corporateEmail && (
                          <a
                            href={`mailto:${corporateEmail}`}
                            aria-label={`Email ${member.full_name}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-navy2 hover:text-[#D8561A]"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Email</span>
                          </a>
                        )}
                        {linkedinHref && (
                          <a
                            href={linkedinHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-navy hover:text-[#D8561A]"
                          >
                            <span>LinkedIn</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <SitePaginationControls
            page={page}
            pages={meta.pages}
            total={meta.total}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}
