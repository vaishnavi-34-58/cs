"use client";

import Link from "next/link";
import { useEffect, useMemo } from "react";
import { ArrowRight } from "lucide-react";
import type { PublicContentItem } from "@/lib/api";
import { resolveProjectVisualSet } from "@/lib/project-media";
import {
  formatPublicDate,
  type AvailableProjectPublicOut,
  type CaseStudyPublicOut,
} from "@/lib/site-sections";
import {
  SafeMediaImage,
  SiteEmptyState,
  SiteErrorState,
} from "@/components/dynamic/SiteSectionPrimitives";
import { normalizeCompletedProjects } from "./CompletedProjectsExplorer";
import { ProjectListingCard } from "./ProjectListingCard";

const SECTION_ANCHORS = [
  { href: "#all-projects", label: "All Projects" },
  { href: "#available-projects", label: "Available Projects" },
  { href: "#completed-projects", label: "Completed Projects" },
  { href: "#case-studies", label: "Case Studies" },
];

function isProjectOpenForCollaboration(
  project: AvailableProjectPublicOut
): boolean {
  if (!project.application_deadline) return true;
  const deadline = new Date(project.application_deadline);
  if (Number.isNaN(deadline.getTime())) return true;
  return deadline.getTime() >= Date.now();
}

function getAvailabilityStatus(project: AvailableProjectPublicOut): string {
  if (project.application_deadline) {
    const deadline = new Date(project.application_deadline);
    if (!Number.isNaN(deadline.getTime())) {
      return deadline.getTime() < Date.now()
        ? "Application window closed"
        : "Open for engagement";
    }
  }
  return "Open for engagement";
}

export function ProjectsEditorialShowcase({
  availableProjects,
  caseStudies,
  cmsCompleted = [],
  availableError,
  caseStudiesError,
  initialTab,
}: {
  availableProjects: AvailableProjectPublicOut[];
  caseStudies: CaseStudyPublicOut[];
  cmsCompleted?: PublicContentItem[];
  availableError?: string | null;
  caseStudiesError?: string | null;
  initialTab?: string;
}) {
  // Smooth-scroll to a section when arriving via ?tab=... or #hash link
  useEffect(() => {
    const rawHash = window.location.hash.replace(/^#/, "");
    const mappedTab =
      rawHash ||
      (initialTab === "available"
        ? "available-projects"
        : initialTab === "completed"
          ? "completed-projects"
          : initialTab === "case-studies" || initialTab === "case_studies"
            ? "case-studies"
            : "");
    if (!mappedTab) return;
    const el = document.getElementById(mappedTab);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [initialTab]);

  const openAvailableProjects = useMemo(
    () => availableProjects.filter(isProjectOpenForCollaboration),
    [availableProjects]
  );

  // Separate records categorized specifically as completed projects
  const completedFromBackend = useMemo(
    () =>
      caseStudies.filter((cs) =>
        (cs.category ?? "").toLowerCase().includes("completed")
      ),
    [caseStudies]
  );

  const completedRecords = useMemo(
    () => normalizeCompletedProjects(completedFromBackend, cmsCompleted),
    [completedFromBackend, cmsCompleted]
  );

  return (
    <div className="bg-[#EEF1F5] py-8 sm:py-12 lg:py-14">
      <div className="shell space-y-8 sm:space-y-12">
        {/* HERO BANNER & SECTION ANCHOR NAVIGATION */}
        <section
          aria-labelledby="projects-page-heading"
          className="relative overflow-hidden rounded-2xl bg-[#080B2E] p-7 text-white shadow-[0_18px_50px_-18px_rgba(8,11,46,0.35)] sm:p-10 lg:p-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#F37336]"
          />

          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h1
                id="projects-page-heading"
                className="font-heading text-3xl font-bold leading-[1.08] tracking-tight !text-white sm:text-4xl lg:text-[46px]"
              >
                Projects
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                Explore active collaboration opportunities, completed enterprise deliveries, and published case studies coordinated across Coral Swift&apos;s delivery network.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-4">
              <a
                href="#available-projects"
                className="group rounded-xl border border-white/15 bg-white/[0.05] p-4 transition-colors hover:border-[#F37336]/80 hover:bg-white/[0.09]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75">
                  Available
                </p>
                <p className="mt-1 font-heading text-2xl font-bold text-white tabular-nums">
                  {openAvailableProjects.length}
                </p>
              </a>
              <a
                href="#completed-projects"
                className="group rounded-xl border border-white/15 bg-white/[0.05] p-4 transition-colors hover:border-white/40 hover:bg-white/[0.09]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75">
                  Completed
                </p>
                <p className="mt-1 font-heading text-2xl font-bold text-white tabular-nums">
                  {completedRecords.length}
                </p>
              </a>
            </div>
          </div>

          <nav
            aria-label="Project sections"
            className="mt-8 flex items-center gap-3 overflow-x-auto border-t border-white/12 pt-6 sm:flex-wrap sm:overflow-visible"
          >
            {SECTION_ANCHORS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 rounded-full border border-white/18 bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/90 transition-colors hover:border-[#F37336] hover:bg-[#F37336] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </section>

        {/* Backend Error States if any */}
        {(availableError || caseStudiesError) && (
          <div className="space-y-3">
            {availableError && <SiteErrorState message={availableError} />}
            {caseStudiesError && <SiteErrorState message={caseStudiesError} />}
          </div>
        )}

        {/* MAIN WHITE PORTFOLIO DIRECTORY (#all-projects -> Available Projects -> Completed Projects -> Case Studies) */}
        <div
          id="all-projects"
          className="scroll-mt-24 space-y-14 rounded-2xl bg-white p-6 shadow-[0_14px_45px_-18px_rgba(8,11,46,0.1)] sm:p-10 lg:p-14"
        >
          {/* 1. AVAILABLE PROJECTS */}
          <section
            id="available-projects"
            aria-labelledby="available-projects-heading"
            className="scroll-mt-24"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="available-projects-heading"
                  className="font-heading text-2xl font-bold tracking-tight text-navy"
                >
                  Available Projects
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-navy2/75 sm:text-sm">
                Active engagements open for partner participation and delivery scoping.
              </p>
            </div>

            {openAvailableProjects.length === 0 ? (
              <div className="mt-6">
                <SiteEmptyState
                  title="No available projects published right now"
                  description="Published project opportunities will appear here once opened for partner collaboration."
                  actionHref="/collaborate/apply"
                  actionLabel="Submit Collaboration Profile"
                />
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                {openAvailableProjects.map((project) => {
                  const visuals = resolveProjectVisualSet({
                    slug: project.slug,
                    title: project.title,
                    category: project.category,
                    primaryImageUrl: project.image_url,
                  });
                  const status = getAvailabilityStatus(project);
                  const deadlineStr = formatPublicDate(
                    project.application_deadline
                  );

                  return (
                    <ProjectListingCard
                      key={project.id}
                      href={`/projects/${encodeURIComponent(project.slug)}`}
                      imageSrc={visuals.featured}
                      title={project.title}
                      primaryBadge={project.category || "Available Project"}
                      statusLabel={status}
                      statusTone="orange"
                      summary={project.summary || project.description}
                      capabilities={project.required_capabilities}
                      metaLine={
                        deadlineStr ? `Deadline: ${deadlineStr}` : null
                      }
                      ctaLabel="View Details"
                    />
                  );
                })}
              </div>
            )}
          </section>

          {/* 2. COMPLETED PROJECTS */}
          <section
            id="completed-projects"
            aria-labelledby="completed-projects-heading"
            className="scroll-mt-24 border-t border-line pt-12"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="completed-projects-heading"
                  className="font-heading text-2xl font-bold tracking-tight text-navy"
                >
                  Completed Projects
                </h2>
              </div>
              <Link
                href="/projects/completed"
                className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-navy hover:text-[#D8561A]"
              >
                <span>Dedicated directory</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {completedRecords.length === 0 ? (
              <div className="mt-6">
                <SiteEmptyState
                  title="No completed projects published yet"
                  description="Completed delivery engagements will appear here once published."
                  actionHref="/collaborate"
                  actionLabel="Explore Collaboration"
                />
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                {completedRecords.map((item) => {
                  const publishedDate = formatPublicDate(item.publishedAt);
                  return (
                    <ProjectListingCard
                      key={item.key}
                      href={`/projects/completed/${encodeURIComponent(item.slug)}`}
                      imageSrc={item.imageSrc}
                      title={item.title}
                      primaryBadge={
                        item.industry || item.category || "Completed Project"
                      }
                      statusLabel={publishedDate || "Completed"}
                      statusTone="neutral"
                      summary={item.summary}
                      capabilities={item.tags}
                      ctaLabel="View Project"
                    />
                  );
                })}
              </div>
            )}
          </section>

          {/* 3. CASE STUDIES (Only title, ~2-line description, and Read Case Study link) */}
          <section
            id="case-studies"
            aria-labelledby="case-studies-heading"
            className="scroll-mt-24 border-t border-line pt-12"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="case-studies-heading"
                  className="font-heading text-2xl font-bold tracking-tight text-navy"
                >
                  Case Studies
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-navy hover:text-[#D8561A]"
              >
                <span>All case studies</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {caseStudies.length === 0 ? (
              <div className="mt-6">
                <SiteEmptyState
                  title="No published case studies yet"
                  description="Verified project case studies will appear here once finalized for public release."
                  actionHref="/services"
                  actionLabel="Explore Solutions"
                />
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-7 lg:grid-cols-2">
                {caseStudies.slice(0, 6).map((cs) => {
                  const visuals = resolveProjectVisualSet({
                    slug: cs.slug,
                    title: cs.title,
                    category: cs.category,
                    industry: cs.industry,
                    primaryImageUrl: cs.cover_image_url,
                  });
                  const shortDescription = cs.summary || cs.outcome;

                  return (
                    <article
                      key={cs.id}
                      className="flex flex-col overflow-hidden rounded-xl border border-navy/12 bg-[#FAFBFD] transition-all duration-200 hover:border-navy/35 hover:bg-white hover:shadow-card sm:flex-row"
                    >
                      <Link
                        href={`/case-studies/${encodeURIComponent(cs.slug)}`}
                        className="group relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-navy/10 bg-[#EAECF2] sm:aspect-auto sm:w-48 sm:border-b-0 sm:border-r"
                      >
                        <SafeMediaImage
                          src={visuals.featured}
                          alt={cs.title}
                          sizes="(max-width: 640px) 100vw, 200px"
                          className="object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <h3 className="font-heading text-lg font-bold text-navy">
                            <Link
                              href={`/case-studies/${encodeURIComponent(cs.slug)}`}
                              className="transition-colors hover:text-[#D8561A]"
                            >
                              {cs.title}
                            </Link>
                          </h3>

                          {shortDescription && (
                            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-navy2/80">
                              {shortDescription}
                            </p>
                          )}
                        </div>

                        <div className="mt-5 border-t border-navy/10 pt-3.5">
                          <Link
                            href={`/case-studies/${encodeURIComponent(cs.slug)}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-navy transition-colors hover:text-[#D8561A]"
                          >
                            <span>Read Case Study</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        {/* CLOSING CTA SECTION */}
        <section
          aria-labelledby="projects-closing-cta-heading"
          className="relative overflow-hidden rounded-2xl bg-[#080B2E] p-8 text-white shadow-[0_18px_50px_-18px_rgba(8,11,46,0.35)] sm:p-10 lg:p-14"
        >
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2
                id="projects-closing-cta-heading"
                className="font-heading text-2xl font-bold tracking-tight !text-white sm:text-3xl"
              >
                Discuss Your Project With Coral Swift
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                Share your software engineering, cloud, or operational requirements with our team to explore scoping, delivery timelines, and team alignment.
              </p>
            </div>

            <Link
              href="/contact?enquiry=Project+Enquiry"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#F37336] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#D8561A]"
            >
              <span>Contact Coral Swift</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
