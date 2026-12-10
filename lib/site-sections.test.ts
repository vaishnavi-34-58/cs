import { afterEach, describe, expect, it, vi } from "vitest";
import {
  getAvailableProjects,
  getCaseStudies,
  getCertifications,
  getCompanyInfo,
  getCompanyStatistics,
  getLeadershipMembers,
  getSecurityItems,
  hasNonEmptyStatisticValue,
  normalizePaginationMeta,
  resolveApprovedCorporateEmail,
  resolveBackendMediaUrl,
  resolveCaseStudyClientDisplay,
  resolveSafeLinkUrl,
} from "./site-sections";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("lib/site-sections helpers & endpoints", () => {
  it("resolves /media, /api/v1/media, local /images, and https URLs safely while blocking unsafe paths", () => {
    const assetId = "11111111-2222-3333-4444-555555555555";
    expect(
      resolveBackendMediaUrl(`/media/${assetId}/file`, "https://api.coralswift.test")
    ).toBe(`https://api.coralswift.test/api/v1/media/${assetId}/file`);

    expect(
      resolveBackendMediaUrl(`/api/v1/media/${assetId}/file`, "https://api.coralswift.test/")
    ).toBe(`https://api.coralswift.test/api/v1/media/${assetId}/file`);

    expect(resolveBackendMediaUrl("/images/about-team.jpg")).toBe(
      "/images/about-team.jpg"
    );
    expect(resolveBackendMediaUrl("https://cdn.example.com/badge.png")).toBe(
      "https://cdn.example.com/badge.png"
    );

    expect(resolveBackendMediaUrl("javascript:alert(1)")).toBeUndefined();
    expect(resolveBackendMediaUrl("/api/v1/admin/media/1/file")).toBeUndefined();
    expect(resolveSafeLinkUrl("//evil.example")).toBeUndefined();
    expect(resolveSafeLinkUrl("/collaborate/apply")).toBe("/collaborate/apply");
  });

  it("enforces case study anonymization, zero-stat filtering, and personal email protection", () => {
    expect(
      resolveCaseStudyClientDisplay({
        is_client_anonymized: true,
        client_name: "Secret Corp",
      })
    ).toBeNull();
    expect(
      resolveCaseStudyClientDisplay({
        is_client_anonymized: false,
        client_name: "Public Client Inc.",
      })
    ).toBe("Public Client Inc.");

    expect(hasNonEmptyStatisticValue({ label: "Projects", value: "0" })).toBe(false);
    expect(hasNonEmptyStatisticValue({ label: "Projects", value: "" })).toBe(false);
    expect(hasNonEmptyStatisticValue({ label: "Countries", value: "12" })).toBe(true);

    expect(resolveApprovedCorporateEmail("leader@gmail.com")).toBeNull();
    expect(resolveApprovedCorporateEmail("exec@coralswift.com")).toBe("exec@coralswift.com");
  });

  it("handles company-info 404, pagination meta, and filter query construction", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            success: false,
            message: "Company information not found",
            error: { code: "NOT_FOUND", details: [] },
          }),
          { status: 404, headers: { "content-type": "application/json" } }
        )
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            success: true,
            message: "OK",
            data: [],
            meta: { page: 2, page_size: 12, total: 25, pages: 3 },
          }),
          { status: 200, headers: { "content-type": "application/json" } }
        )
      );

    const companyRes = await getCompanyInfo({ baseUrl: "https://api.example.test" });
    expect(companyRes.ok).toBe(false);
    if (!companyRes.ok) {
      expect(companyRes.status).toBe(404);
    }

    const projectsRes = await getAvailableProjects(
      { category: "ERP", featured_only: true, q: "SAP", page: 2, page_size: 12 },
      { baseUrl: "https://api.example.test", revalidate: false }
    );
    expect(projectsRes.ok).toBe(true);
    if (projectsRes.ok) {
      expect(normalizePaginationMeta(projectsRes.meta, 0, 2, 12)).toEqual({
        page: 2,
        page_size: 12,
        total: 25,
        pages: 3,
      });
    }

    expect(fetchSpy.mock.calls[1]?.[0]).toBe(
      "https://api.example.test/api/v1/site/available-projects?category=ERP&featured_only=true&q=SAP&page=2&page_size=12"
    );

    fetchSpy.mockResolvedValue(
      new Response(
        JSON.stringify({ success: true, message: "OK", data: [], meta: null }),
        { status: 200, headers: { "content-type": "application/json" } }
      )
    );
    await getCertifications({ q: "ISO" }, { baseUrl: "https://api.example.test" });
    await getCompanyStatistics({ category: "Delivery" }, { baseUrl: "https://api.example.test" });
    await getCaseStudies({ featured_only: true }, { baseUrl: "https://api.example.test" });
    await getLeadershipMembers({ q: "Director" }, { baseUrl: "https://api.example.test" });
    await getSecurityItems({ category: "Access" }, { baseUrl: "https://api.example.test" });
    expect(fetchSpy).toHaveBeenCalledTimes(7);
  });
});
