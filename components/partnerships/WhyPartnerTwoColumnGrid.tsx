import Link from "next/link";
import { ArrowRight, Globe, Handshake, ShieldCheck, TrendingUp } from "lucide-react";

/**
 * "Why delivery organizations work with Coral Swift"
 * Layout 01 — Left Content (~35%) + Right 2x2 Feature Grid (~65%)
 * Matches reference layout:
 * - Left column: Prominent white heading, supporting paragraph, "Start application" CTA.
 * - Right column: 2x2 feature grid with subtle dividers, orange icons, and bold titles (subcontent removed).
 * - Balanced, equal-height card quadrants.
 * - Deep navy enterprise brand palette.
 * - Absolutely static: no animations, auto-scrolling, or moving elements.
 */

const BENEFITS = [
  {
    icon: Globe,
    title: "Pre-Checked Client Requirements",
  },
  {
    icon: ShieldCheck,
    title: "Fair & Transparent Evaluation",
  },
  {
    icon: Handshake,
    title: "Clear Pricing & Contracts",
  },
  {
    icon: TrendingUp,
    title: "Structured Long-Term Collaboration",
  },
] as const;

export function WhyPartnerTwoColumnGrid() {
  return (
    <section id="why-collaborate" className="scroll-mt-24 bg-[#FAFBFD] py-10 sm:py-12 lg:py-14">
      <div className="shell">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#080B2E] p-8 sm:p-10 lg:p-12 shadow-2xl">
          {/* Subtle atmospheric ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
            {/* Left Column: Heading, Supporting text & CTA (~35% width) */}
            <div className="lg:col-span-5 lg:pr-6">
              <h2 className="font-heading text-2xl font-bold leading-tight !text-white sm:text-3xl lg:text-[32px]">
                Why delivery organizations collaborate with Coral Swift
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-white/80">
                Qualified delivery teams gain direct access to clearly scoped international client projects without wasted sales cycles.
              </p>
              <div className="mt-7">
                <Link
                  href="/collaborate/apply"
                  className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-navy transition-colors hover:bg-orange"
                >
                  <span>Collaborate with us</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Column: 2x2 Feature Grid with subtle dividers (~65% width, titles only) */}
            <div className="lg:col-span-7 lg:border-l lg:border-white/15 lg:pl-10">
              <div className="grid grid-cols-1 sm:grid-cols-2">
                {BENEFITS.map((benefit, idx) => {
                  const Icon = benefit.icon;
                  // Grid border classes for subtle 2x2 quadrant dividers
                  const isTop = idx < 2;
                  const isLeft = idx % 2 === 0;

                  return (
                    <div
                      key={benefit.title}
                      className={`p-5 sm:p-6 lg:p-7 flex flex-col justify-center min-h-[110px] sm:min-h-[125px] lg:min-h-[135px] ${
                        isTop ? "sm:border-b sm:border-white/15" : ""
                      } ${isLeft ? "sm:border-r sm:border-white/15" : ""} ${
                        idx > 0 ? "border-t border-white/15 sm:border-t-0" : ""
                      }`}
                    >
                      <div className="flex items-center gap-2.5 mb-2.5">
                        <Icon className="h-6 w-6 text-orange shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <h3 className="font-heading text-base sm:text-lg font-bold !text-white leading-snug">
                        {benefit.title}
                      </h3>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
