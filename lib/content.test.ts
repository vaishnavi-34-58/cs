import { describe, expect, it } from "vitest";
import { LEGAL_DOCS, OPPS, PATHWAYS, STAGES } from "./content";
import {
  IT_SERVICES,
  NON_IT_SERVICES,
  PARTNERSHIP_SERVICES,
  SERVICES,
  getServiceBySlug,
} from "./services-data";

describe("Coral Swift service portfolio & content integrity", () => {
  it("defines all 6 IT and 7 Non-IT services with unique slugs and rich sections", () => {
    expect(IT_SERVICES).toHaveLength(6);
    expect(NON_IT_SERVICES).toHaveLength(7);
    expect(SERVICES).toHaveLength(13);
    expect(PARTNERSHIP_SERVICES).toHaveLength(4);

    const slugs = new Set(SERVICES.map((s) => s.slug));
    expect(slugs.size).toBe(13);

    for (const service of SERVICES) {
      expect(service.title.length).toBeGreaterThan(3);
      expect(service.shortSummary.length).toBeGreaterThan(20);
      expect(service.overview.length).toBeGreaterThanOrEqual(2);
      expect(service.useCases.length).toBeGreaterThanOrEqual(4);
      expect(service.capabilities.length).toBeGreaterThanOrEqual(4);
      expect(service.engagementApproach.length).toBeGreaterThanOrEqual(4);
      expect(service.enquiryInputs.length).toBeGreaterThanOrEqual(4);
      expect(service.disclaimer.length).toBeGreaterThan(20);
      expect(getServiceBySlug(service.slug)).toEqual(service);
    }
  });

  it("includes all 6 delivery stages, 2 collaboration models, and 5 legal documents", () => {
    expect(STAGES).toHaveLength(6);
    expect(PATHWAYS).toHaveLength(2);
    expect(OPPS).toHaveLength(5);
    expect(Object.keys(LEGAL_DOCS)).toEqual([
      "privacy",
      "terms",
      "cookies",
      "data-protection",
      "collaboration-guidelines",
    ]);

    expect(LEGAL_DOCS.cookies.isFinalized).toBe(true);
    expect(LEGAL_DOCS.cookies.pendingItems).toEqual([]);
    expect(LEGAL_DOCS.cookies.sections).toHaveLength(10);

    for (const slug of [
      "privacy",
      "terms",
      "data-protection",
      "collaboration-guidelines",
    ] as const) {
      expect(LEGAL_DOCS[slug].isFinalized).toBe(true);
      expect(LEGAL_DOCS[slug].pendingItems).toEqual([]);
      expect(LEGAL_DOCS[slug].lastUpdated).toBe("December 17, 2026");
      expect(LEGAL_DOCS[slug].richSections?.length).toBeGreaterThan(0);
    }

    expect(LEGAL_DOCS.terms.title).toBe("Terms & Conditions");
    expect(LEGAL_DOCS.terms.richSections).toHaveLength(11);
    expect(LEGAL_DOCS.privacy.richSections).toHaveLength(13);
    expect(LEGAL_DOCS["collaboration-guidelines"].richSections).toHaveLength(13);
    expect(LEGAL_DOCS["data-protection"].richSections).toHaveLength(10);

    const cookieSerialized = JSON.stringify(LEGAL_DOCS.cookies);
    expect(cookieSerialized).not.toContain("Cloudflare Turnstile");
    expect(cookieSerialized).toContain("localStorage");
    expect(cookieSerialized).toContain("sessionStorage");
    expect(cookieSerialized).toContain("/privacy");
    expect(cookieSerialized).toContain("/contact");
    expect(cookieSerialized).not.toContain("Google Analytics");
    expect(cookieSerialized).not.toContain("Google Tag Manager");
    expect(cookieSerialized).not.toContain("Meta Pixel");
  });

  it("never publishes unverified PRD §10 partner names or false certification claims", () => {
    const serializedWithoutApprovedVpdRef = JSON.stringify({
      SERVICES,
      OPPS,
      PATHWAYS,
      terms: LEGAL_DOCS.terms,
      cookies: LEGAL_DOCS.cookies,
      guidelines: LEGAL_DOCS["collaboration-guidelines"],
    });
    const serialized = JSON.stringify({
      SERVICES,
      OPPS,
      PATHWAYS,
      LEGAL_DOCS,
    });

    const forbiddenPartnerNames = [
      "OPMW",
      "One Place Multi Work",
      "Sivion",
      "Aapthi",
      "Micro D",
      "Medha",
      "Alboriss",
      "99.999%",
    ];

    for (const term of forbiddenPartnerNames) {
      expect(serialized).not.toContain(term);
    }
    expect(serializedWithoutApprovedVpdRef).not.toContain("VPD Technologies");

    expect(serialized).not.toMatch(/\bHIPAA certified\b/i);
    expect(serialized).not.toMatch(/\bSOC 2 certified\b/i);
    expect(serialized).not.toMatch(/\bISO 27001 certified\b/i);
    expect(serialized).not.toMatch(/\bPCI DSS certified\b/i);
  });
});

