import { afterEach, describe, expect, it, vi } from "vitest";
import {
  buildCmsLegalDoc,
  buildDynamicCmsService,
  getPublishedCmsItem,
  getPublishedCmsList,
  mergeCmsService,
  parseCmsBodyToSections,
  parseCmsHero,
  parseCmsPrimaryNav,
  resolveSafeUrl,
} from "./cms";
import type { PublicContentDetail, PublicContentItem } from "./api";
import { getServiceBySlug } from "./services-data";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("CMS integration helpers", () => {
  it("validates safe URLs and strips dangerous schemes", () => {
    expect(resolveSafeUrl("/project-opportunities")).toBe("/project-opportunities");
    expect(resolveSafeUrl("https://cdn.example.com/hero.jpg")).toBe(
      "https://cdn.example.com/hero.jpg"
    );
    expect(resolveSafeUrl("javascript:alert(1)")).toBeUndefined();
    expect(resolveSafeUrl("//evil.example.com")).toBeUndefined();
    expect(resolveSafeUrl("http://insecure.example.com/img.jpg")).toBeUndefined();
  });

  it("parses published hero content and rejects empty lists cleanly", () => {
    expect(parseCmsHero([])).toBeNull();

    const heroItem: PublicContentItem = {
      slug: "home",
      content_type: "hero",
      title: "Global Delivery",
      summary: "Structured cross-border execution.",
      category: null,
      tags: [],
      published_at: "2026-12-01T10:00:00Z",
      last_reviewed_at: null,
      image_url: "https://cdn.example.com/hero.jpg",
      image_alt: "Global team collaboration",
      data: {
        headline_line_2: "Built for Enterprise Scale",
        primary_cta_label: "Start Scoping",
        primary_cta_href: "/project-opportunities",
        secondary_cta_label: "Apply Now",
        secondary_cta_href: "javascript:alert(1)",
      },
    };

    const parsed = parseCmsHero([heroItem]);
    expect(parsed).toEqual({
      headlineLine1: "Global Delivery",
      headlineLine2: "Built for Enterprise Scale",
      supportingText: "Structured cross-border execution.",
      primaryCta: { label: "Start Scoping", href: "/project-opportunities" },
      secondaryCta: undefined,
      imageSrc: "https://cdn.example.com/hero.jpg",
      imageAlt: "Global team collaboration",
    });
  });

  it("parses CMS navigation arrays and individual items", () => {
    expect(parseCmsPrimaryNav([])).toBeNull();

    const parsed = parseCmsPrimaryNav([
      {
        slug: "primary-nav",
        content_type: "navigation",
        title: "Primary Navigation",
        summary: null,
        category: null,
        tags: [],
        published_at: null,
        last_reviewed_at: null,
        data: {
          links: [
            { label: "Home", href: "/" },
            { label: "Solutions", href: "/services" },
            { label: "Bad Link", href: "javascript:void(0)" },
            { label: "About", href: "/about" },
          ],
        },
      },
    ]);

    expect(parsed).toEqual([
      { label: "Home", href: "/" },
      { label: "Solutions", href: "/services" },
      { label: "About", href: "/about" },
    ]);
  });

  it("parses markdown/plain legal body sections and formats CMS legal docs", () => {
    const sections = parseCmsBodyToSections(
      "## Overview\nFirst policy paragraph.\n- Item one\n- Item two\n\n## Retention\nDeleted on request."
    );
    expect(sections).toEqual([
      {
        heading: "Overview",
        paragraphs: ["First policy paragraph."],
        bullets: ["Item one", "Item two"],
      },
      {
        heading: "Retention",
        paragraphs: ["Deleted on request."],
        bullets: [],
      },
    ]);

    const doc = buildCmsLegalDoc({
      slug: "privacy",
      content_type: "page",
      title: "Privacy Policy (Updated)",
      summary: "Updated legal summary.",
      category: "Governance",
      tags: [],
      published_at: "2026-12-01T00:00:00Z",
      last_reviewed_at: "2026-12-01T12:00:00Z",
      body: "## Scope\nApplies to all public forms.",
      attachment: null,
      related: [],
    });

    expect(doc.title).toBe("Privacy Policy (Updated)");
    expect(doc.isFinalized).toBe(true);
    expect(doc.sections?.[0].heading).toBe("Scope");
  });

  it("merges CMS service edits and builds new dynamic service details", () => {
    const baseErp = getServiceBySlug("erp-solutions");
    expect(baseErp).toBeDefined();
    if (!baseErp) return;

    const cmsEdit: PublicContentDetail = {
      slug: "erp-solutions",
      content_type: "service",
      title: "Enterprise ERP Modernization",
      summary: "Updated CMS summary for ERP solutions.",
      category: "IT Solutions",
      tags: [],
      published_at: "2026-12-01T00:00:00Z",
      last_reviewed_at: null,
      body: "Updated ERP body copy.\n\nSecond paragraph from CMS.",
      attachment: null,
      related: [],
    };
    const merged = mergeCmsService(baseErp, cmsEdit);
    expect(merged.title).toBe("Enterprise ERP Modernization");
    expect(merged.shortSummary).toBe("Updated CMS summary for ERP solutions.");
    expect(merged.overview).toEqual([
      "Updated ERP body copy.",
      "Second paragraph from CMS.",
    ]);

    const dynamicSvc = buildDynamicCmsService({
      slug: "ai-operations",
      content_type: "service",
      title: "AI Operations Support",
      summary: "Managed AI workflow validation and QA.",
      category: "Non-IT Operations",
      tags: [],
      published_at: "2026-12-01T00:00:00Z",
      last_reviewed_at: null,
      body: "Detailed AI operations workflow overview.",
      attachment: null,
      related: [],
    });
    expect(dynamicSvc.slug).toBe("ai-operations");
    expect(dynamicSvc.category).toBe("non-it");
    expect(dynamicSvc.enquiryDomain).toBe("Non-IT operations");
  });

  it("handles published, 404 unpublished, and restored CMS states cleanly", async () => {
    const fetchMock = vi
      .fn()
      // 1. Published list
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        headers: new Headers({ "content-type": "application/json" }),
        json: async () => ({
          success: true,
          message: "ok",
          data: [
            {
              slug: "custom-cloud",
              content_type: "service",
              title: "Custom Cloud",
              summary: "Cloud overview",
              category: "IT Solutions",
              tags: [],
              published_at: "2026-12-01T00:00:00Z",
              last_reviewed_at: null,
            },
          ],
        }),
      })
      // 2. Unpublished -> 404
      .mockResolvedValueOnce({
        ok: false,
        status: 404,
        headers: new Headers({ "content-type": "application/json" }),
        json: async () => ({ success: false, message: "Not found" }),
      })
      // 3. Restored -> 200
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        headers: new Headers({ "content-type": "application/json" }),
        json: async () => ({
          success: true,
          message: "ok",
          data: {
            slug: "custom-cloud",
            content_type: "service",
            title: "Custom Cloud Restored",
            summary: "Restored summary",
            category: "IT Solutions",
            tags: [],
            published_at: "2026-12-01T00:00:00Z",
            last_reviewed_at: null,
            body: "Restored body",
            attachment: null,
            related: [],
          },
        }),
      });

    vi.stubGlobal("fetch", fetchMock);

    const list = await getPublishedCmsList("service");
    expect(list).toHaveLength(1);
    expect(list[0].slug).toBe("custom-cloud");

    const unpublished = await getPublishedCmsItem("custom-cloud", "service");
    expect(unpublished).toBeNull();

    const restored = await getPublishedCmsItem("custom-cloud", "service");
    expect(restored?.title).toBe("Custom Cloud Restored");
  });
});
