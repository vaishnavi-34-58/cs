"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Briefcase, CheckCircle2, Layers } from "lucide-react";
import type { PublicContentItem } from "@/lib/api";
import { resolveProjectVisualSet } from "@/lib/project-media";
import {
  formatPublicDate,
  resolveCaseStudyClientDisplay,
  type AvailableProjectPublicOut,
  type CaseStudyPublicOut,
} from "@/lib/site-sections";
import { SafeMediaImage, SiteEmptyState, SiteErrorState } from "@/components/dynamic/SiteSectionPrimitives";
import { normalizeCompletedProjects } from "./CompletedProjectsExplorer";
import {
  collectUniqueFilterOptions,
  matchesSearchFragments,
  ProjectAttributeFilterBar,
} from "./ProjectAttributeFilterBar";

export type ProjectCategoryTab =
  | "all"
  | "available"
  | "completed"
  | "case-studies";

type ShowcaseCardItem = {
  key: string;
  title: string;
  categoryLabel: string;
  summary: string;
  href: string;
  imageSrc: string;
  typeTag: "Available Project" | "Completed Project" | "Case Study";
};

const TABS: Array<{ id: ProjectCategoryTab; label: string }> = [
  { id: "all", label: "All Projects" },
  { id: "available", label: "Available Projects" },
  { id: "completed", label: "Completed Projects" },
  { id: "case-studies", label: "Case Studies" },
];

function resolveInitialTab(rawTab?: string): ProjectCategoryTab {
  if (!rawTab) return "all";
  const norm = rawTab.trim().toLowerCase();
  if (norm === "available") return "available";
  if (norm === "completed") return "completed";
  if (norm === "case-studies" || norm === "case_studies") return "case-studies";
  return "all";
}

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
  const [activeTab, setActiveTab] = useState<ProjectCategoryTab>(() =>
    resolveInitialTab(initialTab)
  );

  // Separate filtering state for Available Projects
  const [availSearch, setAvailSearch] = useState("");
  const [availCategory, setAvailCategory] = useState("");
  const [availCapability, setAvailCapability] = useState("");
  const [availEngagement, setAvailEngagement] = useState("");
  const [availTimeline, setAvailTimeline] = useState("");

  // Separate filtering state for Completed Projects
  const [compSearch, setCompSearch] = useState("");
  const [compIndustry, setCompIndustry] = useState("");
  const [compCategory, setCompCategory] = useState("");
  const [compTag, setCompTag] = useState("");

  const openAvailableProjects = useMemo(
    () => availableProjects.filter(isProjectOpenForCollaboration),
    [availableProjects]
  );

  const availCategoryOptions = useMemo(
    () => collectUniqueFilterOptions(openAvailableProjects.map((p) => p.category)),
    [openAvailableProjects]
  );
  const availCapabilityOptions = useMemo(
    () =>
      collectUniqueFilterOptions(
        openAvailableProjects.flatMap((p) => p.required_capabilities)
      ),
    [openAvailableProjects]
  );
  const availEngagementOptions = useMemo(
    () =>
      collectUniqueFilterOptions(
        openAvailableProjects.map((p) => p.engagement_type)
      ),
    [openAvailableProjects]
  );
  const availTimelineOptions = useMemo(
    () => collectUniqueFilterOptions(openAvailableProjects.map((p) => p.timeline)),
    [openAvailableProjects]
  );

  const filteredAvailableProjects = useMemo(
    () =>
      openAvailableProjects.filter((p) => {
        if (availCategory && p.category.trim() !== availCategory) return false;
        if (
          availCapability &&
          !p.required_capabilities.some((c) => c.trim() === availCapability)
        ) {
          return false;
        }
        if (
          availEngagement &&
          (p.engagement_type?.trim() ?? "") !== availEngagement
        ) {
          return false;
        }
        if (availTimeline && (p.timeline?.trim() ?? "") !== availTimeline) {
          return false;
        }
        if (
          !matchesSearchFragments(availSearch, [
            p.title,
            p.summary,
            p.description,
            p.scope,
            p.category,
            p.location,
            p.engagement_type,
            p.timeline,
            ...p.required_capabilities,
          ])
        ) {
          return false;
        }
        return true;
      }),
    [
      openAvailableProjects,
      availCategory,
      availCapability,
      availEngagement,
      availTimeline,
      availSearch,
    ]
  );

  const availFiltersActive = Boolean(
    availSearch.trim() ||
      availCategory ||
      availCapability ||
      availEngagement ||
      availTimeline
  );

  const clearAvailableFilters = () => {
    setAvailSearch("");
    setAvailCategory("");
    setAvailCapability("");
    setAvailEngagement("");
    setAvailTimeline("");
  };

  // Separate records categorized specifically as completed projects vs broader case studies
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

  const compIndustryOptions = useMemo(
    () => collectUniqueFilterOptions(completedRecords.map((r) => r.industry)),
    [completedRecords]
  );
  const compCategoryOptions = useMemo(
    () => collectUniqueFilterOptions(completedRecords.map((r) => r.category)),
    [completedRecords]
  );
  const compTagOptions = useMemo(
    () => collectUniqueFilterOptions(completedRecords.flatMap((r) => r.tags)),
    [completedRecords]
  );

  const filteredCompletedRecords = useMemo(
    () =>
      completedRecords.filter((r) => {
        if (compIndustry && r.industry !== compIndustry) return false;
        if (compCategory && r.category !== compCategory) return false;
        if (compTag && !r.tags.includes(compTag)) return false;
        if (!matchesSearchFragments(compSearch, r.searchableText)) return false;
        return true;
      }),
    [completedRecords, compIndustry, compCategory, compTag, compSearch]
  );

  const compFiltersActive = Boolean(
    compSearch.trim() || compIndustry || compCategory || compTag
  );

  const clearCompletedFilters = () => {
    setCompSearch("");
    setCompIndustry("");
    setCompCategory("");
    setCompTag("");
  };

  // Convert live items into unified image-led showcase items (zero fabricated data)
  const availableCards: ShowcaseCardItem[] = useMemo(
    () =>
      availableProjects.map((p) => {
        const visuals = resolveProjectVisualSet({
          slug: p.slug,
          title: p.title,
          category: p.category,
          primaryImageUrl: p.image_url,
        });
        return {
          key: `avail-${p.id}`,
          title: p.title,
          categoryLabel: p.category || "Available Project",
          summary: p.summary || p.description,
          href: `/projects/${encodeURIComponent(p.slug)}`,
          imageSrc: visuals.featured,
          typeTag: "Available Project",
        };
      }),
    [availableProjects]
  );

  const completedCards: ShowcaseCardItem[] = useMemo(() => {
    const fromCaseStudies: ShowcaseCardItem[] = completedFromBackend.map((cs) => {
      const visuals = resolveProjectVisualSet({
        slug: cs.slug,
        title: cs.title,
        category: cs.category,
        industry: cs.industry,
        primaryImageUrl: cs.cover_image_url,
      });
      return {
        key: `comp-${cs.id}`,
        title: cs.title,
        categoryLabel: cs.industry || cs.category || "Completed Project",
        summary: cs.summary || cs.outcome,
        href: `/projects/completed/${encodeURIComponent(cs.slug)}`,
        imageSrc: visuals.featured,
        typeTag: "Completed Project",
      };
    });

    const fromCms: ShowcaseCardItem[] = cmsCompleted.map((item) => {
      const visuals = resolveProjectVisualSet({
        slug: item.slug,
        title: item.title,
        category: item.category,
        primaryImageUrl: item.image_url,
      });
      return {
        key: `cms-comp-${item.slug}`,
        title: item.title,
        categoryLabel: item.category || "Completed Project",
        summary: item.summary || "",
        href: `/projects/completed/${encodeURIComponent(item.slug)}`,
        imageSrc: visuals.featured,
        typeTag: "Completed Project",
      };
    });

    return [...fromCaseStudies, ...fromCms];
  }, [completedFromBackend, cmsCompleted]);

  const caseStudyCards: ShowcaseCardItem[] = useMemo(
    () =>
      caseStudies.map((cs) => {
        const visuals = resolveProjectVisualSet({
          slug: cs.slug,
          title: cs.title,
          category: cs.category,
          industry: cs.industry,
          primaryImageUrl: cs.cover_image_url,
        });
        return {
          key: `cs-${cs.id}`,
          title: cs.title,
          categoryLabel: cs.industry || cs.category || "Case Study",
          summary: cs.summary || cs.outcome,
          href: `/case-studies/${encodeURIComponent(cs.slug)}`,
          imageSrc: visuals.featured,
          typeTag: "Case Study",
        };
      }),
    [caseStudies]
  );

  // Two large side-by-side editorial images inside Section 1 matching the reference
  const heroPairCards: ShowcaseCardItem[] = useMemo(() => {
    if (activeTab === "available") return availableCards.slice(0, 2);
    if (activeTab === "completed") return completedCards.slice(0, 2);
    if (activeTab === "case-studies") return caseStudyCards.slice(0, 2);
    const mixed: ShowcaseCardItem[] = [];
    if (availableCards[0]) mixed.push(availableCards[0]);
    const secondPick =
      completedCards[0] ?? caseStudyCards[0] ?? availableCards[1];
    if (secondPick && secondPick.key !== mixed[0]?.key) mixed.push(secondPick);
    return mixed.slice(0, 2);
  }, [activeTab, availableCards, completedCards, caseStudyCards]);

  // Five-column horizontal showcase in Section 2 ("Explore Our Work")
  const exploreWorkCards: ShowcaseCardItem[] = useMemo(() => {
    const combined: ShowcaseCardItem[] = [];
    const seenTitles = new Set<string>();
    const addUnique = (list: ShowcaseCardItem[]) => {
      for (const item of list) {
        if (combined.length >= 5) break;
        const norm = item.title.toLowerCase();
        if (!seenTitles.has(norm)) {
          seenTitles.add(norm);
          combined.push(item);
        }
      }
    };
    addUnique(availableCards.slice(0, 2));
    addUnique(completedCards);
    addUnique(caseStudyCards);
    return combined;
  }, [availableCards, completedCards, caseStudyCards]);

  const showAvailable = activeTab === "all" || activeTab === "available";
  const showCompleted = activeTab === "all" || activeTab === "completed";
  const showCaseStudies = activeTab === "all" || activeTab === "case-studies";

  const handleExploreAll = () => {
    setActiveTab("all");
    const target = document.getElementById("projects-directory");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-[#EEF1F5] py-8 sm:py-12 lg:py-16">
      <div className="shell space-y-10 sm:space-y-14">
        {/* SECTION 1: Spacious White Panel — Intro, Category Navigation, 2-Up Imagery & Project Categories */}
        <section
          aria-labelledby="projects-page-heading"
          className="rounded-2xl bg-white p-6 shadow-[0_14px_45px_-18px_rgba(8,11,46,0.1)] sm:p-10 lg:p-16"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
              Coral Swift Technologies
            </p>
            <h1
              id="projects-page-heading"
              className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy sm:text-5xl"
            >
              Projects
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-navy2/80 sm:text-base">
              Explore active collaboration opportunities, completed enterprise
              deliveries, and documented case studies coordinated across
              technology, healthcare, banking, and business operations.
            </p>
          </div>

          {/* Horizontal Category Navigation */}
          <nav
            aria-label="Project categories"
            className="mt-9 flex items-center justify-start gap-6 overflow-x-auto border-b border-line sm:justify-center sm:gap-10"
          >
            {TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={isSelected}
                  className={`shrink-0 border-b-2 pb-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:text-[13px] ${
                    isSelected
                      ? "border-[#D8561A] text-navy"
                      : "border-transparent text-muted hover:text-navy"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Two Large Project Images Side by Side */}
          {heroPairCards.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              {heroPairCards.map((card) => (
                <Link
                  key={card.key}
                  href={card.href}
                  className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-navy/10 bg-[#F4F5F7]">
                    <SafeMediaImage
                      src={card.imageSrc}
                      alt={card.title}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C24018]">
                        {card.typeTag}
                      </p>
                      <h2 className="mt-0.5 font-heading text-lg font-bold text-navy transition-colors group-hover:text-[#D8561A]">
                        {card.title}
                      </h2>
                    </div>
                    <span className="shrink-0 text-xs font-semibold text-navy/70 transition-colors group-hover:text-navy">
                      View details &rarr;
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Error states if backend fails */}
          {(availableError || caseStudiesError) && (
            <div className="mt-8 space-y-3">
              {availableError && <SiteErrorState message={availableError} />}
              {caseStudiesError && <SiteErrorState message={caseStudiesError} />}
            </div>
          )}

          {/* Organised Project Categories */}
          <div
            id="projects-directory"
            className="mt-12 space-y-14 border-t border-line pt-12 scroll-mt-24"
          >
            {/* 1. Available Projects */}
            {showAvailable && (
              <section aria-labelledby="available-projects-heading">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C24018]">
                      Open Opportunities
                    </p>
                    <h2
                      id="available-projects-heading"
                      className="mt-1 font-heading text-2xl font-bold tracking-tight text-navy"
                    >
                      Available Projects
                    </h2>
                  </div>
                  <p className="max-w-md text-xs leading-relaxed text-navy2/75 sm:text-sm">
                    Active engagements open for partner participation and
                    delivery scoping.
                  </p>
                </div>

                {(openAvailableProjects.length > 0 || availFiltersActive) && (
                  <div className="mt-6">
                    <ProjectAttributeFilterBar
                      searchValue={availSearch}
                      onSearchChange={setAvailSearch}
                      searchPlaceholder="Search available projects by title, scope, location, or capability…"
                      searchAriaLabel="Search available projects"
                      filters={[
                        {
                          id: "avail-filter-category",
                          label: "Category",
                          allLabel: "All Categories",
                          value: availCategory,
                          options: availCategoryOptions,
                          onChange: setAvailCategory,
                        },
                        {
                          id: "avail-filter-capabilities",
                          label: "Required Skills / Capabilities",
                          allLabel: "All Capabilities",
                          value: availCapability,
                          options: availCapabilityOptions,
                          onChange: setAvailCapability,
                        },
                        {
                          id: "avail-filter-engagement",
                          label: "Engagement Type",
                          allLabel: "All Engagement Types",
                          value: availEngagement,
                          options: availEngagementOptions,
                          onChange: setAvailEngagement,
                        },
                        {
                          id: "avail-filter-timeline",
                          label: "Timeline",
                          allLabel: "All Timelines",
                          value: availTimeline,
                          options: availTimelineOptions,
                          onChange: setAvailTimeline,
                        },
                      ]}
                      totalCount={openAvailableProjects.length}
                      filteredCount={filteredAvailableProjects.length}
                      itemNoun="available projects"
                      hasActiveFilters={availFiltersActive}
                      onClearFilters={clearAvailableFilters}
                    />
                  </div>
                )}

                {filteredAvailableProjects.length === 0 ? (
                  <div className="mt-6">
                    <SiteEmptyState
                      title={
                        availFiltersActive
                          ? "No matching available projects found"
                          : "No available projects published right now"
                      }
                      description={
                        availFiltersActive
                          ? "Try adjusting your search keywords or selected filter options."
                          : "Published project opportunities will appear here once opened for partner collaboration."
                      }
                      hasActiveFilters={availFiltersActive}
                      onClearFilters={clearAvailableFilters}
                      actionHref="/collaborate/apply"
                      actionLabel="Submit Collaboration Profile"
                    />
                  </div>
                ) : (
                  <div className="mt-7 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                    {filteredAvailableProjects.map((project) => {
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
                        <article
                          key={project.id}
                          className="flex flex-col overflow-hidden rounded-xl border border-navy/12 bg-[#FAFBFD] transition-all duration-200 hover:border-navy/30 hover:bg-white hover:shadow-card"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-navy/10 bg-[#EAECF2]">
                            <SafeMediaImage
                              src={visuals.featured}
                              alt={project.title}
                              sizes="(max-width: 768px) 100vw, 33vw"
                            />
                          </div>

                          <div className="flex flex-1 flex-col justify-between p-6">
                            <div>
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="rounded-full border border-navy/15 bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.11em] text-navy">
                                  {project.category}
                                </span>
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF7F2] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#C24018]">
                                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                  <span>{status}</span>
                                </span>
                              </div>

                              <h3 className="mt-3.5 font-heading text-lg font-bold text-navy">
                                <Link
                                  href={`/projects/${encodeURIComponent(project.slug)}`}
                                  className="transition-colors hover:text-[#D8561A]"
                                >
                                  {project.title}
                                </Link>
                              </h3>

                              {(project.summary || project.description) && (
                                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-navy2/80">
                                  {project.summary || project.description}
                                </p>
                              )}

                              {project.required_capabilities.length > 0 && (
                                <ul
                                  className="mt-4 flex flex-wrap gap-1.5"
                                  aria-label="Required capabilities"
                                >
                                  {project.required_capabilities
                                    .slice(0, 3)
                                    .map((cap) => (
                                      <li
                                        key={cap}
                                        className="rounded border border-navy/10 bg-white px-2 py-0.5 text-[11px] font-medium text-navy2"
                                      >
                                        {cap}
                                      </li>
                                    ))}
                                </ul>
                              )}

                              {deadlineStr && (
                                <p className="mt-3 text-xs font-medium text-navy2/70">
                                  Deadline: {deadlineStr}
                                </p>
                              )}
                            </div>

                            <div className="mt-6 border-t border-navy/10 pt-4">
                              <Link
                                href={`/projects/${encodeURIComponent(project.slug)}`}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-navy transition-colors hover:text-[#D8561A]"
                              >
                                <span>View Details</span>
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
            )}

            {/* 2. Completed Projects */}
            {showCompleted && (
              <section aria-labelledby="completed-projects-heading">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C24018]">
                      Delivery Portfolio
                    </p>
                    <h2
                      id="completed-projects-heading"
                      className="mt-1 font-heading text-2xl font-bold tracking-tight text-navy"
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

                {(completedRecords.length > 0 || compFiltersActive) && (
                  <div className="mt-6">
                    <ProjectAttributeFilterBar
                      searchValue={compSearch}
                      onSearchChange={setCompSearch}
                      searchPlaceholder="Search completed projects by title, summary, industry, or tag…"
                      searchAriaLabel="Search completed projects"
                      filters={[
                        {
                          id: "showcase-comp-industry",
                          label: "Industry",
                          allLabel: "All Industries",
                          value: compIndustry,
                          options: compIndustryOptions,
                          onChange: setCompIndustry,
                        },
                        {
                          id: "showcase-comp-category",
                          label: "Category",
                          allLabel: "All Categories",
                          value: compCategory,
                          options: compCategoryOptions,
                          onChange: setCompCategory,
                        },
                        {
                          id: "showcase-comp-tag",
                          label: "Technologies / Tags",
                          allLabel: "All Technologies",
                          value: compTag,
                          options: compTagOptions,
                          onChange: setCompTag,
                        },
                      ]}
                      totalCount={completedRecords.length}
                      filteredCount={filteredCompletedRecords.length}
                      itemNoun="completed projects"
                      hasActiveFilters={compFiltersActive}
                      onClearFilters={clearCompletedFilters}
                    />
                  </div>
                )}

                {filteredCompletedRecords.length === 0 ? (
                  <div className="mt-6">
                    <SiteEmptyState
                      title={
                        compFiltersActive
                          ? "No matching completed projects found"
                          : "No completed projects published yet"
                      }
                      description={
                        compFiltersActive
                          ? "Try adjusting your industry, category, or search criteria."
                          : "Completed delivery engagements will appear here once published."
                      }
                      hasActiveFilters={compFiltersActive}
                      onClearFilters={clearCompletedFilters}
                      actionHref="/collaborate"
                      actionLabel="Explore Collaboration"
                    />
                  </div>
                ) : (
                  <div className="mt-7 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                    {filteredCompletedRecords.map((item) => (
                      <article key={item.key} className="flex flex-col">
                        <Link
                          href={`/projects/completed/${encodeURIComponent(item.slug)}`}
                          className="group flex flex-1 flex-col overflow-hidden rounded-xl border border-navy/12 bg-white transition-all duration-200 hover:border-navy/35 hover:shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-navy/10 bg-[#EAECF2]">
                            <SafeMediaImage
                              src={item.imageSrc}
                              alt={item.title}
                              sizes="(max-width: 768px) 100vw, 33vw"
                              className="object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
                            />
                          </div>
                          <div className="flex flex-1 flex-col justify-between p-6">
                            <div>
                              <span className="inline-block rounded-full border border-navy/15 bg-[#FAFBFD] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.11em] text-navy2">
                                {item.industry || item.category || "Completed Project"}
                              </span>
                              <h3 className="mt-3 font-heading text-lg font-bold text-navy transition-colors group-hover:text-[#D8561A]">
                                {item.title}
                              </h3>
                              {item.summary && (
                                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-navy2/80">
                                  {item.summary}
                                </p>
                              )}
                            </div>
                            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-navy group-hover:text-[#D8561A]">
                              <span>View Project</span>
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                          </div>
                        </Link>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* 3. Case Studies */}
            {showCaseStudies && (
              <section aria-labelledby="case-studies-heading">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C24018]">
                      Verified Engagements
                    </p>
                    <h2
                      id="case-studies-heading"
                      className="mt-1 font-heading text-2xl font-bold tracking-tight text-navy"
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
                  <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-2">
                    {caseStudies.slice(0, activeTab === "case-studies" ? 12 : 4).map((cs) => {
                      const visuals = resolveProjectVisualSet({
                        slug: cs.slug,
                        title: cs.title,
                        category: cs.category,
                        industry: cs.industry,
                        primaryImageUrl: cs.cover_image_url,
                      });
                      const clientDisplay = resolveCaseStudyClientDisplay(cs);

                      return (
                        <article
                          key={cs.id}
                          className="flex flex-col overflow-hidden rounded-xl border border-navy/12 bg-[#FAFBFD] transition-all duration-200 hover:border-navy/35 hover:bg-white hover:shadow-card sm:flex-row"
                        >
                          <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-navy/10 bg-[#EAECF2] sm:aspect-auto sm:w-48 sm:border-b-0 sm:border-r">
                            <SafeMediaImage
                              src={visuals.featured}
                              alt={cs.title}
                              sizes="(max-width: 640px) 100vw, 200px"
                            />
                          </div>

                          <div className="flex flex-1 flex-col justify-between p-6">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.11em] text-muted">
                                <span>
                                  {cs.industry || cs.category || "Case Study"}
                                </span>
                                {clientDisplay && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="text-navy">
                                      {clientDisplay}
                                    </span>
                                  </>
                                )}
                              </div>

                              <h3 className="mt-2 font-heading text-lg font-bold text-navy">
                                <Link
                                  href={`/case-studies/${encodeURIComponent(cs.slug)}`}
                                  className="transition-colors hover:text-[#D8561A]"
                                >
                                  {cs.title}
                                </Link>
                              </h3>

                              <dl className="mt-3 space-y-2 text-xs leading-relaxed text-navy2/85">
                                <div>
                                  <dt className="inline font-semibold text-navy">
                                    Challenge &amp; Approach:{" "}
                                  </dt>
                                  <dd className="inline line-clamp-2">
                                    {cs.challenge}
                                  </dd>
                                </div>
                                <div>
                                  <dt className="inline font-semibold text-navy">
                                    Solution:{" "}
                                  </dt>
                                  <dd className="inline line-clamp-2">
                                    {cs.solution}
                                  </dd>
                                </div>
                                <div>
                                  <dt className="inline font-semibold text-navy">
                                    Outcomes:{" "}
                                  </dt>
                                  <dd className="inline line-clamp-2">
                                    {cs.outcome}
                                  </dd>
                                </div>
                              </dl>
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
            )}
          </div>
        </section>

        {/* SECTION 2: Featured Projects & Portfolio Showcase Panel */}
        <section
          aria-labelledby="delivering-capabilities-heading"
          className="rounded-2xl bg-white p-6 shadow-[0_14px_45px_-18px_rgba(8,11,46,0.1)] sm:p-10 lg:p-16"
        >
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2
                id="delivering-capabilities-heading"
                className="max-w-sm font-heading text-2xl font-bold leading-tight tracking-tight text-navy sm:text-3xl"
              >
                Delivering Capabilities Across Industries
              </h2>
            </div>

            <div className="lg:col-span-7">
              <p className="max-w-2xl text-sm leading-relaxed text-navy2/85 sm:text-base">
                Coral Swift coordinates structured software engineering,
                enterprise platforms, cloud operations, healthcare workflows,
                banking compliance, and business process execution by aligning
                defined client requirements with qualified delivery teams under
                clear milestones and governance.
              </p>

              <button
                type="button"
                onClick={handleExploreAll}
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-sm bg-navy px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#D8561A]"
              >
                <span>Explore Our Projects</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-14 border-t border-line pt-12">
            <div className="text-center">
              <h2 className="font-heading text-xl font-bold tracking-tight text-navy sm:text-2xl">
                Explore Our Work
              </h2>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-navy/60" aria-hidden="true" />
                  <span>IT Solutions</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Briefcase className="h-3.5 w-3.5 text-navy/60" aria-hidden="true" />
                  <span>Business Operations</span>
                </span>
              </div>
            </div>

            {exploreWorkCards.length > 0 && (
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                {exploreWorkCards.map((card) => (
                  <Link
                    key={`work-${card.key}`}
                    href={card.href}
                    className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-navy/10 bg-[#EAECF2]">
                      <SafeMediaImage
                        src={card.imageSrc}
                        alt={card.title}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                        className="object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
                      />
                    </div>
                    <h3 className="mt-3 font-heading text-sm font-bold leading-snug text-navy transition-colors group-hover:text-[#D8561A]">
                      {card.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-muted">
                      {card.categoryLabel}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
