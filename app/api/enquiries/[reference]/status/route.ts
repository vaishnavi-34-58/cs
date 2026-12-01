import { NextRequest, NextResponse } from "next/server";
import { API_BASE_URL, type EnquiryStatusOut } from "@/lib/api";

const UPSTREAM_TIMEOUT_MS = 15_000;
const REFERENCE_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_-]{1,119}$/;

export async function GET(
  _request: NextRequest,
  { params }: { params: { reference: string } }
) {
  const reference = params.reference?.trim();

  if (!reference || !REFERENCE_PATTERN.test(reference)) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Enter a valid enquiry reference number (2–120 characters: letters, numbers, hyphens, or underscores).",
        error: { code: "VALIDATION_ERROR", details: [] },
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

    if (res.status >= 500) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Enquiry status service is temporarily unavailable. Please try again shortly.",
          error: { code: "UPSTREAM_ERROR", details: [] },
        },
        { status: 502 }
      );
    }

    const upstreamErr = data as {
      message?: unknown;
      error?: { code?: unknown };
    };
    return NextResponse.json(
      {
        success: false,
        message:
          typeof upstreamErr.message === "string" && upstreamErr.message.trim()
            ? upstreamErr.message
            : res.status === 404
              ? "Enquiry not found."
              : "Unable to retrieve enquiry status.",
        error: {
          code:
            typeof upstreamErr.error?.code === "string"
              ? upstreamErr.error.code
              : res.status === 404
                ? "NOT_FOUND"
                : "LOOKUP_ERROR",
          details: [],
        },
      },
      { status: res.status }
    );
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
