import Link from "next/link";
import { ArrowRight } from "lucide-react";

type EcosystemVariant = "dark" | "light";

const CORRIDOR_NODES = [
  {
    code: "01",
    kicker: "Demand origin",
    region: "International markets",
    title: "Enterprise requirements & constraints",
    summary:
      "International businesses define IT modernization, engineering, or operational workflows requiring disciplined execution.",
    specs: [
      "Validated operational scope & queue volume",
      "Time-zone overlap & security access boundaries",
      "Documented milestone acceptance standards",
    ],
    href: "/project-opportunities",
    cta: "Submit a requirement",
  },
  {
    code: "02",
    kicker: "Governance layer",
    region: "Coral Swift operating core",
    title: "Qualification, alignment & QA",
    summary:
      "Independent partner evaluation, staffing coordination, commercial transparency, and ongoing milestone oversight.",
    specs: [
      "Multi-stage partner screening & two references",
      "Pathway routing (direct, vendor, strategic)",
      "Cadence reporting & corrective-action tracking",
    ],
    href: "/partnerships",
    cta: "Explore governance model",
  },
  {
    code: "03",
    kicker: "Delivery ecosystem",
    region: "Hyderabad & partner markets",
    title: "Vetted delivery organizations",
    summary:
      "Established technology and operational delivery firms execute committed deliverables under agreed commercial accountability.",
    specs: [
      "6 IT engineering & cloud disciplines",
      "7 Non-IT healthcare, financial & ops workflows",
      "Measured capacity scaling from pilot to steady-state",
    ],
    href: "/partnerships/apply",
    cta: "Apply as a partner",
  },
] as const;

export default function EcosystemDiagram({
  variant = "dark",
  showFootnote = true,
}: {
  variant?: EcosystemVariant;
  showFootnote?: boolean;
}) {
  const isDark = variant === "dark";

  return (
    <div className={isDark ? "text-white" : "text-navy2"}>
      <div
        className={`flex flex-col justify-between gap-3 border-b pb-6 sm:flex-row sm:items-end ${
          isDark ? "border-white/15" : "border-navy/15"
        }`}
      >
        <div>
          <p
            className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
              isDark ? "text-orange" : "text-magenta"
            }`}
          >
            The delivery corridor
          </p>
          <h3
            className={`mt-2 font-heading text-xl font-semibold sm:text-2xl ${
              isDark ? "!text-white" : "text-navy"
            }`}
          >
            International demand, governed delivery.
          </h3>
        </div>
        <p
          className={`max-w-sm text-xs leading-relaxed ${
            isDark ? "text-white/60" : "text-muted"
          }`}
        >
          A single operating thread from requirement intake through qualified
          partner execution and ongoing quality review.
        </p>
      </div>

      <div className="mt-8 grid gap-y-0 lg:grid-cols-3 lg:gap-x-0">
        {CORRIDOR_NODES.map((node, index) => (
          <div
            key={node.code}
            className={`relative flex flex-col border-t py-7 lg:border-t-2 lg:pr-10 lg:last:pr-0 ${
              index === 1
                ? isDark
                  ? "border-orange"
                  : "border-magenta"
                : isDark
                  ? "border-white/15"
                  : "border-navy/15"
            }`}
          >
            {index < CORRIDOR_NODES.length - 1 && (
              <ArrowRight
                className={`pointer-events-none absolute -top-[7px] right-0 hidden h-3.5 w-3.5 lg:block ${
                  isDark ? "text-white/30" : "text-navy/30"
                }`}
                aria-hidden="true"
              />
            )}
            <div className="flex items-center justify-between gap-3">
              <span
                className={`font-heading text-3xl font-bold tabular-nums ${
                  index === 1
                    ? isDark
                      ? "text-orange"
                      : "text-magenta"
                    : isDark
                      ? "text-white/25"
                      : "text-navy/20"
                }`}
              >
                {node.code}
              </span>
              <span className="flex items-center gap-2">
                <span
                  className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                    isDark ? "text-white/65" : "text-muted"
                  }`}
                >
                  {node.kicker}
                </span>
              </span>
            </div>

            <p
              className={`mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] ${
                isDark ? "text-orange" : "text-magenta"
              }`}
            >
              {node.region}
            </p>

            <h4
              className={`mt-1.5 font-heading text-lg font-semibold leading-snug ${
                isDark ? "!text-white" : "text-navy"
              }`}
            >
              {node.title}
            </h4>

            <p
              className={`mt-3 text-sm leading-relaxed ${
                isDark ? "text-white/70" : "text-navy2"
              }`}
            >
              {node.summary}
            </p>

            <ul
              className={`mt-5 flex-1 space-y-2.5 border-t pt-5 text-xs ${
                isDark
                  ? "border-white/10 text-white/70"
                  : "border-line text-navy2"
              }`}
            >
              {node.specs.map((spec) => (
                <li key={spec} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`mt-1.5 h-1 w-3 shrink-0 ${
                      index === 1
                        ? "bg-magenta"
                        : isDark
                          ? "bg-orange"
                          : "bg-navy"
                    }`}
                  />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <Link
                href={node.href}
                className={`group inline-flex items-center gap-1.5 text-xs font-semibold ${
                  isDark
                    ? "text-white hover:text-orange"
                    : "text-navy hover:text-magenta"
                }`}
              >
                <span>{node.cta}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

        ))}
      </div>

      <div
        className={`mt-2 flex flex-col justify-between gap-2 border-t px-1 py-4 text-xs sm:flex-row sm:items-center ${
          isDark ? "border-white/10 text-white/70" : "border-line text-muted"
        }`}
      >
        <span className="flex items-center gap-2 font-semibold">
          <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />
          <span className={isDark ? "text-orange" : "text-magenta"}>
            Continuous governance &amp; QA return loop
          </span>
        </span>
        <span className="max-w-xl leading-relaxed">
          Milestone tracking, deliverable quality checks, and measured capacity
          scaling feed directly back into client reporting.
        </span>
      </div>

      {showFootnote && (
        <p
          className={`mt-3 text-[11px] leading-relaxed ${
            isDark ? "text-white/65" : "text-muted"
          }`}
        >
          Geographic note: the international commercial orientation and the
          Hyderabad partner ecosystem describe Coral Swift&apos;s operating model
          and do not imply undisclosed physical branch registrations prior to
          formal entity confirmation.
        </p>
      )}
    </div>
  );
}
