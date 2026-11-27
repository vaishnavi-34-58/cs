"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

export type StickySectionLink = {
  id: string;
  label: string;
};

/**
 * Sticky in-page section navigation bar inspired by Accenture Services subpages.
 * Collapses cleanly into an accordion drawer on narrow mobile screens and highlights
 * the active section via IntersectionObserver on scroll.
 */
export function ServicesStickyNav({
  title,
  items,
}: {
  title: string;
  items: readonly StickySectionLink[];
}) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.1, 0.4] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="sticky top-[80px] z-30 border-b border-white/15 bg-[#081331]/95 text-white backdrop-blur-md md:top-[116px]">
      <div className="shell">
        <div className="flex min-h-[52px] items-center justify-between gap-4">
          <span className="truncate font-heading text-xs font-semibold uppercase tracking-[0.14em] text-orange">
            {title}
          </span>

          {/* Desktop horizontal section tabs */}
          <nav
            aria-label="Section navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {items.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`whitespace-nowrap px-3.5 py-3 text-xs font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange ${
                    active
                      ? "bg-magenta text-white"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile dropdown trigger */}
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="services-mobile-subnav"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold text-white lg:hidden"
          >
            <span>Jump to section</span>
            <ChevronDown
              className={`h-4 w-4 text-orange transition-transform duration-200 ${
                mobileOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Mobile expandable section links */}
        {mobileOpen && (
          <nav
            id="services-mobile-subnav"
            aria-label="Mobile section navigation"
            className="border-t border-white/10 pb-3 pt-2 lg:hidden"
          >
            <ul className="grid gap-1">
              {items.map((item) => {
                const active = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => {
                        setActiveId(item.id);
                        setMobileOpen(false);
                      }}
                      className={`block px-3 py-2 text-xs font-semibold ${
                        active
                          ? "bg-magenta text-white"
                          : "text-white/80 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </div>
  );
}

