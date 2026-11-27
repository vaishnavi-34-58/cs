import type { MetadataRoute } from "next";
import { getContentSitemap } from "@/lib/api";
import { LEGAL_DOCS } from "@/lib/content";
import { SERVICES } from "@/lib/services-data";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/partnerships",
    "/partnerships/apply",
    "/project-opportunities",
    "/strategic-discussions",
    "/insights",
    "/contact",
    "/meetings",
  ].map((route) => ({
    url: `${SITE_URL}${route || "/"}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority:
      route === ""
        ? 1.0
        : route === "/services" || route === "/partnerships"
          ? 0.9
          : 0.8,
  }));

  const serviceRoutes = SERVICES.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const legalRoutes = Object.keys(LEGAL_DOCS).map((slug) => ({
    url: `${SITE_URL}/${slug}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.4,
  }));

  const cmsRes = await getContentSitemap();
  const cmsRoutes =
    cmsRes.ok && Array.isArray(cmsRes.data)
      ? cmsRes.data
          .filter((item) => typeof item.slug === "string" && item.slug.trim())
          .map((item) => ({
            url: `${SITE_URL}/insights/${encodeURIComponent(item.slug)}`,
            lastModified: item.updated_at
              ? new Date(item.updated_at)
              : item.last_modified
                ? new Date(item.last_modified)
                : now,
            changeFrequency: "weekly" as const,
            priority: 0.7,
          }))
      : [];

  return [...staticRoutes, ...serviceRoutes, ...legalRoutes, ...cmsRoutes];
}
