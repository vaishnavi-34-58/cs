"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

export type StageSpec = {
  step: string;
  title: string;
  description: string;
  gate: string;
  outputs: readonly string[];
};

const DELIVERY_STAGE_DETAILS: readonly StageSpec[] = [
  {
    step: "01",
    title: "International demand",
    description:
      "An international business defines a software engineering, cloud, infrastructure, or operational delivery need with clear commercial intent.",
    gate: "Requirement Intake & Business Context Review",
    outputs: [
      "Target domain classification (IT vs. Non-IT Operations)",
      "Time-zone overlap and operating window baseline",
      "Non-sensitive high-level business scope capture",
    ],
  },
  {
    step: "02",
    title: "Requirement validation",
    description:
      "Scope boundaries, expected transaction or development volumes, security access rules, and kickoff timelines are documented before partner outreach.",
    gate: "Technical & Operational Scoping Sign-Off",
    outputs: [
      "Documented deliverable expectations and boundaries",
      "Data minimization and access-control posture check",
      "Milestone structure and acceptance criteria alignment",
    ],
  },
  {
    step: "03",
    title: "Partner due diligence",
    description:
      "Candidate delivery organizations are evaluated against technical capability, workforce depth, operating track record, infrastructure readiness, and references.",
    gate: "Multi-Dimension Screening & Reference Verification",
    outputs: [
      "Registration & financial benchmark review (where applicable)",
      "Two verifiable client references assessed",
      "Infrastructure redundancy & security hygiene evaluation",
    ],
  },
  {
    step: "04",
    title: "Scoping and contracting",
    description:
      "Responsibilities, commercial milestones, confidentiality commitments, IP ownership, and governance terms are formally documented prior to mobilization.",
    gate: "Commercial & Legal Alignment",
    outputs: [
      "Clear deliverable ownership and escalation pathways",
      "Transparent milestone pricing and payment gates",
      "Mutual NDA and client-specific boundary agreements",
    ],
  },
  {
    step: "05",
    title: "Delivery and QA",
    description:
      "Execution proceeds through qualified partner teams under agreed turnaround benchmarks, deliverable acceptance checks, and disciplined QA oversight.",
    gate: "Ongoing Quality & Turnaround Verification",
    outputs: [
      "Pilot verification before full workload expansion",
      "Independent milestone and output quality checks",
      "Structured issue triage and corrective-action loops",
    ],
  },
  {
    step: "06",
    title: "Reporting and improvement",
    description:
      "Delivery metrics are reviewed on an agreed cadence, bottlenecks are surfaced early, and capacity scales thoughtfully alongside proven execution quality.",
    gate: "Executive Cadence & Capacity Scaling Review",
    outputs: [
      "Regular queue, sprint, and turnaround reporting",
      "Measured capacity expansion from verified baselines",
      "Multi-year commercial and capability growth alignment",
    ],
  },
];

export function DeliveryPipeline({
  tone = "navy",
  stagesOverride,
}: {
  tone?: "navy" | "white";
  stagesOverride?: readonly StageSpec[];
}) {
  const stages = stagesOverride ?? DELIVERY_STAGE_DETAILS;
  const [activeIndex, setActiveIndex] = useState(0);
  const current = stages[activeIndex] ?? stages[0];
  const isDark = tone === "navy";

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = (index + 1) % stages.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = (index - 1 + stages.length) % stages.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = stages.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActiveIndex(nextIndex);
    document.getElementById(`pipeline-tab-${nextIndex}`)?.focus();
  };

  return (
    <div className={isDark ? "text-white" : "text-navy2"}>
      <div className="grid gap-0 lg:grid-cols-12">
        <div
          role="tablist"
          aria-label="Global-to-Local Delivery Stages"
          className={`lg:col-span-5 ${
            isDark ? "border-white/15" : "border-navy/15"
          } border-y lg:border-y-0 lg:border-r`}
        >
          {stages.map((stage, idx) => {
            const selected = idx === activeIndex;
            const passed = idx < activeIndex;
            return (
              <button
                key={stage.step}
                id={`pipeline-tab-${idx}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="pipeline-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(event) => handleTabKeyDown(event, idx)}
                className={`group flex w-full items-center gap-5 border-b px-1 py-4 text-left last:border-b-0 sm:px-3 ${
                  isDark ? "border-white/10" : "border-line"
                } ${
                  selected
                    ? isDark
                      ? "bg-white/[0.06]"
                      : "bg-soft"
                    : isDark
                      ? "hover:bg-white/[0.03]"
                      : "hover:bg-soft/60"
                }`}
              >
                <span
                  className={`w-8 shrink-0 font-heading text-sm font-bold tabular-nums ${
                    selected
                      ? "text-orange"
                      : passed
                        ? isDark
                          ? "text-white/65"
                          : "text-muted"
                        : isDark
                          ? "text-white/55"
                          : "text-muted"
                  }`}
                >
                  {stage.step}
                </span>
                <span
                  className={`flex-1 font-heading text-sm font-semibold leading-snug sm:text-[15px] ${
                    selected
                      ? isDark
                        ? "!text-white"
                        : "text-navy"
                      : isDark
                        ? "text-white/65 group-hover:text-white"
                        : "text-navy2 group-hover:text-navy"
                  }`}
                >
                  {stage.title}
                </span>
                <ArrowRight
                  className={`h-4 w-4 shrink-0 ${
                    selected
                      ? "text-orange"
                      : isDark
                        ? "text-white/25 group-hover:text-white/60"
                        : "text-muted/40 group-hover:text-muted"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 lg:pl-10 xl:pl-14">
          <div
            key={current.step}
            id="pipeline-panel"
            role="tabpanel"
            aria-labelledby={`pipeline-tab-${activeIndex}`}
            tabIndex={0}
            className="pt-8 lg:pt-1"
          >
            <div className="flex items-center gap-3">
              <span
                className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                  isDark ? "text-orange" : "text-magenta"
                }`}
              >
                Stage {current.step} of 0{stages.length}
              </span>
              <span
                className={`h-px flex-1 ${
                  isDark ? "bg-white/15" : "bg-line"
                }`}
                aria-hidden="true"
              />
            </div>

            <p
              className={`mt-4 text-xs font-medium uppercase tracking-[0.12em] ${
                isDark ? "text-white/65" : "text-muted"
              }`}
            >
              {current.gate}
            </p>

            <h3
              className={`mt-2 font-heading text-2xl font-bold tracking-[-0.02em] sm:text-3xl ${
                isDark ? "!text-white" : "text-navy"
              }`}
            >
              {current.title}
            </h3>

            <p
              className={`mt-4 max-w-xl text-sm leading-relaxed sm:text-base ${
                isDark ? "text-white/75" : "text-navy2"
              }`}
            >
              {current.description}
            </p>

            <div
              className={`mt-8 border-t pt-6 ${
                isDark ? "border-white/15" : "border-line"
              }`}
            >
              <p
                className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${
                  isDark ? "text-orange" : "text-magenta"
                }`}
              >
                Verification &amp; key deliverables
              </p>
              <ul className="mt-4 space-y-3">
                {current.outputs.map((out) => (
                  <li
                    key={out}
                    className={`flex items-start gap-3 text-sm leading-snug ${
                      isDark ? "text-white/85" : "text-navy"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center ${
                        isDark ? "bg-orange/15 text-orange" : "bg-magenta/10 text-magenta"
                      }`}
                    >
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                className={`inline-flex h-10 items-center gap-1.5 border px-4 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-35 ${
                  isDark
                    ? "border-white/25 text-white hover:bg-white/10"
                    : "border-navy/20 text-navy hover:bg-soft"
                }`}
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous stage</span>
              </button>
              <button
                type="button"
                disabled={activeIndex === stages.length - 1}
                onClick={() =>
                  setActiveIndex((prev) => Math.min(stages.length - 1, prev + 1))
                }
                className={`inline-flex h-10 items-center gap-1.5 px-4 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-35 ${
                  isDark
                    ? "bg-white text-navy hover:bg-warm"
                    : "bg-navy text-white hover:bg-navy2"
                }`}
              >
                <span>Next stage</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export type ShowcaseServiceLink = {
  slug: string;
  title: string;
  shortSummary: string;
};

export type ShowcasePartnershipItem = {
  title: string;
  description: string;
};

const TRACK_MEDIA = {
  it: {
    src: "/images/it-engineering.jpg",
    alt: "Software architects and enterprise IT engineers reviewing system specifications",
    label: "Technology delivery track",
    heading: "Enterprise systems, portals & cloud reliability",
    description:
      "Matched to vetted technology teams with verified delivery infrastructure and engineering leadership.",
  },
  "non-it": {
    src: "/images/business-operations.jpg",
    alt: "Operations specialists reviewing structured healthcare and financial workflow queues",
    label: "Business process operations",
    heading: "Healthcare, financial & document workflows",
    description:
      "Operational queues scoped to client data-security boundaries without claiming unverified regulatory certifications.",
  },
  governance: {
    src: "/images/executive-partnerships.jpg",
    alt: "Executive leadership coordinating commercial accountability and partner governance",
    label: "Platform oversight layer",
    heading: "Qualification, allocation & commercial transparency",
    description:
      "Protecting international buyers and qualified delivery organizations through clear milestones and review gates.",
  },
} as const;

export function PortfolioShowcase({
  itServices,
  nonItServices,
  partnershipServices,
}: {
  itServices: ShowcaseServiceLink[];
  nonItServices: ShowcaseServiceLink[];
  partnershipServices: readonly ShowcasePartnershipItem[];
}) {
  const [activeTab, setActiveTab] = useState<"it" | "non-it" | "governance">(
    "it"
  );

  const tabs = [
    {
      id: "it" as const,
      label: "IT Solutions",
      count: `${itServices.length} engineering disciplines`,
    },
    {
      id: "non-it" as const,
      label: "Non-IT & Business Operations",
      count: `${nonItServices.length} process workflows`,
    },
    {
      id: "governance" as const,
      label: "Partnership Governance",
      count: `${partnershipServices.length} platform pillars`,
    },
  ];

  const media = TRACK_MEDIA[activeTab];

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = (index + 1) % tabs.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = (index - 1 + tabs.length) % tabs.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = tabs.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    const nextTab = tabs[nextIndex];
    setActiveTab(nextTab.id);
    document.getElementById(`portfolio-tab-${nextTab.id}`)?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Service Portfolio Tracks"
        className="grid border-t border-navy/15 sm:grid-cols-3"
      >
        {tabs.map((tab, index) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`portfolio-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`portfolio-panel-${tab.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`group flex flex-col items-start border-b px-0 py-5 text-left sm:border-b-0 sm:pr-6 ${
                active ? "" : "opacity-70 hover:opacity-100"
              }`}
            >
              <span
                className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                  active ? "text-magenta" : "text-muted"
                }`}
              >
                {tab.count}
              </span>
              <span
                className={`mt-1.5 flex w-full items-center justify-between gap-3 border-b-2 pb-2 font-heading text-base font-semibold sm:text-lg ${
                  active
                    ? "border-magenta text-navy"
                    : "border-transparent text-navy2 group-hover:border-navy/20 group-hover:text-navy"
                }`}
              >
                {tab.label}
                <ArrowRight
                  className={`h-4 w-4 shrink-0 ${
                    active
                      ? "text-magenta"
                      : "text-muted/50 group-hover:text-navy"
                  }`}
                  aria-hidden="true"
                />
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid lg:grid-cols-12">
        <div className="relative min-h-[280px] overflow-hidden bg-navy lg:col-span-5 lg:min-h-[460px]">
          <Image
            key={media.src}
            src={media.src}
            alt={media.alt}
            fill
            loading="eager"
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
              {media.label}
            </p>
            <p className="mt-2 font-heading text-lg font-semibold !text-white">
              {media.heading}
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/70">
              {media.description}
            </p>
          </div>
        </div>

        <div className="border-b border-navy/15 lg:col-span-7 lg:border-b-0 lg:pl-10 xl:pl-14">
          <div
            id="portfolio-panel-it"
            role="tabpanel"
            aria-labelledby="portfolio-tab-it"
            hidden={activeTab !== "it"}
            aria-hidden={activeTab !== "it"}
            tabIndex={0}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
              <h3 className="font-heading text-xl font-semibold text-navy">
                Six Specialized IT Delivery Disciplines
              </h3>
              <Link
                href="/services#it-solutions"
                className="inline-flex items-center gap-1 text-xs font-semibold text-magenta hover:text-navy"
              >
                Compare capabilities
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="divide-y divide-line">
              {itServices.map((service, idx) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex items-start justify-between gap-4 py-3.5 hover:bg-soft/60"
                >
                  <div className="flex gap-4">
                    <span className="mt-0.5 w-5 shrink-0 text-[11px] font-semibold tabular-nums text-muted">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-heading text-sm font-semibold text-navy group-hover:text-magenta">
                        {service.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-navy2">
                        {service.shortSummary}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-muted/50 group-hover:text-magenta"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>

          <div
            id="portfolio-panel-non-it"
            role="tabpanel"
            aria-labelledby="portfolio-tab-non-it"
            hidden={activeTab !== "non-it"}
            aria-hidden={activeTab !== "non-it"}
            tabIndex={0}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
              <h3 className="font-heading text-xl font-semibold text-navy">
                Seven Non-IT Operational Capabilities
              </h3>
              <Link
                href="/services#non-it-operations"
                className="inline-flex items-center gap-1 text-xs font-semibold text-magenta hover:text-navy"
              >
                Compare workflows
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid divide-y divide-line sm:grid-cols-2 sm:gap-x-8">
              {nonItServices.map((service, idx) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex items-start justify-between gap-3 py-3.5 hover:bg-soft/60"
                >
                  <div className="flex gap-3">
                    <span className="mt-0.5 w-5 shrink-0 text-[11px] font-semibold tabular-nums text-muted">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-heading text-sm font-semibold text-navy group-hover:text-magenta">
                        {service.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-navy2">
                        {service.shortSummary}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-muted/50 group-hover:text-magenta"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>

          <div
            id="portfolio-panel-governance"
            role="tabpanel"
            aria-labelledby="portfolio-tab-governance"
            hidden={activeTab !== "governance"}
            aria-hidden={activeTab !== "governance"}
            tabIndex={0}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
              <h3 className="font-heading text-xl font-semibold text-navy">
                Partnership Services &amp; Delivery Coordination
              </h3>
              <Link
                href="/partnerships"
                className="inline-flex items-center gap-1 text-xs font-semibold text-magenta hover:text-navy"
              >
                Full framework
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-1 grid gap-x-8 sm:grid-cols-2">
              {partnershipServices.map((item, idx) => (
                <div
                  key={item.title}
                  className="border-b border-line py-4"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-magenta">
                    {String(idx + 1).padStart(2, "0")} · Coordination
                  </p>
                  <h4 className="mt-1.5 font-heading text-sm font-semibold text-navy">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-navy2">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/partnerships/apply"
                className="inline-flex h-11 items-center gap-2 bg-navy px-5 text-xs font-semibold text-white hover:bg-navy2"
              >
                Apply as a delivery partner
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/strategic-discussions"
                className="inline-flex h-11 items-center border border-navy/20 px-5 text-xs font-semibold text-navy hover:bg-soft"
              >
                Confidential strategic discussion
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export type PathwayComparisonItem = {
  key: string;
  tag: string;
  title: string;
  description: string;
  href: string;
  cta: string;
  criteriaNote: string;
};

const PATHWAY_MATRIX_DETAILS: Record<
  string,
  {
    profile: string;
    governance: string;
    reviewFocus: string;
  }
> = {
  strategic_merger_integration: {
    profile:
      "Established IT or operational firms evaluating deep structural integration, shared international reach, or M&A discussions.",
    governance:
      "Restricted executive leadership review under formal mutual NDA and legal/financial diligence.",
    reviewFocus:
      "Leadership alignment, market footprint compatibility, operational depth, and corporate governance posture.",
  },
  direct_project_engagement: {
    profile:
      "Financially established delivery partners ready to assume end-to-end milestone accountability on allocated client programs.",
    governance:
      "Indicative baseline includes proposed 3+ operating years, 50+ personnel, and INR 2 crore turnover subject to pathway confirmation.",
    reviewFocus:
      "Audited scale indicators, two client references, dedicated capacity, and infrastructure/security readiness.",
  },
  vendor_subcontracting: {
    profile:
      "Specialized domain teams or operational delivery units seeking scoped package allocations under structured SLA discipline.",
    governance:
      "Scoped commercial subcontracting subject to capability validation and operational SLA sign-off.",
    reviewFocus:
      "Technical depth in targeted stacks or back-office queues, turnaround consistency, and QA controls.",
  },
};

export function PathwayExplorer({
  pathways,
}: {
  pathways: readonly PathwayComparisonItem[];
}) {
  const [selectedKey, setSelectedKey] = useState(
    pathways[1]?.key ?? pathways[0]?.key ?? ""
  );
  const selected =
    pathways.find((p) => p.key === selectedKey) ?? pathways[0];
  const detail = PATHWAY_MATRIX_DETAILS[selected.key];

  return (
    <div>
      <div className="border-t border-navy/15">
        {pathways.map((pathway) => {
          const active = pathway.key === selected.key;
          return (
            <button
              key={pathway.key}
              type="button"
              onClick={() => setSelectedKey(pathway.key)}
              aria-pressed={active}
              className={`group grid w-full grid-cols-1 gap-3 border-b border-navy/15 py-6 text-left sm:grid-cols-12 sm:gap-6 sm:py-7 ${
                active ? "bg-warm/60" : "hover:bg-soft/60"
              }`}
            >
              <div className="flex items-start gap-4 sm:col-span-4 sm:pl-5">
                <span
                  className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                    active ? "bg-magenta" : "bg-navy/20"
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <p
                    className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                      active ? "text-magenta" : "text-muted"
                    }`}
                  >
                    {pathway.tag}
                  </p>
                  <h3 className="mt-1.5 font-heading text-lg font-semibold text-navy">
                    {pathway.title}
                  </h3>
                </div>
              </div>
              <div className="sm:col-span-6 sm:pl-5">
                <p className="text-sm leading-relaxed text-navy2">
                  {pathway.description}
                </p>
                <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.1em] text-muted">
                  {pathway.criteriaNote}
                </p>
              </div>
              <div className="flex items-start justify-end sm:col-span-2">
                <ArrowRight
                  className={`h-5 w-5 ${
                    active
                      ? "text-magenta"
                      : "text-muted/40 group-hover:text-navy"
                  }`}
                  aria-hidden="true"
                />
              </div>
            </button>
          );
        })}
      </div>

      <div
        key={selected.key}
        className="bg-navy p-6 text-white sm:p-9"
      >
        <div className="flex flex-wrap items-start justify-between gap-6 border-b border-white/15 pb-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
              {selected.tag}
            </p>
            <h4 className="mt-2 font-heading text-2xl font-semibold !text-white">
              {selected.title}
            </h4>
          </div>
          <Link
            href={selected.href}
            className="inline-flex h-11 items-center gap-2 bg-white px-5 text-xs font-semibold text-navy hover:bg-warm"
          >
            {selected.cta}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {detail && (
          <dl className="mt-7 grid gap-8 md:grid-cols-3">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/65">
                Intended organization profile
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-white/80">
                {detail.profile}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/65">
                Qualification &amp; governance
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-white/80">
                {detail.governance}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/65">
                Primary assessment dimensions
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-white/80">
                {detail.reviewFocus}
              </dd>
            </div>
          </dl>
        )}
      </div>
    </div>
  );
}
