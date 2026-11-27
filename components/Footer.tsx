"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const FOOTER_LINK_CLASS =
  "inline-block py-1 sm:py-0.5 text-sm sm:text-[13.5px] leading-snug text-white/75 transition-all duration-200 hover:translate-x-0.5 hover:text-orange hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange";

const QUICK_ACTION_LINK_CLASS =
  "inline-flex items-center text-sm font-semibold tracking-wide text-white/90 transition-colors duration-200 hover:text-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange";

const FOOTER_COLUMNS = [
  {
    heading: "Solutions",
    links: [
      { label: "All IT & Non-IT solutions", href: "/services" },
      { label: "ERP Solutions", href: "/services/erp-solutions" },
      {
        label: "Web Applications and Business Portals",
        href: "/services/web-applications-and-business-portals",
      },
      {
        label: "Custom Software Development",
        href: "/services/custom-software-development",
      },
      {
        label: "Cloud and Infrastructure",
        href: "/services/cloud-and-infrastructure",
      },
      {
        label: "Medical Coding and Billing",
        href: "/services/medical-coding-and-billing",
      },
      { label: "Healthcare Support", href: "/services/healthcare-support" },
      {
        label: "Data Entry and Document Processing",
        href: "/services/data-entry-and-document-processing",
      },
    ],
  },
  {
    heading: "Engagement",
    links: [
      { label: "Partnership ecosystem", href: "/partnerships" },
      { label: "Partner application", href: "/partnerships/apply" },
      { label: "Project opportunities", href: "/project-opportunities" },
      { label: "Strategic discussions", href: "/strategic-discussions" },
    ],
  },
  {
    heading: "Company & Legal",
    links: [
      { label: "About Coral Swift", href: "/about" },
      { label: "Insights", href: "/insights" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Data Protection Notice", href: "/data-protection" },
      { label: "Partner Guidelines", href: "/partner-guidelines" },
    ],
  },
] as const;

interface FooterProps {
  forceShowQuickActions?: boolean;
}

export default function Footer({ forceShowQuickActions = false }: FooterProps) {
  const pathname = usePathname();
  const isHomepage = pathname === "/";
  const showQuickActions = forceShowQuickActions || !isHomepage;

  return (
    <footer className="bg-[#07112B] text-white">
      <div className="shell py-10 sm:py-12 lg:py-14">
        {/* 1. Top Section – Quick Action Buttons: Only shown on non-homepage routes */}
        {showQuickActions && (
          <div className="border-b border-white/10 pb-6 mb-8 sm:mb-10">
            <nav
              aria-label="Quick actions"
              className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8"
            >
              <Link href="/contact#status" className={QUICK_ACTION_LINK_CLASS}>
                Check Enquiry Status
              </Link>
              <span
                className="hidden sm:inline-block h-3.5 w-px bg-white/20"
                aria-hidden="true"
              />
              <Link href="/meetings" className={QUICK_ACTION_LINK_CLASS}>
                Request a Meeting
              </Link>
              <span
                className="hidden sm:inline-block h-3.5 w-px bg-white/20"
                aria-hidden="true"
              />
              <Link href="/contact" className={QUICK_ACTION_LINK_CLASS}>
                Contact
              </Link>
            </nav>
          </div>
        )}

        {/* Four-column desktop layout with vertical dividers; balanced grid on tablet & stacked dividers on mobile */}
        <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-8 sm:divide-y-0 lg:grid-cols-[26%_26%_24%_1fr] lg:gap-0 lg:divide-x lg:divide-white/15">
          {/* Column 1: 2. Company Branding & 3. Address and Legal Information */}
          <div className="pb-6 sm:pb-0 lg:pr-8">
            {/* 2. Company Branding */}
            <Link
              href="/"
              aria-label="Coral Swift home"
              className="inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
            >
              <Image
                src="/logo-white.png"
                alt="Coral Swift Technologies"
                width={140}
                height={104}
                loading="eager"
                className="h-9 w-auto sm:h-10"
              />
            </Link>

            {/* Official Partnership Information */}
            <p className="mt-3 text-xs sm:text-[13px] font-medium leading-snug text-white/90">
              Officially partnered with{" "}
              <span className="font-semibold text-white">VPD Technologies</span>.
            </p>

            {/* 3. Official Registered Address */}
            <address className="mt-4 not-italic text-xs sm:text-[12.5px] leading-relaxed text-white/75">
              <span className="block font-semibold text-white/95">
                JQ CHAMBERS
              </span>
              <span className="block">Dr No. 3-50/5, Plot No. 5,</span>
              <span className="block">Serilingampalle (M), Gachibowli,</span>
              <span className="block">Hyderabad, Telangana – 500032.</span>
            </address>
          </div>

          {/* Columns 2–4: Solutions, Engagement, Company & Legal */}
          {FOOTER_COLUMNS.map((col, idx) => (
            <nav
              key={col.heading}
              aria-label={col.heading}
              className={`py-5 sm:py-0 lg:px-8 ${
                idx === FOOTER_COLUMNS.length - 1 ? "pb-0 lg:pr-0" : ""
              }`}
            >
              <h2 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-white/95 sm:text-base sm:tracking-normal sm:normal-case">
                {col.heading}
              </h2>
              <ul className="mt-3 space-y-2 sm:mt-2.5 sm:space-y-1">
                {col.links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={FOOTER_LINK_CLASS}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Horizontal divider + Copyright */}
        <div className="mt-8 border-t border-white/10 pt-4">
          <p className="text-xs leading-relaxed text-white/65">
            &copy; Coral Swift. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
