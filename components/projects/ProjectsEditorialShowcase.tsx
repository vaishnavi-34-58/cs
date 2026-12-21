"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { PublicContentItem } from "@/lib/api";
import { resolveProjectVisualSet } from "@/lib/project-media";
import {
  type AvailableProjectPublicOut,
  type CaseStudyPublicOut,
} from "@/lib/site-sections";
import {
  SafeMediaImage,
  SiteEmptyState,
  SiteErrorState,
} from "@/components/dynamic/SiteSectionPrimitives";
import { normalizeCompletedProjects } from "./CompletedProjectsExplorer";

function isProjectOpenForCollaboration(
  project: AvailableProjectPublicOut
): boolean {
  if (!project.application_deadline) return true;
  const deadline = new Date(project.application_deadline);
  if (Number.isNaN(deadline.getTime())) return true;
  return deadline.getTime() >= Date.now();
}

function isInScoping(project: AvailableProjectPublicOut): boolean {
  const cat = (project.category ?? "").toLowerCase();
  const sum = (project.summary ?? "").toLowerCase();
  return cat.includes("scoping") || sum.includes("scoping");
}

function extractYear(isoOrDate: string | null | undefined): string {
  if (!isoOrDate) return "—";
  const d = new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return "—";
  return String(d.getFullYear());
}

function formatMetricInline(
  metrics: Array<Record<string, string>> | undefined
): string | null {
  if (!Array.isArray(metrics) || metrics.length === 0) return null;
  const entry = Object.entries(metrics[0] ?? {})[0];
  if (!entry || !entry[0] || !entry[1]) return null;
  return `${entry[1]} ${entry[0]}`;
}

export function ProjectsEditorialShowcase({
  availableProjects,
  caseStudies,
  cmsCompleted = [],
  availableTotal,
  caseStudiesTotal,
  cmsCompletedTotal,
  availableError,
  caseStudiesError,
  initialTab,
}: {
  availableProjects: AvailableProjectPublicOut[];
  caseStudies: CaseStudyPublicOut[];
  cmsCompleted?: PublicContentItem[];
  availableTotal?: number;
  caseStudiesTotal?: number;
  cmsCompletedTotal?: number;
  availableError?: string | null;
  caseStudiesError?: string | null;
  initialTab?: string;
}) {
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

  // Dynamic hero counters that always reflect newly added backend records
  const openPartnersCount =
    typeof availableTotal === "number" && availableTotal > availableProjects.length
      ? availableTotal
      : openAvailableProjects.length;

  const completedCount = Math.max(
    completedRecords.length,
    cmsCompletedTotal ?? 0
  );

  const caseStudiesCount = Math.max(
    caseStudies.length,
    caseStudiesTotal ?? 0
  );

  const domainPills = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const p of openAvailableProjects) {
      const cat = p.category?.trim();
      if (cat && !seen.has(cat.toLowerCase())) {
        seen.add(cat.toLowerCase());
        list.push(cat);
      }
    }
    for (const cs of caseStudies) {
      const ind = cs.industry?.trim();
      if (ind && !seen.has(ind.toLowerCase())) {
        seen.add(ind.toLowerCase());
        list.push(ind);
      }
      if (list.length >= 5) break;
    }
    return list.slice(0, 5);
  }, [openAvailableProjects, caseStudies]);

  const boardPreviewRows = useMemo(() => {
    const rows: Array<{
      id: string;
      title: string;
      category: string;
      badge: string;
      tone: "open" | "completed" | "case";
      href: string;
    }> = [];

    for (const p of openAvailableProjects.slice(0, 4)) {
      rows.push({
        id: `av-${p.id}`,
        title: p.title,
        category: p.category || "Available project",
        badge: "Open",
        tone: "open",
        href: `/projects/${encodeURIComponent(p.slug)}`,
      });
    }
    for (const cp of completedRecords.slice(0, 4)) {
      rows.push({
        id: `cp-${cp.key}`,
        title: cp.title,
        category: cp.industry || cp.category || "Completed project",
        badge: "Completed",
        tone: "completed",
        href: `/projects/completed/${encodeURIComponent(cp.slug)}`,
      });
    }
    for (const cs of caseStudies.slice(0, 4)) {
      if ((cs.category ?? "").toLowerCase().includes("completed")) continue;
      rows.push({
        id: `cs-${cs.id}`,
        title: cs.title,
        category: cs.industry || cs.category || "Case study",
        badge: "Case study",
        tone: "case",
        href: `/case-studies/${encodeURIComponent(cs.slug)}`,
      });
    }
    return rows.slice(0, 10);
  }, [openAvailableProjects, completedRecords, caseStudies]);

  // Map slug -> metrics from backend caseStudies for Completed rows
  const metricsBySlug = useMemo(() => {
    const map = new Map<string, Array<Record<string, string>>>();
    for (const cs of caseStudies) {
      if (cs.metrics?.length) map.set(cs.slug, cs.metrics);
    }
    return map;
  }, [caseStudies]);

  const [caseStudyPage, setCaseStudyPage] = useState<number>(1);
  const CASE_STUDIES_PER_PAGE = 3;

  const totalCaseStudyPages = Math.max(
    1,
    Math.ceil(caseStudies.length / CASE_STUDIES_PER_PAGE)
  );
  const safeCaseStudyPage = Math.min(caseStudyPage, totalCaseStudyPages);
  const paginatedCaseStudies = useMemo(() => {
    const start = (safeCaseStudyPage - 1) * CASE_STUDIES_PER_PAGE;
    return caseStudies.slice(start, start + CASE_STUDIES_PER_PAGE);
  }, [caseStudies, safeCaseStudyPage]);

  return (
    <div className="bg-[#EEF1F5] text-navy">
      {/* FULL-WIDTH DARK NAVY HERO */}
      <section
        aria-labelledby="projects-page-heading"
        className="relative overflow-hidden border-b border-white/10 bg-[#080B2E] py-12 text-white sm:py-16 lg:py-20"
      >
        {/* Subtle dot matrix & radial glow matching reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(62,53,138,0.45),rgba(8,11,46,0.96)_65%)]"
        />

        <div className="shell relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-6">
            <h1
              id="projects-page-heading"
              className="max-w-xl font-heading text-3xl font-bold leading-[1.08] tracking-tight !text-white sm:text-4xl lg:text-[48px]"
            >
              Projects we deliver, and projects{" "}
              <span className="text-[#F37336]">open to you</span>
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
              Browse active engagements open to delivery partners, completed
              enterprise work, and verified case studies.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#available-projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#F37336] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#D8561A] sm:text-sm"
              >
                <span>Browse open projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/collaborate/apply"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/20 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/[0.09] sm:text-sm"
              >
                Join as a delivery partner
              </Link>
            </div>

            {domainPills.length > 0 && (
              <div className="mt-7 flex flex-wrap items-center gap-2">
                {domainPills.map((pill) => (
                  <a
                    key={pill}
                    href="#available-projects"
                    className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white/75 transition-colors hover:border-white/35 hover:text-white"
                  >
                    {pill}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: LAYERED LIVE PROJECT BOARD */}
          <div className="lg:col-span-6">
            <div className="space-y-4 rounded-2xl border border-white/10 bg-gradient-to-br from-[#1C256B] via-[#3B2E7A] to-[#D95D39]/75 p-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] sm:p-5">
              {/* Fully Visible White Panel with Continuous Horizontal Project Scrolling */}
              <div className="w-full overflow-hidden rounded-xl bg-white text-navy shadow-xl">
                <div className="flex items-center justify-between border-b border-line bg-[#F8F9FC] px-3.5 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                    <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                    <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                  </div>
                  <span className="text-[11px] font-medium text-muted">
                    Published projects
                  </span>
                </div>

                {boardPreviewRows.length > 0 ? (
                  <div className="collaborator-marquee-group overflow-x-auto overflow-y-hidden py-3.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    <div className="collaborator-marquee-track animate-collaborator-marquee flex w-max gap-3 px-3.5">
                      {boardPreviewRows.map((row) => (
                        <Link
                          key={row.id}
                          href={row.href}
                          className="group/card flex w-[215px] shrink-0 flex-col justify-between rounded-lg border border-line bg-[#FAFBFD] p-3 transition-colors hover:border-navy/30 hover:bg-white"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`h-2 w-2 rounded-full ${
                                row.tone === "open"
                                  ? "bg-[#14B8A6]"
                                  : row.tone === "completed"
                                    ? "bg-[#818CF8]"
                                    : "bg-[#F37336]"
                              }`}
                              aria-hidden="true"
                            />
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                row.tone === "open"
                                  ? "bg-[#ECFDF5] text-[#0D9488]"
                                  : row.tone === "completed"
                                    ? "bg-[#EEF2FF] text-[#4F46E5]"
                                    : "bg-[#FFF7ED] text-[#C24018]"
                              }`}
                            >
                              {row.badge}
                            </span>
                          </div>
                          <p className="mt-2 truncate font-heading text-xs font-bold text-navy group-hover/card:text-[#D8561A]">
                            {row.title}
                          </p>
                          <p className="mt-0.5 truncate text-[11px] text-muted">
                            {row.category}
                          </p>
                        </Link>
                      ))}

                      {boardPreviewRows.length >= 2 && (
                        <div aria-hidden="true" className="flex gap-3">
                          {boardPreviewRows.map((row) => (
                            <Link
                              key={`${row.id}-dup`}
                              href={row.href}
                              tabIndex={-1}
                              className="group/card flex w-[215px] shrink-0 flex-col justify-between rounded-lg border border-line bg-[#FAFBFD] p-3 transition-colors hover:border-navy/30 hover:bg-white"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`h-2 w-2 rounded-full ${
                                    row.tone === "open"
                                      ? "bg-[#14B8A6]"
                                      : row.tone === "completed"
                                        ? "bg-[#818CF8]"
                                        : "bg-[#F37336]"
                                  }`}
                                />
                                <span
                                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                    row.tone === "open"
                                      ? "bg-[#ECFDF5] text-[#0D9488]"
                                      : row.tone === "completed"
                                        ? "bg-[#EEF2FF] text-[#4F46E5]"
                                        : "bg-[#FFF7ED] text-[#C24018]"
                                  }`}
                                >
                                  {row.badge}
                                </span>
                              </div>
                              <p className="mt-2 truncate font-heading text-xs font-bold text-navy group-hover/card:text-[#D8561A]">
                                {row.title}
                              </p>
                              <p className="mt-0.5 truncate text-[11px] text-muted">
                                {row.category}
                              </p>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="px-4 py-6 text-center text-xs text-muted">
                    Published projects appear here automatically.
                  </div>
                )}
              </div>

              {/* Foreground Dark Glass Live Project Board Card */}
              <div className="relative z-10 w-full rounded-xl border border-white/15 bg-[#0B0F38]/95 p-5 shadow-2xl backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs">
                  <span className="flex items-center gap-2 font-semibold text-white">
                    <span
                      className="h-2 w-2 rounded-full bg-[#2DD4BF]"
                      aria-hidden="true"
                    />
                    <span>Live project board</span>
                  </span>
                  <span className="text-[11px] text-white/55">Live</span>
                </div>

                <dl className="divide-y divide-white/10">
                  <a
                    href="#available-projects"
                    className="group flex items-center justify-between py-3 transition-colors hover:text-[#5EEAD4]"
                  >
                    <dt className="flex items-center gap-2.5 text-xs text-white/80 group-hover:text-white">
                      <span
                        className="h-2 w-2 rounded-full bg-[#2DD4BF]"
                        aria-hidden="true"
                      />
                      <span>Open for partners</span>
                    </dt>
                    <dd className="flex items-center gap-1.5 font-heading text-xl font-bold tabular-nums text-white">
                      <span>{openPartnersCount}</span>
                      <ChevronRight
                        className="h-3.5 w-3.5 text-white/45 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                        aria-hidden="true"
                      />
                    </dd>
                  </a>

                  <a
                    href="#completed-projects"
                    className="group flex items-center justify-between py-3 transition-colors hover:text-[#A5B4FC]"
                  >
                    <dt className="flex items-center gap-2.5 text-xs text-white/80 group-hover:text-white">
                      <span
                        className="h-2 w-2 rounded-full bg-[#818CF8]"
                        aria-hidden="true"
                      />
                      <span>Completed deliveries</span>
                    </dt>
                    <dd className="flex items-center gap-1.5 font-heading text-xl font-bold tabular-nums text-white">
                      <span>{completedCount}</span>
                      <ChevronRight
                        className="h-3.5 w-3.5 text-white/45 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                        aria-hidden="true"
                      />
                    </dd>
                  </a>

                  <a
                    href="#case-studies"
                    className="group flex items-center justify-between pt-3 transition-colors hover:text-[#FDBA74]"
                  >
                    <dt className="flex items-center gap-2.5 text-xs text-white/80 group-hover:text-white">
                      <span
                        className="h-2 w-2 rounded-full bg-[#F37336]"
                        aria-hidden="true"
                      />
                      <span>Published case studies</span>
                    </dt>
                    <dd className="flex items-center gap-1.5 font-heading text-xl font-bold tabular-nums text-white">
                      <span>{caseStudiesCount}</span>
                      <ChevronRight
                        className="h-3.5 w-3.5 text-white/45 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                        aria-hidden="true"
                      />
                    </dd>
                  </a>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT SECTIONS */}
      <div id="all-projects" className="shell space-y-14 py-12 sm:py-16">
        {(availableError || caseStudiesError) && (
          <SiteErrorState message="Some project records could not be refreshed right now. Please try again in a moment." />
        )}

        {/* 1. AVAILABLE PROJECTS (Horizontal Row Cards) */}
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
                Available projects
              </h2>
              <p className="mt-1 text-xs text-muted sm:text-sm">
                Open for partner participation and delivery scoping.
              </p>
            </div>
            <a
              href="#available-projects"
              className="text-xs font-semibold text-[#C24018] transition-colors hover:text-navy"
            >
              View all {openAvailableProjects.length}
            </a>
          </div>

          {openAvailableProjects.length === 0 ? (
            <div className="mt-6">
              <SiteEmptyState
                title="No projects published yet"
                description="New opportunities will appear here once they're released. Share your profile now and we'll contact you when something fits."
                actionHref="/collaborate/apply"
                actionLabel="Submit collaboration profile"
              />
            </div>
          ) : (
            <div className="mt-6 space-y-3">
              {openAvailableProjects.map((project) => {
                const scoping = isInScoping(project);
                return (
                  <article
                    key={project.id}
                    className="group relative flex flex-col gap-4 overflow-hidden rounded-xl border border-navy/10 bg-white p-5 pl-6 shadow-card transition-all hover:border-navy/25 hover:shadow-elevated md:flex-row md:items-center md:justify-between"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-1.5 ${
                        scoping ? "bg-[#F59E0B]" : "bg-[#14B8A6]"
                      }`}
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="font-heading text-base font-bold text-navy transition-colors group-hover:text-[#D8561A]">
                        <Link href={`/projects/${encodeURIComponent(project.slug)}`}>
                          {project.title}
                        </Link>
                      </h3>
                      {(project.summary || project.description) && (
                        <p className="mt-1 line-clamp-1 text-xs text-muted sm:text-sm">
                          {project.summary || project.description}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs md:flex md:items-center md:gap-8">
                      <div>
                        <p className="text-[11px] text-muted">Domain</p>
                        <p className="mt-0.5 font-semibold text-navy">
                          {project.category || "General"}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-muted">Duration</p>
                        <p className="mt-0.5 font-semibold text-navy">
                          {project.timeline || "Ongoing"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 md:justify-end">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          scoping
                            ? "bg-[#FEF3C7] text-[#B45309]"
                            : "bg-[#ECFDF5] text-[#0D9488]"
                        }`}
                      >
                        {scoping ? "In scoping" : "Open"}
                      </span>

                      <Link
                        href={`/projects/${encodeURIComponent(project.slug)}`}
                        className="inline-flex shrink-0 items-center justify-center rounded-lg border border-navy/15 bg-white px-4 py-2 text-xs font-semibold text-navy transition-colors hover:border-navy hover:bg-[#FAFBFD]"
                      >
                        View brief
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* 2. COMPLETED PROJECTS (Year-indexed Table Rows) */}
        <section
          id="completed-projects"
          aria-labelledby="completed-projects-heading"
          className="scroll-mt-24"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="completed-projects-heading"
                className="font-heading text-2xl font-bold tracking-tight text-navy"
              >
                Completed projects
              </h2>
              <p className="mt-1 text-xs text-muted sm:text-sm">
                Delivered engagements, newest first.
              </p>
            </div>
            <Link
              href="/projects/completed"
              className="text-xs font-semibold text-[#C24018] transition-colors hover:text-navy"
            >
              Open directory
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
            <div className="mt-6 divide-y divide-line overflow-hidden rounded-xl border border-navy/10 bg-white shadow-card">
              {completedRecords.map((item) => {
                const year = extractYear(item.publishedAt);
                const metricStr = formatMetricInline(metricsBySlug.get(item.slug));
                const pills = [
                  item.industry,
                  ...(item.tags ?? []),
                ]
                  .filter((v): v is string => Boolean(v && v.trim()))
                  .slice(0, 2);

                return (
                  <Link
                    key={item.key}
                    href={`/projects/completed/${encodeURIComponent(item.slug)}`}
                    className="group grid items-center gap-4 px-6 py-5 transition-colors hover:bg-[#FAFBFD] md:grid-cols-12"
                  >
                    <div className="md:col-span-2">
                      <span className="font-heading text-2xl font-bold tabular-nums text-navy/25">
                        {year}
                      </span>
                    </div>

                    <div className="md:col-span-4">
                      <h3 className="font-heading text-base font-bold text-navy transition-colors group-hover:text-[#D8561A]">
                        {item.title}
                      </h3>
                      {pills.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {pills.map((pill) => (
                            <span
                              key={pill}
                              className="rounded border border-navy/10 bg-[#F5F6FA] px-2 py-0.5 text-[10px] font-medium text-muted"
                            >
                              {pill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="md:col-span-4">
                      {item.summary && (
                        <p className="line-clamp-2 text-xs leading-relaxed text-muted sm:text-sm">
                          {item.summary}
                        </p>
                      )}
                    </div>

                    <div className="md:col-span-2 md:text-right">
                      <span className="text-xs font-semibold text-[#0D9488] sm:text-sm">
                        {metricStr || "Completed"}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* 3. CASE STUDIES (3-Column Grid with Category Pills & Pagination) */}
        <section
          id="case-studies"
          aria-labelledby="case-studies-heading"
          className="scroll-mt-24"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="case-studies-heading"
                className="font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl"
              >
                Case studies
              </h2>
              <p className="mt-1 text-xs text-muted sm:text-sm">
                Real builds, with what we delivered and how.
              </p>
            </div>
            <Link
              href="/case-studies"
              className="inline-flex w-fit items-center gap-2.5 rounded-full border border-navy/15 bg-white px-4 py-2 text-xs font-semibold text-navy shadow-xs transition-colors hover:border-navy/35"
            >
              <span>View all case studies</span>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-navy px-1.5 text-[11px] font-bold text-white tabular-nums">
                {caseStudiesCount}
              </span>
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
            <>
              {/* 3-Column Case Study Cards */}
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {paginatedCaseStudies.map((cs) => {
                  const visuals = resolveProjectVisualSet({
                    slug: cs.slug,
                    title: cs.title,
                    category: cs.category,
                    industry: cs.industry,
                    primaryImageUrl: cs.cover_image_url,
                  });
                  const shortDescription = cs.summary || cs.outcome;
                  const eyebrow = (cs.industry || cs.category || "Case study").toUpperCase();

                  return (
                    <article
                      key={cs.id}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-card transition-all hover:border-navy/25 hover:shadow-elevated"
                    >
                      <Link
                        href={`/case-studies/${encodeURIComponent(cs.slug)}`}
                        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-line bg-[#080B2E]"
                      >
                        <SafeMediaImage
                          src={visuals.featured}
                          alt={cs.title}
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C24018]">
                            {eyebrow}
                          </p>
                          <h3 className="mt-1.5 font-heading text-lg font-bold text-navy">
                            <Link
                              href={`/case-studies/${encodeURIComponent(cs.slug)}`}
                              className="transition-colors hover:text-[#D8561A]"
                            >
                              {cs.title}
                            </Link>
                          </h3>
                          {shortDescription && (
                            <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted sm:text-sm">
                              {shortDescription}
                            </p>
                          )}

                          {cs.tags.length > 0 && (
                            <ul className="mt-4 flex flex-wrap gap-1.5">
                              {cs.tags.slice(0, 3).map((tag) => (
                                <li
                                  key={tag}
                                  className="rounded-full border border-line bg-[#FAFBFD] px-2.5 py-0.5 text-[11px] font-medium text-muted"
                                >
                                  {tag}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        <div className="mt-5 border-t border-line pt-4">
                          <Link
                            href={`/case-studies/${encodeURIComponent(cs.slug)}`}
                            className="flex items-center justify-between text-xs font-semibold text-[#C24018] transition-colors hover:text-navy"
                          >
                            <span>Read case study</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Pagination Footer */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-muted sm:text-sm">
                  Showing {paginatedCaseStudies.length} of {caseStudies.length}{" "}
                  case studies
                </p>

                {totalCaseStudyPages > 1 && (
                  <nav
                    aria-label="Case studies pagination"
                    className="flex items-center gap-1.5"
                  >
                    {Array.from(
                      { length: totalCaseStudyPages },
                      (_, idx) => idx + 1
                    ).map((pageNum) => {
                      const active = pageNum === safeCaseStudyPage;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => setCaseStudyPage(pageNum)}
                          aria-current={active ? "page" : undefined}
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-lg text-xs font-semibold transition-colors ${
                            active
                              ? "bg-navy text-white shadow-xs"
                              : "border border-navy/15 bg-white text-navy hover:border-navy/35"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      disabled={safeCaseStudyPage >= totalCaseStudyPages}
                      onClick={() =>
                        setCaseStudyPage((p) =>
                          Math.min(totalCaseStudyPages, p + 1)
                        )
                      }
                      aria-label="Next case studies page"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-navy/15 bg-white text-navy transition-colors hover:border-navy/35 disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </nav>
                )}
              </div>
            </>
          )}
        </section>
      </div>

      {/* CLOSING CTA SECTION */}
      <section
        aria-labelledby="projects-closing-cta-heading"
        className="bg-[#080B2E] py-12 text-white sm:py-14"
      >
        <div className="shell flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h2
              id="projects-closing-cta-heading"
              className="font-heading text-2xl font-bold tracking-tight !text-white sm:text-[28px]"
            >
              Have a project in mind?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/75 sm:text-base">
              Tell us what you need and we&apos;ll scope timelines and team fit.
            </p>
          </div>

          <Link
            href="/contact?enquiry=Project+Enquiry"
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#F37336] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#D8561A] sm:text-sm"
          >
            Contact Coral Swift
          </Link>
        </div>
      </section>
    </div>
  );
}
