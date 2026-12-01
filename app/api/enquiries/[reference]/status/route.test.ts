import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "./route";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("GET /api/enquiries/[reference]/status", () => {
  it("accepts a valid reference without X-Lookup-Token and strictly whitelists public StatusOut fields on 200", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          message: "OK",
          data: {
            reference_number: "CS-1",
            enquiry_type: "contact",
            status: "received",
            submitted_at: "2026-11-11T04:00:00Z",
            internal_notes: "MUST_NOT_LEAK",
            submitter_email: "hidden@corp.example",
          },
          meta: null,
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      )
    );

    const okReq = new NextRequest("http://localhost:3000/api/enquiries/CS-1/status");
    const okRes = await GET(okReq, { params: { reference: "CS-1" } });
    expect(okRes.status).toBe(200);
    const json = await okRes.json();
    expect(json.data).toEqual({
      reference_number: "CS-1",
      enquiry_type: "contact",
      status: "received",
      submitted_at: "2026-11-11T04:00:00Z",
    });

    const [, init] = fetchSpy.mock.calls[0];
    expect((init?.headers as Record<string, string>)["X-Lookup-Token"]).toBeUndefined();
  });

  it("returns 400 on invalid reference number format without calling upstream", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    for (const badRef of ["", "a", "bad ref", "bad/ref", "@@@"]) {
      const req = new NextRequest("http://localhost:3000/api/enquiries/invalid/status");
      const res = await GET(req, { params: { reference: badRef } });
      expect(res.status).toBe(400);
      const json = await res.json();
      expect(json.error?.code).toBe("VALIDATION_ERROR");
    }

    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("returns 404 when reference number is not found", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: false,
          message: "Enquiry not found",
          error: { code: "NOT_FOUND", details: [] },
        }),
        { status: 404, headers: { "content-type": "application/json" } }
      )
    );

    const req = new NextRequest("http://localhost:3000/api/enquiries/CS-MISSING/status");
    const res = await GET(req, { params: { reference: "CS-MISSING" } });
    expect(res.status).toBe(404);
    const json = await res.json();
    expect(json.message).toBe("Enquiry not found");
  });

  it("returns 502 on upstream 5xx, unexpected upstream schema, or network error", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({ success: false, message: "Internal DB error" }),
        { status: 500, headers: { "content-type": "application/json" } }
      )
    );
    const req = new NextRequest("http://localhost:3000/api/enquiries/CS-2/status");
    const err500Res = await GET(req, { params: { reference: "CS-2" } });
    expect(err500Res.status).toBe(502);

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({ success: true, message: "OK", data: null }),
        { status: 200, headers: { "content-type": "application/json" } }
      )
    );
    const badSchemaRes = await GET(req, { params: { reference: "CS-2" } });
    expect(badSchemaRes.status).toBe(502);

    vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(new Error("ECONNREFUSED"));
    const downRes = await GET(req, { params: { reference: "CS-2" } });
    expect(downRes.status).toBe(502);
  });
});

