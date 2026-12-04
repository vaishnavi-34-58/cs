"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { ServiceDetail } from "@/lib/services-data";
import { getServiceImage } from "@/lib/services-data";

type FilterMode = "all" | "it" | "non-it";

/**
 * Interactive dark split capability switcher inspired by Accenture Services'
 * "The capabilities to help you reinvent" showcase: hovering or clicking any
 * capability updates the architectural preview spotlight on the right.
 */
export function InteractiveCapabilityExplorer({
  services,
}: {
  services: readonly ServiceDetail[];
}) {
  const [filter, setFilter] = useState<FilterMode>("all");
  const filtered =
    filter === "all"
      ? services
      : services.filter((s) => s.category === filter);

  const [activeSlug, setActiveSlug] = useState<string>(services[0]?.slug ?? "");
  const activeService =
    filtered.find((s) => s.slug === activeSlug) ?? filtered[0] ?? services[0];

  if (!activeService) return null;
  const activeImage = getServiceImage(activeService.slug);

  return (
    <section
      id="capability-explorer"
      className="bg-[#061028] text-white"
    >
      <div className="shell py-10 sm:py-12 lg:py-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-orange">
              Capabilities Index
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight !text-white sm:text-4xl">
              Thirteen capabilities to execute with discipline
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter capabilities by domain"
            className="inline-flex border border-white/15 bg-white/[0.04] p-1"
          >
            {(
              [
                ["all", `All (${services.length})`],
                ["it", `IT Solutions (${services.filter((s) => s.category === "it").length})`],
                [
                  "non-it",
                  `Non-IT (${services.filter((s) => s.category === "non-it").length})`,
                ],
              ] as const
            ).map(([key, label]) => {
              const selected = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setFilter(key);
                    const nextList =
                      key === "all"
                        ? services
                        : services.filter((s) => s.category === key);
                    if (nextList[0] && !nextList.some((s) => s.slug === activeSlug)) {
                      setActiveSlug(nextList[0].slug);
                    }
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors ${selected
                      ? "bg-magenta text-white"
                      : "text-white/70 hover:text-white"
                    }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left: Vertical Interactive Capability List */}
          <div className="lg:col-span-6">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {filtered.map((service) => {
                const isActive = service.slug === activeService.slug;
                return (
                  <li key={service.slug}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveSlug(service.slug)}
                      onFocus={() => setActiveSlug(service.slug)}
                      onClick={() => setActiveSlug(service.slug)}
                      aria-current={isActive ? "true" : undefined}
                      className={`group flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange ${isActive ? "text-white" : "text-white/50 hover:text-white"
                        }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className={`h-2.5 w-2.5 shrink-0 transition-colors ${isActive ? "bg-magenta" : "bg-white/15 group-hover:bg-orange/70"
                            }`}
                        />
                        <span className="font-heading text-lg font-semibold leading-snug sm:text-xl">
                          {service.title}
                        </span>
                      </span>

                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                        {service.category === "it" ? "IT" : "Non-IT"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right: Spotlight Panel with Image, Capabilities & Direct CTAs */}
          <div
            aria-live="polite"
            className="border border-white/15 bg-white/[0.03] p-6 sm:p-8 lg:sticky lg:top-[180px] lg:col-span-6"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#061028]/80 via-transparent to-transparent"
              />
              <span className="absolute bottom-4 left-4 bg-magenta px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                {activeService.categoryLabel}
              </span>
            </div>

            <h3 className="mt-6 font-heading text-2xl font-bold leading-snug !text-white">
              {activeService.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-white/80">
              {activeService.heroLead}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/15 pt-5">
              <Link
                href={`/services/${activeService.slug}`}
                className="inline-flex min-h-[42px] items-center gap-2 bg-magenta px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-orange hover:text-navy"
              >
                <span>Inspect full capability</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href={`/contact?enquiry=services&solution=${encodeURIComponent(activeService.title)}`}
                className="inline-flex min-h-[42px] items-center gap-1.5 text-xs font-semibold text-orange hover:text-white"
              >
                <span>Discuss a requirement</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

