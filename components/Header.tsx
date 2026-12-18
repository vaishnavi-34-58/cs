"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import type { PublicContentItem } from "@/lib/api";
import { parseCmsPrimaryNav } from "@/lib/cms";
import { COLLABORATE_MENU, PROJECTS_MENU, SOLUTIONS_MENU } from "@/lib/content";

type DropdownKey = "solutions" | "projects" | "collaborate" | null;

type NavItem = {
  href: string;
  label: string;
  dropdown?: DropdownKey;
};

const PRIMARY_NAV: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Solutions", dropdown: "solutions" },
  { href: "/projects", label: "Projects", dropdown: "projects" },
  { href: "/collaborate", label: "Collaborate", dropdown: "collaborate" },
  { href: "/about", label: "About" },
];

export default function Header({
  cmsNav,
  cmsServices,
}: {
  cmsNav?: PublicContentItem[];
  cmsServices?: PublicContentItem[];
} = {}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<DropdownKey>(null);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const headerRef = useRef<HTMLElement>(null);
  const solutionsBtnRef = useRef<HTMLButtonElement>(null);
  const projectsBtnRef = useRef<HTMLButtonElement>(null);
  const collaborateBtnRef = useRef<HTMLButtonElement>(null);
  const projectsHoverOpenedRef = useRef(false);
  const projectsClickPinnedRef = useRef(false);

  const parsedNav = cmsNav && cmsNav.length > 0 ? parseCmsPrimaryNav(cmsNav) : null;
  const primaryNav: NavItem[] = parsedNav
    ? parsedNav.map((item) => ({
        href: item.href,
        label: item.label,
        dropdown:
          item.href === "/services"
            ? "solutions"
            : item.href === "/projects" || item.href === "/case-studies"
              ? "projects"
              : item.href === "/collaborate" || item.href === "/partnerships"
                ? "collaborate"
                : undefined,
      }))
    : PRIMARY_NAV;

  const cmsServiceBySlug = new Map(
    (cmsServices ?? []).map((item) => [item.slug, item])
  );
  const knownSolutionHrefs = new Set<string>([
    ...SOLUTIONS_MENU.it.map((i) => i.href),
    ...SOLUTIONS_MENU.nonIt.map((i) => i.href),
  ]);
  const dynamicCmsIt = (cmsServices ?? [])
    .filter(
      (s) =>
        !knownSolutionHrefs.has(`/services/${s.slug}`) &&
        !(s.category ?? "").toLowerCase().includes("non-it")
    )
    .map((s) => ({ label: s.title, href: `/services/${s.slug}` }));
  const dynamicCmsNonIt = (cmsServices ?? [])
    .filter(
      (s) =>
        !knownSolutionHrefs.has(`/services/${s.slug}`) &&
        (s.category ?? "").toLowerCase().includes("non-it")
    )
    .map((s) => ({ label: s.title, href: `/services/${s.slug}` }));

  const itMenuItems = [
    ...SOLUTIONS_MENU.it.map((item) => {
      const slug = item.href.replace("/services/", "");
      const cmsItem = cmsServiceBySlug.get(slug);
      return cmsItem ? { ...item, label: cmsItem.title } : item;
    }),
    ...dynamicCmsIt,
  ];
  const nonItMenuItems = [
    ...SOLUTIONS_MENU.nonIt.map((item) => {
      const slug = item.href.replace("/services/", "");
      const cmsItem = cmsServiceBySlug.get(slug);
      return cmsItem ? { ...item, label: cmsItem.title } : item;
    }),
    ...dynamicCmsNonIt,
  ];

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
    projectsHoverOpenedRef.current = false;
    projectsClickPinnedRef.current = false;
  }, [pathname]);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
        projectsHoverOpenedRef.current = false;
        projectsClickPinnedRef.current = false;
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenDropdown((prev) => {
          if (prev === "solutions") solutionsBtnRef.current?.focus();
          if (prev === "projects") projectsBtnRef.current?.focus();
          if (prev === "collaborate") collaborateBtnRef.current?.focus();
          return null;
        });
        projectsHoverOpenedRef.current = false;
        projectsClickPinnedRef.current = false;
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleDropdown = (key: Exclude<DropdownKey, null>) => {
    if (key !== "projects") {
      projectsHoverOpenedRef.current = false;
      projectsClickPinnedRef.current = false;
    }
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const handleProjectsMouseEnter = () => {
    if (openDropdown !== "projects") {
      projectsHoverOpenedRef.current = true;
      projectsClickPinnedRef.current = false;
      setOpenDropdown("projects");
    }
  };

  const handleProjectsMouseLeave = () => {
    if (openDropdown === "projects" && !projectsClickPinnedRef.current) {
      projectsHoverOpenedRef.current = false;
      setOpenDropdown(null);
    }
  };

  const handleProjectsClick = () => {
    if (openDropdown === "projects" && projectsHoverOpenedRef.current) {
      projectsHoverOpenedRef.current = false;
      projectsClickPinnedRef.current = true;
      return;
    }
    if (openDropdown === "projects") {
      projectsHoverOpenedRef.current = false;
      projectsClickPinnedRef.current = false;
      setOpenDropdown(null);
      return;
    }
    projectsHoverOpenedRef.current = false;
    projectsClickPinnedRef.current = true;
    setOpenDropdown("projects");
  };

  const handleAnchorLinkClick = (href: string, onClose: () => void) => {
    onClose();
    const hashIndex = href.indexOf("#");
    if (hashIndex === -1) return;
    const targetPath = href.slice(0, hashIndex) || "/";
    const targetId = href.slice(hashIndex + 1);
    if (pathname === targetPath && targetId && typeof document !== "undefined") {
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full bg-[#080B2E] text-white shadow-sm"
    >
      {/* Main header */}
      <div className="border-b border-white/10">
        <div className="shell flex h-[76px] items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="Coral Swift home"
            className="flex shrink-0 items-center py-1"
          >
            <Image
              src="/logo-white.png"
              alt="Coral Swift Technologies"
              width={150}
              height={111}
              className="h-[36px] w-auto sm:h-[42px]"
              priority
            />
          </Link>

          {/* Desktop navigation: evenly centered links + right-aligned Contact CTA */}
          <nav
            aria-label="Main"
            className="hidden flex-1 items-center justify-between lg:flex"
          >
            <div className="mx-auto flex items-center justify-center gap-8 xl:gap-12 text-[14px] font-medium text-white">
              {primaryNav.map((item) => {
                if (item.dropdown === "solutions") {
                  return (
                    <div key={item.label} className="relative flex items-center">
                      <button
                        ref={solutionsBtnRef}
                        type="button"
                        aria-expanded={openDropdown === "solutions"}
                        aria-controls="desktop-solutions-menu"
                        aria-haspopup="true"
                        onClick={() => toggleDropdown("solutions")}
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap px-2 py-5 text-white transition-colors duration-150 ${
                          isActive("/services")
                            ? "font-bold text-white"
                            : "text-white/90 hover:text-white"
                        }`}
                      >
                        <span>Solutions</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-150 ${
                            openDropdown === "solutions"
                              ? "rotate-180 text-white"
                              : "text-white/70"
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                    {openDropdown === "solutions" && (
                      <div
                        id="desktop-solutions-menu"
                        className="absolute left-1/2 top-full w-[720px] -translate-x-1/2 pt-1"
                      >
                        <div className="border border-line bg-white p-7 shadow-elevated text-navy">
                          <div className="mb-6 flex items-end justify-between gap-6 border-b border-line pb-5">
                            <div>
                              <p className="font-heading text-base font-bold text-navy">
                                {SOLUTIONS_MENU.overview.label}
                              </p>
                              <p className="mt-1 text-xs text-muted">
                                {SOLUTIONS_MENU.overview.description}
                              </p>
                            </div>
                            <Link
                              href={SOLUTIONS_MENU.overview.href}
                              onClick={() => setOpenDropdown(null)}
                              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-magenta hover:text-navy"
                            >
                              View all solutions
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>

                          <div className="grid grid-cols-2 gap-10">
                            <div>
                              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                                IT Solutions
                              </p>
                              <ul className="space-y-0.5">
                                {itMenuItems.map((item) => (
                                  <li key={item.href}>
                                    <Link
                                      href={item.href}
                                      onClick={() => setOpenDropdown(null)}
                                      aria-current={
                                        pathname === item.href ? "page" : undefined
                                      }
                                      className={`block border-l-2 px-3 py-1.5 text-[13px] ${
                                        pathname === item.href
                                          ? "border-magenta bg-warm font-semibold text-navy"
                                          : "border-transparent text-navy2 hover:border-navy/30 hover:bg-soft hover:text-navy"
                                      }`}
                                    >
                                      {item.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                                Non-IT &amp; Business Operations
                              </p>
                              <ul className="space-y-0.5">
                                {nonItMenuItems.map((item) => (
                                  <li key={item.href}>
                                    <Link
                                      href={item.href}
                                      onClick={() => setOpenDropdown(null)}
                                      aria-current={
                                        pathname === item.href ? "page" : undefined
                                      }
                                      className={`block border-l-2 px-3 py-1.5 text-[13px] ${
                                        pathname === item.href
                                          ? "border-magenta bg-warm font-semibold text-navy"
                                          : "border-transparent text-navy2 hover:border-navy/30 hover:bg-soft hover:text-navy"
                                      }`}
                                    >
                                      {item.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs">
                            <span className="text-muted">
                              Team coordination, quality assurance &amp; governance
                            </span>
                            <div className="flex items-center gap-5">
                              <Link
                                href="/collaborate"
                                onClick={() => setOpenDropdown(null)}
                                className="font-semibold text-navy hover:text-magenta"
                              >
                                Collaboration model &rarr;
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              if (item.dropdown === "projects") {
                const projectsActive =
                  isActive("/projects") || isActive("/case-studies");
                return (
                  <div
                    key={item.label}
                    className="relative flex items-center"
                    onMouseEnter={handleProjectsMouseEnter}
                    onMouseLeave={handleProjectsMouseLeave}
                  >
                    <button
                      ref={projectsBtnRef}
                      type="button"
                      aria-expanded={openDropdown === "projects"}
                      aria-controls="desktop-projects-menu"
                      aria-haspopup="true"
                      onClick={handleProjectsClick}
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap px-2 py-5 text-white transition-colors duration-150 ${
                        projectsActive
                          ? "font-bold text-white"
                          : "text-white/90 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-150 ${
                          openDropdown === "projects"
                            ? "rotate-180 text-white"
                            : "text-white/70"
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {openDropdown === "projects" && (
                      <div
                        id="desktop-projects-menu"
                        className="absolute left-0 top-full w-[380px] pt-1"
                      >
                        <div className="border border-line bg-white p-2 shadow-elevated text-navy">
                          <ul className="divide-y divide-line">
                            {PROJECTS_MENU.map((menuItem) => {
                              const current =
                                menuItem.href === "/projects"
                                  ? pathname === "/projects"
                                  : isActive(menuItem.href);
                              return (
                                <li key={menuItem.href}>
                                  <Link
                                    href={menuItem.href}
                                    onClick={() => setOpenDropdown(null)}
                                    aria-current={current ? "page" : undefined}
                                    className={`group block px-4 py-3 hover:bg-soft ${
                                      current ? "bg-warm" : ""
                                    }`}
                                  >
                                    <p
                                      className={`font-heading text-sm font-semibold group-hover:text-magenta ${
                                        current ? "text-magenta" : "text-navy"
                                      }`}
                                    >
                                      {menuItem.label}
                                    </p>
                                    <p className="mt-1 text-xs leading-relaxed text-muted">
                                      {menuItem.description}
                                    </p>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              if (item.dropdown === "collaborate") {
                return (
                  <div key={item.label} className="relative flex items-center">
                    <button
                      ref={collaborateBtnRef}
                      type="button"
                      aria-expanded={openDropdown === "collaborate"}
                      aria-controls="desktop-collaborate-menu"
                      aria-haspopup="true"
                      onClick={() => toggleDropdown("collaborate")}
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap px-2 py-5 text-white transition-colors duration-150 ${
                        isActive("/collaborate") || isActive("/partnerships")
                          ? "font-bold text-white"
                          : "text-white/90 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-150 ${
                          openDropdown === "collaborate"
                            ? "rotate-180 text-white"
                            : "text-white/70"
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {openDropdown === "collaborate" && (
                      <div
                        id="desktop-collaborate-menu"
                        className="absolute left-0 top-full w-[380px] pt-1"
                      >
                        <div className="border border-line bg-white p-2 shadow-elevated text-navy">
                          <ul className="divide-y divide-line">
                            {COLLABORATE_MENU.map((menuItem) => (
                              <li key={menuItem.href}>
                                <Link
                                  href={menuItem.href}
                                  onClick={() =>
                                    handleAnchorLinkClick(menuItem.href, () =>
                                      setOpenDropdown(null)
                                    )
                                  }
                                  className="group block px-4 py-3 hover:bg-soft"
                                >
                                  <p className="font-heading text-sm font-semibold text-navy group-hover:text-magenta">
                                    {menuItem.label}
                                  </p>
                                  <p className="mt-1 text-xs leading-relaxed text-muted">
                                    {menuItem.description}
                                  </p>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`inline-flex items-center whitespace-nowrap px-2 py-5 text-white transition-colors duration-150 ${
                    isActive(item.href)
                      ? "font-bold text-white"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            </div>

            <Link
              href="/contact"
              className="shrink-0 inline-flex h-10 items-center justify-center whitespace-nowrap rounded-sm border border-white/40 bg-transparent px-4 text-[13.5px] font-medium text-white transition-colors duration-200 hover:border-white hover:bg-white/10"
            >
              <span>Contact Us</span>
            </Link>
          </nav>

          {/* Mobile menu trigger */}
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-white/30 text-white transition-colors hover:bg-white/10 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full max-h-[calc(100vh-7rem)] overflow-y-auto overscroll-contain border-b border-line bg-white shadow-elevated lg:hidden"
        >
          <div className="shell py-4">
            <ul className="divide-y divide-line">
              <li>
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[52px] items-center py-3 text-base font-semibold ${
                    isActive("/") ? "text-magenta" : "text-navy"
                  }`}
                >
                  Home
                </Link>
              </li>

              <li>
                <button
                  type="button"
                  aria-expanded={mobileSection === "solutions"}
                  aria-controls="mobile-solutions"
                  onClick={() =>
                    setMobileSection((prev) =>
                      prev === "solutions" ? null : "solutions"
                    )
                  }
                  className={`flex min-h-[52px] w-full items-center justify-between py-3 text-left text-base font-semibold ${
                    isActive("/services") ? "text-magenta" : "text-navy"
                  }`}
                >
                  <span>Solutions</span>
                  <ChevronDown
                    className={`h-4 w-4 ${
                      mobileSection === "solutions" ? "rotate-180 text-magenta" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileSection === "solutions" && (
                  <div id="mobile-solutions" className="space-y-5 pb-5">
                    <Link
                      href="/services"
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-magenta"
                    >
                      All solutions
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <div>
                      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                        IT Solutions
                      </p>
                      <ul className="grid gap-1 sm:grid-cols-2">
                        {itMenuItems.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => setMobileOpen(false)}
                              className="block py-1.5 text-sm text-navy2 hover:text-navy"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                        Non-IT &amp; Business Operations
                      </p>
                      <ul className="grid gap-1 sm:grid-cols-2">
                        {nonItMenuItems.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => setMobileOpen(false)}
                              className="block py-1.5 text-sm text-navy2 hover:text-navy"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </li>

              <li>
                <button
                  type="button"
                  aria-expanded={mobileSection === "projects"}
                  aria-controls="mobile-projects"
                  onClick={() =>
                    setMobileSection((prev) =>
                      prev === "projects" ? null : "projects"
                    )
                  }
                  className={`flex min-h-[52px] w-full items-center justify-between py-3 text-left text-base font-semibold ${
                    isActive("/projects") || isActive("/case-studies")
                      ? "text-magenta"
                      : "text-navy"
                  }`}
                >
                  <span>Projects</span>
                  <ChevronDown
                    className={`h-4 w-4 ${
                      mobileSection === "projects"
                        ? "rotate-180 text-magenta"
                        : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileSection === "projects" && (
                  <ul id="mobile-projects" className="space-y-1 pb-5">
                    {PROJECTS_MENU.map((menuItem) => (
                      <li key={menuItem.href}>
                        <Link
                          href={menuItem.href}
                          onClick={() => setMobileOpen(false)}
                          className="block py-1.5 text-sm text-navy2 hover:text-navy"
                        >
                          {menuItem.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              <li>
                <button
                  type="button"
                  aria-expanded={mobileSection === "collaborate"}
                  aria-controls="mobile-collaborate"
                  onClick={() =>
                    setMobileSection((prev) =>
                      prev === "collaborate" ? null : "collaborate"
                    )
                  }
                  className={`flex min-h-[52px] w-full items-center justify-between py-3 text-left text-base font-semibold ${
                    isActive("/collaborate") || isActive("/partnerships")
                      ? "text-magenta"
                      : "text-navy"
                  }`}
                >
                  <span>Collaborate</span>
                  <ChevronDown
                    className={`h-4 w-4 ${
                      mobileSection === "collaborate"
                        ? "rotate-180 text-magenta"
                        : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileSection === "collaborate" && (
                  <ul id="mobile-collaborate" className="space-y-1 pb-5">
                    {COLLABORATE_MENU.map((menuItem) => (
                      <li key={menuItem.href}>
                        <Link
                          href={menuItem.href}
                          onClick={() =>
                            handleAnchorLinkClick(menuItem.href, () =>
                              setMobileOpen(false)
                            )
                          }
                          className="block py-1.5 text-sm text-navy2 hover:text-navy"
                        >
                          {menuItem.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              {[
                { href: "/about", label: "About" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[52px] items-center py-3 text-base font-semibold ${
                      isActive(item.href) ? "text-magenta" : "text-navy"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-5 flex min-h-[48px] w-full items-center justify-center rounded-sm border border-navy bg-transparent px-4 py-3 text-sm font-semibold text-navy transition-colors duration-200 hover:bg-navy hover:text-white"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
