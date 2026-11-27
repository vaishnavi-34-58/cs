import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "./route";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("GET /api/enquiries/[reference]/status", () => {
  it("requires X-Lookup-Token and strictly whitelists public StatusOut fields on 200", async () => {
    const missingReq = new NextRequest("http://localhost:3000/api/enquiries/CS-1/status");
    const missingRes = await GET(missingReq, { params: { reference: "CS-1" } });
    expect(missingRes.status).toBe(400);

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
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

    const okReq = new NextRequest("http://localhost:3000/api/enquiries/CS-1/status", {
      headers: { "x-lookup-token": "tok-123" },
    });
    const okRes = await GET(okReq, { params: { reference: "CS-1" } });
    expect(okRes.status).toBe(200);
    const json = await okRes.json();
    expect(json.data).toEqual({
      reference_number: "CS-1",
      enquiry_type: "contact",
      status: "received",
      submitted_at: "2026-11-11T04:00:00Z",
    });
  });

  it("returns 502 on unexpected upstream schema or network error", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({ success: true, message: "OK", data: null }),
        { status: 200, headers: { "content-type": "application/json" } }
      )
    );
    const badSchemaReq = new NextRequest(
      "http://localhost:3000/api/enquiries/CS-2/status",
      { headers: { "x-lookup-token": "tok-123" } }
    );
    const badSchemaRes = await GET(badSchemaReq, { params: { reference: "CS-2" } });
    expect(badSchemaRes.status).toBe(502);

    vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(new Error("ECONNREFUSED"));
    const downRes = await GET(badSchemaReq, { params: { reference: "CS-2" } });
    expect(downRes.status).toBe(502);
  });
});

