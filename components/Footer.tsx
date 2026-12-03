import Image from "next/image";
import Link from "next/link";
import type { ApiResult, SiteContactData } from "@/lib/api";

const FOOTER_LINK_CLASS =
  "inline-block py-1 sm:py-0.5 text-sm sm:text-[13.5px] leading-snug text-[#080D2E]/80 transition-colors hover:text-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange";

const FOOTER_HEADING_CLASS =
  "font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#080D2E]";

const SOLUTIONS_LINKS = [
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
] as const;

const COLLABORATE_LINKS = [
  { label: "Collaboration overview", href: "/collaborate" },
  { label: "Collaboration models", href: "/collaborate#pathways" },
  { label: "Global delivery model", href: "/collaborate#corridor" },
] as const;

const RESOURCES_LINKS = [
  { label: "Insights", href: "/insights" },
  { label: "Collaboration Guidelines", href: "/collaboration-guidelines" },
  { label: "Data Protection Notice", href: "/data-protection" },
] as const;

const COMPANY_LINKS = [
  { label: "About Coral Swift", href: "/about" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
] as const;

function formatContactLabel(key: string): string {
  return key
    .replace(/_/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function ContactIcon({
  kind,
  className,
}: {
  kind: "chat" | "mail" | "phone" | "pin";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {kind === "chat" && (
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      )}
      {kind === "mail" && (
        <>
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </>
      )}
      {kind === "phone" && (
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      )}
      {kind === "pin" && (
        <>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </>
      )}
    </svg>
  );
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

  const solutionsLeft = SOLUTIONS_LINKS.slice(0, 4);
  const solutionsRight = SOLUTIONS_LINKS.slice(4);

  return (
    <footer className="border-t border-gray-200 bg-white text-[#080D2E]">
      <div className="shell py-10 sm:py-12 lg:py-14">
        {/* Top-left company logo aligned with Contact column */}
        <div className="mb-8 sm:mb-9">
          <Link
            href="/"
            aria-label="Coral Swift home"
            className="inline-flex w-fit items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
          >
            <Image
              src="/logo.png"
              alt="Coral Swift Technologies"
              width={140}
              height={104}
              loading="eager"
              className="h-9 w-auto"
            />
          </Link>
        </div>

        {/* Five-column enterprise layout aligned along a shared heading baseline */}
        <div className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-12 lg:gap-x-7 lg:gap-y-0">
          {/* Column 1: Contact */}
          <div className="lg:col-span-2">
            <h2 className={FOOTER_HEADING_CLASS}>Contact</h2>
            <ul className="mt-3.5 space-y-2.5">
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm sm:text-[13.5px] font-medium text-[#080D2E]/85 transition-colors hover:text-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
                >
                  <ContactIcon kind="chat" className="h-4 w-4 shrink-0 text-orange" />
                  <span>Contact Us</span>
                </Link>
              </li>
            </ul>

            {contactEntries.length > 0 && (
              <dl
                aria-label="Contact information"
                className="mt-4 space-y-2 border-t border-gray-100 pt-3 text-xs text-[#080D2E]/80"
              >
                {contactEntries.map(([key, value]) => {
                  const trimmed = value.trim();
                  const lowerKey = key.toLowerCase();
                  const iconKind = lowerKey.includes("email")
                    ? "mail"
                    : lowerKey.includes("phone") || lowerKey.includes("tel")
                      ? "phone"
                      : "pin";
                  return (
                    <div key={key} className="flex items-start gap-2">
                      <ContactIcon
                        kind={iconKind}
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#080D2E]/55"
                      />
                      <div className="min-w-0">
                        <dt className="sr-only">{formatContactLabel(key)}</dt>
                        <dd className="break-words leading-snug">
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
                    </div>
                  );
                })}
              </dl>
            )}
          </div>

          {/* Column 2: Solutions (balanced 2-column grid to keep vertical height compact) */}
          <nav
            aria-label="Solutions"
            className="sm:col-span-2 md:col-span-2 lg:col-span-4"
          >
            <h2 className={`${FOOTER_HEADING_CLASS} text-center`}>Solutions</h2>
            <div className="mt-3.5 grid grid-cols-2 gap-x-5 gap-y-1.5 sm:gap-x-6">
              <ul className="space-y-1.5">
                {solutionsLeft.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={FOOTER_LINK_CLASS}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-1.5">
                {solutionsRight.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={FOOTER_LINK_CLASS}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* Column 3: Collaborate */}
          <nav aria-label="Collaborate" className="lg:col-span-2">
            <h2 className={FOOTER_HEADING_CLASS}>Collaborate</h2>
            <ul className="mt-3.5 space-y-1.5">
              {COLLABORATE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={FOOTER_LINK_CLASS}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Resources */}
          <nav aria-label="Resources" className="lg:col-span-2">
            <h2 className={FOOTER_HEADING_CLASS}>Resources</h2>
            <ul className="mt-3.5 space-y-1.5">
              {RESOURCES_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={FOOTER_LINK_CLASS}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 5: Company */}
          <nav aria-label="Company" className="lg:col-span-2">
            <h2 className={FOOTER_HEADING_CLASS}>Company</h2>
            <ul className="mt-3.5 space-y-1.5">
              {COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={FOOTER_LINK_CLASS}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom company disclosure bar */}
        <div className="mt-10 border-t border-gray-200 pt-6">
          <p className="text-xs sm:text-[13px] font-medium leading-snug text-[#080D2E]/80">
            Officially partnered with{" "}
            <span className="font-semibold text-[#080D2E]">VPD Technologies</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
