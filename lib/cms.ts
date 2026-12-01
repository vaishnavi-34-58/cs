import {
  getPublishedContent,
  getPublishedContentBySlug,
  type PublicContentDetail,
  type PublicContentItem,
  type PublicContentType,
} from "@/lib/api";
import type { LegalDoc, LegalSection } from "@/lib/content";
import type { ServiceDetail } from "@/lib/services-data";

export type CmsNavLink = {
  label: string;
  href: string;
};

export type CmsHeroData = {
  headlineLine1: string;
  headlineLine2?: string;
  supportingText?: string;
  primaryCta?: CmsNavLink;
  secondaryCta?: CmsNavLink;
  imageSrc?: string;
  imageAlt?: string;
};

/** Allow only safe local paths or HTTPS URLs for CMS links and media. */
export function resolveSafeUrl(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
  if (trimmed.startsWith("https://")) return trimmed;
  return undefined;
}

/** Return true for external HTTPS images that must bypass Next local Image optimization. */
export function isExternalImageUrl(src: string | undefined): boolean {
  return Boolean(src && src.startsWith("https://"));
}

export function readCmsString(
  data: Record<string, unknown> | null | undefined,
  ...keys: string[]
): string | undefined {
  if (!data) return undefined;
  for (const key of keys) {
    const val = data[key];
    if (typeof val === "string" && val.trim()) {
      return val.trim();
    }
  }
  return undefined;
}

export function readCmsStringArray(
  data: Record<string, unknown> | null | undefined,
  ...keys: string[]
): string[] {
  if (!data) return [];
  for (const key of keys) {
    const val = data[key];
    if (Array.isArray(val)) {
      const cleaned = val
        .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
        .map((item) => item.trim());
      if (cleaned.length > 0) return cleaned;
    }
  }
  return [];
}

/** Fetch all published CMS items of a type, returning [] cleanly on error or empty state. */
export async function getPublishedCmsList(
  type: PublicContentType
): Promise<PublicContentItem[]> {
  const res = await getPublishedContent(type);
  return res.ok && Array.isArray(res.data) ? res.data : [];
}

/** Fetch a single published CMS item by slug, returning null on 404 or type mismatch. */
export async function getPublishedCmsItem(
  slug: string,
  expectedType?: PublicContentType
): Promise<PublicContentDetail | null> {
  const res = await getPublishedContentBySlug(slug);
  if (!res.ok) return null;
  if (expectedType && res.data.content_type !== expectedType) return null;
  return res.data;
}

/** Map published CMS `hero` entries into HomeHero props when present. */
export function parseCmsHero(
  items: PublicContentItem[],
  detail?: PublicContentDetail | null
): CmsHeroData | null {
  const source = detail ?? items.find((i) => i.slug === "home" || i.slug === "homepage") ?? items[0];
  if (!source) return null;

  const data = source.data ?? undefined;
  const line1 =
    readCmsString(data, "headline_line_1", "headlineLine1") ?? source.title.trim();
  const line2 = readCmsString(data, "headline_line_2", "headlineLine2", "subtitle");
  const bodyFallback =
    detail && typeof detail.body === "string" && detail.body.trim()
      ? detail.body.trim()
      : undefined;
  const supportingText =
    readCmsString(data, "supporting_text", "supportingText", "description") ??
    source.summary?.trim() ??
    bodyFallback;

  const primaryLabel = readCmsString(data, "primary_cta_label", "cta_label");
  const primaryHref = resolveSafeUrl(
    readCmsString(data, "primary_cta_href", "cta_href")
  );
  const secondaryLabel = readCmsString(data, "secondary_cta_label");
  const secondaryHref = resolveSafeUrl(readCmsString(data, "secondary_cta_href"));

  return {
    headlineLine1: line1,
    headlineLine2: line2,
    supportingText,
    primaryCta:
      primaryLabel && primaryHref
        ? { label: primaryLabel, href: primaryHref }
        : undefined,
    secondaryCta:
      secondaryLabel && secondaryHref
        ? { label: secondaryLabel, href: secondaryHref }
        : undefined,
    imageSrc: resolveSafeUrl(source.image_url),
    imageAlt: source.image_alt?.trim() || undefined,
  };
}

/** Map published CMS `navigation` items into primary nav links if supplied. */
export function parseCmsPrimaryNav(items: PublicContentItem[]): CmsNavLink[] | null {
  if (!items.length) return null;

  const container = items.find((i) => Array.isArray(i.data?.links) || Array.isArray(i.data?.items));
  if (container && container.data) {
    const rawList = (container.data.links ?? container.data.items) as unknown[];
    const parsed = rawList
      .map((entry): CmsNavLink | null => {
        if (!entry || typeof entry !== "object") return null;
        const rec = entry as Record<string, unknown>;
        const label = typeof rec.label === "string" ? rec.label.trim() : "";
        const href = resolveSafeUrl(rec.href);
        if (!label || !href) return null;
        return { label, href };
      })
      .filter((item): item is CmsNavLink => item !== null);
    if (parsed.length > 0) return parsed;
  }

  const mapped = items
    .map((item): CmsNavLink | null => {
      const href = resolveSafeUrl(
        readCmsString(item.data, "href", "path", "url") ??
          (item.slug === "home" ? "/" : `/${item.slug}`)
      );
      if (!href || !item.title.trim()) return null;
      return { label: item.title.trim(), href };
    })
    .filter((item): item is CmsNavLink => item !== null);

  return mapped.length > 0 ? mapped : null;
}

/** Parse plain or markdown CMS `body` into structured LegalSection blocks. */
export function parseCmsBodyToSections(body: string): LegalSection[] {
  const normalized = body.replace(/\r\n/g, "\n").trim();
  if (!normalized) return [];

  const blocks = normalized.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  const sections: LegalSection[] = [];
  let current: LegalSection | null = null;

  const flush = () => {
    if (current) {
      sections.push(current);
      current = null;
    }
  };

  for (const block of blocks) {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;

    if (lines[0].startsWith("#")) {
      flush();
      const headingText = lines[0].replace(/^#{1,4}\s*/, "").trim();
      current = { heading: headingText, paragraphs: [], bullets: [] };
      const rest = lines.slice(1);
      for (const line of rest) {
        if (/^[-*]\s+/.test(line)) {
          current.bullets?.push(line.replace(/^[-*]\s+/, "").trim());
        } else {
          current.paragraphs?.push(line);
        }
      }
      continue;
    }

    if (!current) {
      current = { heading: "", paragraphs: [], bullets: [] };
    }

    const allBullets = lines.every((l) => /^[-*]\s+/.test(l));
    if (allBullets) {
      for (const l of lines) {
        current.bullets?.push(l.replace(/^[-*]\s+/, "").trim());
      }
    } else {
      for (const l of lines) {
        if (/^[-*]\s+/.test(l)) {
          current.bullets?.push(l.replace(/^[-*]\s+/, "").trim());
        } else {
          current.paragraphs?.push(l);
        }
      }
    }
  }

  flush();
  return sections;
}

/** Build a LegalDoc representation from a published CMS `page` record, merging optional base metadata. */
export function buildCmsLegalDoc(
  cms: PublicContentDetail,
  baseDoc?: LegalDoc
): LegalDoc {
  const data = cms.data ?? undefined;
  const structuredSections = Array.isArray(data?.sections)
    ? (data.sections as unknown[])
        .map((s): LegalSection | null => {
          if (!s || typeof s !== "object") return null;
          const rec = s as Record<string, unknown>;
          const heading = typeof rec.heading === "string" ? rec.heading.trim() : "";
          if (!heading) return null;
          const paragraphs = Array.isArray(rec.paragraphs)
            ? rec.paragraphs.filter((p): p is string => typeof p === "string")
            : undefined;
          const bullets = Array.isArray(rec.bullets)
            ? rec.bullets.filter((b): b is string => typeof b === "string")
            : undefined;
          return { heading, paragraphs, bullets };
        })
        .filter((s): s is LegalSection => s !== null)
    : [];

  const parsedSections =
    structuredSections.length > 0
      ? structuredSections
      : parseCmsBodyToSections(cms.body);

  const dateStr = cms.last_reviewed_at ?? cms.published_at;
  const formattedDate = dateStr
    ? new Date(dateStr).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
      })
    : baseDoc?.lastUpdated;

  const sectionsWithHeadings = parsedSections.filter((s) => s.heading || (s.paragraphs?.length ?? 0) > 0 || (s.bullets?.length ?? 0) > 0);
  const firstPlainParagraphs =
    sectionsWithHeadings.length === 1 && !sectionsWithHeadings[0].heading
      ? sectionsWithHeadings[0].paragraphs ?? []
      : [];

  return {
    title: cms.title.trim() || baseDoc?.title || "Information",
    eyebrow: readCmsString(data, "eyebrow") ?? cms.category ?? baseDoc?.eyebrow ?? "Governance",
    lead: cms.summary?.trim() || baseDoc?.lead || cms.title,
    summary:
      firstPlainParagraphs.join(" ") ||
      cms.summary?.trim() ||
      baseDoc?.summary ||
      "",
    points:
      sectionsWithHeadings.length === 1 && !sectionsWithHeadings[0].heading
        ? sectionsWithHeadings[0].bullets ?? []
        : readCmsStringArray(data, "points"),
    pendingItems: [],
    lastUpdated: readCmsString(data, "last_updated", "lastUpdated") ?? formattedDate,
    isFinalized: true,
    heroCaption: baseDoc?.heroCaption,
    overviewHeading: baseDoc?.overviewHeading,
    sections:
      sectionsWithHeadings.some((s) => Boolean(s.heading))
        ? sectionsWithHeadings
        : baseDoc?.sections,
    noteTitle: baseDoc?.noteTitle,
    noteBody: baseDoc?.noteBody,
  };
}

/** Merge CMS `service` detail fields into an existing static ServiceDetail definition. */
export function mergeCmsService(
  base: ServiceDetail,
  cms: PublicContentDetail
): ServiceDetail {
  const data = cms.data ?? undefined;
  const bodyBlocks = cms.body
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const cmsUseCases = readCmsStringArray(data, "use_cases", "useCases");
  const cmsApproach = readCmsStringArray(data, "engagement_approach", "engagementApproach");
  const cmsInputs = readCmsStringArray(data, "enquiry_inputs", "enquiryInputs");

  return {
    ...base,
    title: cms.title.trim() || base.title,
    categoryLabel: cms.category?.trim() || base.categoryLabel,
    shortSummary:
      readCmsString(data, "short_summary", "shortSummary") ??
      cms.summary?.trim() ??
      base.shortSummary,
    heroLead:
      readCmsString(data, "hero_lead", "heroLead") ??
      cms.summary?.trim() ??
      base.heroLead,
    overview: bodyBlocks.length > 0 ? bodyBlocks : base.overview,
    useCases: cmsUseCases.length > 0 ? cmsUseCases : base.useCases,
    engagementApproach: cmsApproach.length > 0 ? cmsApproach : base.engagementApproach,
    enquiryInputs: cmsInputs.length > 0 ? cmsInputs : base.enquiryInputs,
    disclaimer: readCmsString(data, "disclaimer") ?? base.disclaimer,
  };
}

/** Build a complete ServiceDetail for dynamically published CMS `service` slugs. */
export function buildDynamicCmsService(cms: PublicContentDetail): ServiceDetail {
  const data = cms.data ?? undefined;
  const categoryRaw = (cms.category ?? "").toLowerCase();
  const isNonIt =
    categoryRaw.includes("non-it") ||
    categoryRaw.includes("operations") ||
    readCmsString(data, "domain") === "Non-IT operations";

  const bodyBlocks = cms.body
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const summary = cms.summary?.trim() || bodyBlocks[0] || cms.title;
  const useCases = readCmsStringArray(data, "use_cases", "useCases");

  return {
    slug: cms.slug,
    category: isNonIt ? "non-it" : "it",
    categoryLabel: cms.category?.trim() || (isNonIt ? "Non-IT Operations" : "IT Solutions"),
    title: cms.title.trim(),
    shortSummary: readCmsString(data, "short_summary", "shortSummary") ?? summary,
    heroLead: readCmsString(data, "hero_lead", "heroLead") ?? summary,
    overview: bodyBlocks.length > 0 ? bodyBlocks : [summary],
    useCases:
      useCases.length > 0
        ? useCases
        : [
            summary,
          ],
    capabilities: [
      {
        title: "Structured Scope Alignment",
        description: summary,
      },
    ],
    engagementApproach: [
      "Share project goals and scope requirements",
      "Technical review and team matching",
      "Confirm timelines, milestones, and deliverables",
      "Ongoing progress tracking and delivery oversight",
    ],
    enquiryInputs: [
      "Target scope, outcomes, and preferred delivery timeline",
      "Team size expectations and communication schedule",
    ],
    disclaimer:
      "Service availability and commercial terms are confirmed during formal scope review.",
    relatedSlugs: [],
    enquiryDomain: isNonIt ? "Non-IT operations" : "IT",
  };
}
