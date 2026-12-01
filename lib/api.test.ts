import { afterEach, describe, expect, it, vi } from "vitest";
import {
  fetchBackendGet,
  getPartnerCriteria,
  getPublishedContentBySlug,
  lookupEnquiryStatus,
  subscribeNewsletter,
  unsubscribeNewsletter,
} from "./api";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("lib/api", () => {
  it("parses ApiSuccess envelopes cleanly", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          success: true,
          message: "Operation completed successfully",
          data: {
            status: "proposed",
            disclaimer: "Proposed only",
            criteria: [],
            pathways: ["direct_project_engagement"],
            submission_checklist: ["Company registration proof"],
          },
          meta: null,
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      )
    );

    const res = await getPartnerCriteria();
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.status).toBe("proposed");
      expect(res.data.submission_checklist).toEqual(["Company registration proof"]);
    }
  });

  it("returns explicit structured failure without swallowing HTTP 500 or network errors", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response("Internal Server Error", {
        status: 500,
        headers: { "content-type": "text/plain" },
      })
    );

    const err500 = await fetchBackendGet("/api/v1/content");
    expect(err500).toEqual({
      ok: false,
      status: 500,
      message: "Backend request failed with status 500.",
    });

    vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(new Error("ECONNREFUSED"));
    const errNet = await fetchBackendGet("/api/v1/site/contact");
    expect(errNet.ok).toBe(false);
    if (!errNet.ok) {
      expect(errNet.code).toBe("NETWORK_ERROR");
    }
  });

  it("parses published article details including attachment metadata and handles 404 cleanly", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          message: "OK",
          data: {
            slug: "cross-border-governance",
            content_type: "article",
            title: "Cross-Border Delivery Governance",
            summary: "Overview of qualification gates.",
            category: "Governance",
            tags: ["governance"],
            published_at: "2026-11-01T10:00:00Z",
            last_reviewed_at: null,
            body: "First paragraph.\n\nSecond paragraph.",
            attachment: {
              filename: "brief.pdf",
              content_type: "application/pdf",
              size: 102400,
              version_label: "v1.0",
            },
            related: [],
          },
          meta: null,
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      )
    );

    const okRes = await getPublishedContentBySlug("cross-border-governance");
    expect(okRes.ok).toBe(true);
    if (okRes.ok) {
      expect(okRes.data.attachment?.filename).toBe("brief.pdf");
      expect(okRes.data.body).toContain("First paragraph.");
    }

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: false,
          message: "Not found",
          error: { code: "NOT_FOUND", details: [] },
        }),
        { status: 404, headers: { "content-type": "application/json" } }
      )
    );
    const notFoundRes = await getPublishedContentBySlug("missing-article");
    expect(notFoundRes.ok).toBe(false);
    if (!notFoundRes.ok) {
      expect(notFoundRes.status).toBe(404);
    }
  });

  it("handles newsletter subscribe and unsubscribe with X-Bot-Token header cleanly", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          message: "Opt-in recorded",
          data: { email: "partner@example.com", subscribed: true },
          meta: null,
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      )
    );

    const subRes = await subscribeNewsletter(
      { email: "partner@example.com", consent: true },
      { botToken: "turnstile-tok-1", baseUrl: "https://api.example.test" }
    );

    expect(subRes.ok).toBe(true);
    if (subRes.ok) {
      expect(subRes.data.subscribed).toBe(true);
    }

    const [subUrl, subInit] = fetchSpy.mock.calls[0];
    expect(subUrl).toBe("https://api.example.test/api/v1/newsletter/subscribe");
    expect((subInit?.headers as Record<string, string>)["X-Bot-Token"]).toBe("turnstile-tok-1");
    expect(JSON.parse(String(subInit?.body))).toEqual({
      email: "partner@example.com",
      consent: true,
    });

    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          message: "Unsubscribed",
          data: null,
          meta: null,
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      )
    );

    const unsubRes = await unsubscribeNewsletter(
      { email: "partner@example.com", token: "tok-12345678" },
      { botToken: "turnstile-tok-2", baseUrl: "https://api.example.test" }
    );
    expect(unsubRes.ok).toBe(true);
  });

  it("handles status lookup with reference number only without lookup token or bot token", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          message: "Found",
          data: {
            reference_number: "CS-CON-2026-0001",
            enquiry_type: "general",
            status: "under_review",
            submitted_at: "2026-11-01T00:00:00Z",
          },
          meta: null,
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      )
    );

    const res = await lookupEnquiryStatus("CS-CON-2026-0001", {
      baseUrl: "https://api.example.test",
    });

    expect(res.ok).toBe(true);
    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe("https://api.example.test/api/v1/enquiries/CS-CON-2026-0001/status");
    expect((init?.headers as Record<string, string>)["X-Lookup-Token"]).toBeUndefined();
    expect((init?.headers as Record<string, string>)["X-Bot-Token"]).toBeUndefined();
  });
});

