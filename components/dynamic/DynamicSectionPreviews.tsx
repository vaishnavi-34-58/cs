import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  resolveSafeLinkUrl,
  type AvailableProjectPublicOut,
  type CertificationPublicOut,
  type LeadershipMemberPublicOut,
} from "@/lib/site-sections";
import { DynamicIcon, SafeMediaImage } from "./SiteSectionPrimitives";

export function AvailableProjectsPreviewStrip({
  projects,
}: {
  projects: AvailableProjectPublicOut[];
}) {
  if (projects.length === 0) return null;

  return (
    <section
      id="available-projects"
      aria-label="Published available projects"
      className="scroll-mt-24 border-t border-navy/10 bg-[#FAFBFD] py-12 text-navy sm:py-16"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              Available Projects
            </h2>
            <p className="mt-2 text-sm text-navy2/80 sm:text-base">
              Published project scopes open for qualified delivery teams.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-[#D8561A]"
          >
            <span>Browse all projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {projects.slice(0, 3).map((project) => {
            const ctaHref = resolveSafeLinkUrl(project.cta_url);
            return (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-xl border border-navy/12 bg-white p-6 shadow-xs"
              >
                <div>
                  <span className="rounded-full bg-[#FAF8F4] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-navy">
                    {project.category}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                    <Link
                      href={`/projects/${encodeURIComponent(project.slug)}`}
                      className="hover:text-[#D8561A]"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  {(project.summary || project.description) && (
                    <p className="mt-2 line-clamp-3 text-sm text-navy2/85">
                      {project.summary || project.description}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-navy/10 pt-4 text-xs font-semibold">
                  <Link
                    href={`/projects/${encodeURIComponent(project.slug)}`}
                    className="inline-flex items-center gap-1 text-navy hover:text-[#D8561A]"
                  >
                    <span>View project</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  {ctaHref && (
                    <Link href={ctaHref} className="text-[#D8561A] hover:text-navy">
                      {project.cta_label || "Apply"}
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function LeadershipPreviewStrip({
  members,
}: {
  members: LeadershipMemberPublicOut[];
}) {
  if (members.length === 0) return null;

  return (
    <section
      id="leadership"
      aria-label="Leadership Team"
      className="scroll-mt-24 border-t border-navy/10 bg-white py-12 text-navy sm:py-16"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              Leadership Team
            </h2>
          </div>
          <Link
            href="/leadership"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-[#D8561A]"
          >
            <span>All leadership profiles</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {members.slice(0, 3).map((member) => (
            <Link
              key={member.id}
              href={`/leadership/${encodeURIComponent(member.slug)}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-navy/12 bg-[#FAFBFD] transition-all hover:border-navy/35 hover:bg-white hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full bg-[#F4F5F7]">
                <SafeMediaImage
                  src={member.photo_url}
                  alt={member.full_name}
                  className="object-cover object-top"
                  fallbackLabel={member.full_name}
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-base font-bold text-navy group-hover:text-[#D8561A]">
                  {member.full_name}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[#D8561A]">
                  {member.role_title}
                </p>
                {member.short_bio && (
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-navy2/85">
                    {member.short_bio}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CertificationsPreviewStrip({
  certifications,
}: {
  certifications: CertificationPublicOut[];
}) {
  if (certifications.length === 0) return null;

  return (
    <section
      id="certifications"
      aria-label="Certifications and Compliance"
      className="scroll-mt-24 border-t border-navy/10 bg-[#FAFBFD] py-12 text-navy sm:py-16"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              Certifications &amp; Compliance
            </h2>
          </div>
          <Link
            href="/certifications"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-[#D8561A]"
          >
            <span>View all certifications</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.slice(0, 3).map((cert) => (
            <Link
              key={cert.id}
              href={`/certifications/${encodeURIComponent(cert.slug)}`}
              className="group flex items-start gap-4 rounded-xl border border-navy/12 bg-white p-5 transition-all hover:border-navy/35 hover:shadow-md"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FAF8F4] text-[#D8561A]">
                <DynamicIcon fallback="award" className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-heading text-sm font-bold text-navy group-hover:text-[#D8561A]">
                  {cert.name}
                </h3>
                <p className="mt-1 text-xs text-navy2/75">{cert.issuing_body}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
