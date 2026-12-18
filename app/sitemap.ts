import type { MetadataRoute } from "next";
import { getContentSitemap } from "@/lib/api";
import { LEGAL_DOCS } from "@/lib/content";
import { SERVICES } from "@/lib/services-data";
import {
  getAvailableProjects,
  getCaseStudies,
  getCertifications,
  getLeadershipMembers,
  getSecurityItems,
} from "@/lib/site-sections";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/collaborate",
    "/collaborate/apply",
    "/projects",
    "/projects/completed",
    "/certifications",
    "/case-studies",
    "/leadership",
    "/security",
    "/strategic-discussions",
    "/insights",
    "/contact",
  ].map((route) => ({
    url: `${SITE_URL}${route || "/"}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority:
      route === ""
        ? 1.0
        : route === "/services" || route === "/collaborate"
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

  const [cmsRes, projectsRes, certsRes, caseStudiesRes, leadershipRes, securityRes] =
    await Promise.all([
      getContentSitemap(),
      getAvailableProjects({ page: 1, page_size: 100 }),
      getCertifications({ page: 1, page_size: 100 }),
      getCaseStudies({ page: 1, page_size: 100 }),
      getLeadershipMembers({ page: 1, page_size: 100 }),
      getSecurityItems({ page: 1, page_size: 100 }),
    ]);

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

  const toDynamicRoutes = (
    prefix: string,
    items: Array<{ slug: string; published_at?: string | null }> | null | undefined
  ) =>
    Array.isArray(items)
      ? items
          .filter((i) => typeof i.slug === "string" && i.slug.trim())
          .map((i) => ({
            url: `${SITE_URL}${prefix}/${encodeURIComponent(i.slug)}`,
            lastModified: i.published_at ? new Date(i.published_at) : now,
            changeFrequency: "weekly" as const,
            priority: 0.7,
          }))
      : [];

  const dynamicSectionRoutes = [
    ...toDynamicRoutes("/projects", projectsRes.ok ? projectsRes.data : null),
    ...toDynamicRoutes("/certifications", certsRes.ok ? certsRes.data : null),
    ...toDynamicRoutes("/case-studies", caseStudiesRes.ok ? caseStudiesRes.data : null),
    ...toDynamicRoutes("/leadership", leadershipRes.ok ? leadershipRes.data : null),
    ...toDynamicRoutes("/security", securityRes.ok ? securityRes.data : null),
  ];

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...legalRoutes,
    ...cmsRoutes,
    ...dynamicSectionRoutes,
  ];
}
