import Image from "next/image";
import Link from "next/link";
import type { ApiResult, SiteContactData } from "@/lib/api";

const FOOTER_LINK_CLASS =
  "inline-block py-1 sm:py-0.5 text-sm sm:text-[13.5px] leading-snug text-[#080D2E]/75 hover:text-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange";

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
      { label: "Partnership network", href: "/partnerships" },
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

function formatContactLabel(key: string): string {
  return key
    .replace(/_/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export default function Footer({
  siteContact,
}: {
  siteContact?: ApiResult<SiteContactData>;
} = {}) {
  const contactEntries =
    siteContact && siteContact.ok
      ? Object.entries(siteContact.data).filter(
          (entry): entry is [string, string] =>
            typeof entry[1] === "string" && entry[1].trim().length > 0
        )
      : [];

  return (
    <footer className="border-t border-gray-200 bg-white text-[#080D2E]">
      <div className="shell py-10 sm:py-12 lg:py-14">
        {/* Four-column desktop layout with vertical dividers; balanced grid on tablet & stacked dividers on mobile */}
        <div className="grid grid-cols-1 divide-y divide-gray-200 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-8 sm:divide-y-0 lg:grid-cols-[26%_26%_24%_1fr] lg:gap-0 lg:divide-x lg:divide-gray-200">
          {/* Column 1: 2. Company Branding & 3. Address and Legal Information */}
          <div className="pb-6 sm:pb-0 lg:pr-8">
            {/* 2. Company Branding */}
            <Link
              href="/"
              aria-label="Coral Swift home"
              className="inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
            >
              <Image
                src="/logo.png"
                alt="Coral Swift Technologies"
                width={140}
                height={104}
                loading="eager"
                className="h-9 w-auto sm:h-10"
              />
            </Link>

            {/* Official Partnership Information */}
            <p className="mt-3 text-xs sm:text-[13px] font-medium leading-snug text-[#080D2E]/80">
              Officially partnered with{" "}
              <span className="font-semibold text-[#080D2E]">VPD Technologies</span>.
            </p>

            {/* Verified CMS Contact Information (rendered only when populated by /api/v1/site/contact) */}
            {contactEntries.length > 0 && (
              <dl
                aria-label="Contact information"
                className="mt-4 space-y-1.5 border-t border-gray-200 pt-3 text-xs text-[#080D2E]/80"
              >
                {contactEntries.map(([key, value]) => {
                  const trimmed = value.trim();
                  const lowerKey = key.toLowerCase();
                  return (
                    <div key={key} className="flex flex-wrap gap-x-1.5">
                      <dt className="font-semibold text-[#080D2E]">
                        {formatContactLabel(key)}:
                      </dt>
                      <dd className="break-words">
                        {lowerKey.includes("email") ? (
                          <a
                            href={`mailto:${trimmed}`}
                            className="text-[#080D2E]/85 underline underline-offset-2 hover:text-orange"
                          >
                            {trimmed}
                          </a>
                        ) : lowerKey.includes("phone") || lowerKey.includes("tel") ? (
                          <a
                            href={`tel:${trimmed.replace(/\s+/g, "")}`}
                            className="text-[#080D2E]/85 underline underline-offset-2 hover:text-orange"
                          >
                            {trimmed}
                          </a>
                        ) : (
                          <span>{trimmed}</span>
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            )}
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
              <h2 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-[#080D2E] sm:text-base sm:tracking-normal sm:normal-case">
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
      </div>
    </footer>
  );
}
