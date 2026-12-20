import type { ApiResult, SiteContactData } from "@/lib/api";

const PRODUCTION_FALLBACK_URL = "https://coralswift.com";

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (!raw) {
    return process.env.NODE_ENV === "production"
      ? PRODUCTION_FALLBACK_URL
      : "http://localhost:3000";
  }

  const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(raw);
  if (isLocal && process.env.NODE_ENV === "production") {
    return PRODUCTION_FALLBACK_URL;
  }

  return raw;
}

export const SITE_URL = resolveSiteUrl();

export const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Coral Swift Technologies",
} as const;

export const CONFIRMED_SITE_CONTACT = {
  email: "info@coralswift.com",
  phone: "+1 412-491-8810",
} as const;

/**
 * Resolves business contact entries for public display, merging any live CMS
 * overrides cleanly with Coral Swift's confirmed email and phone without duplicating fields.
 */
export function resolveDisplayContactEntries(
  siteContact?: ApiResult<SiteContactData>
): Array<[string, string]> {
  const entries = new Map<string, string>();
  entries.set("email", CONFIRMED_SITE_CONTACT.email);
  entries.set("phone", CONFIRMED_SITE_CONTACT.phone);

  if (siteContact?.ok && siteContact.data) {
    for (const [key, value] of Object.entries(siteContact.data)) {
      if (typeof value !== "string") continue;
      const trimmed = value.trim();
      if (!trimmed) continue;

      const lowerKey = key.toLowerCase();
      if (lowerKey.includes("email")) {
        entries.delete("email");
      } else if (lowerKey.includes("phone") || lowerKey.includes("tel")) {
        entries.delete("phone");
      }
      entries.set(key, trimmed);
    }
  }

  return Array.from(entries.entries());
}
