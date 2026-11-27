import { NextRequest, NextResponse } from "next/server";
import { API_BASE_URL, type EnquiryStatusOut } from "@/lib/api";

const UPSTREAM_TIMEOUT_MS = 15_000;

export async function GET(
  request: NextRequest,
  { params }: { params: { reference: string } }
) {
  const reference = params.reference?.trim();
  const lookupToken = request.headers.get("x-lookup-token")?.trim();

  if (!reference || reference.length > 120) {
    return NextResponse.json(
      {
        success: false,
        message: "Enter a valid reference number (1–120 characters).",
        error: { code: "VALIDATION_ERROR", details: [] },
      },
      { status: 400 }
    );
  }

  if (!lookupToken || lookupToken.length > 256) {
    return NextResponse.json(
      {
        success: false,
        message: "Lookup token is required.",
        error: { code: "MISSING_LOOKUP_TOKEN", details: [] },
      },
      { status: 400 }
    );
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const upstreamUrl = `${API_BASE_URL}/api/v1/enquiries/${encodeURIComponent(
      reference
    )}/status`;
    const res = await fetch(upstreamUrl, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "X-Lookup-Token": lookupToken,
      },
      cache: "no-store",
      signal: controller.signal,
    });

    const data = await res.json().catch(() => null);
    if (!data || typeof data !== "object") {
      return NextResponse.json(
        {
          success: false,
          message: `Unexpected backend response (${res.status}).`,
          error: { code: "UPSTREAM_ERROR", details: [] },
        },
        { status: 502 }
      );
    }

    if (res.ok) {
      const envelope = data as {
        success?: unknown;
        message?: unknown;
        data?: Partial<EnquiryStatusOut> | null;
      };
      const raw = envelope.data;
      if (
        envelope.success !== true ||
        !raw ||
        typeof raw.reference_number !== "string" ||
        typeof raw.enquiry_type !== "string" ||
        typeof raw.status !== "string" ||
        typeof raw.submitted_at !== "string"
      ) {
        return NextResponse.json(
          {
            success: false,
            message: "Unexpected status payload format from backend API.",
            error: { code: "UPSTREAM_SCHEMA_ERROR", details: [] },
          },
          { status: 502 }
        );
      }

      // Strictly expose only public StatusOut fields
      const safeData: EnquiryStatusOut = {
        reference_number: raw.reference_number,
        enquiry_type: raw.enquiry_type,
        status: raw.status,
        submitted_at: raw.submitted_at,
      };

      return NextResponse.json(
        {
          success: true,
          message:
            typeof envelope.message === "string"
              ? envelope.message
              : "Operation completed successfully",
          data: safeData,
          meta: null,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(data, { status: res.status });
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      return NextResponse.json(
        {
          success: false,
          message: "Timed out waiting for the Coral Swift backend API.",
          error: { code: "UPSTREAM_TIMEOUT", details: [] },
        },
        { status: 504 }
      );
    }
    return NextResponse.json(
      {
        success: false,
        message: "Unable to reach the Coral Swift backend API.",
        error: { code: "UPSTREAM_UNREACHABLE", details: [] },
      },
      { status: 502 }
    );
  } finally {
    clearTimeout(timer);
  }
}
