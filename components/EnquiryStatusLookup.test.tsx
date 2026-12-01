import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import EnquiryStatusLookup from "./EnquiryStatusLookup";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("EnquiryStatusLookup", () => {
  it("requires only reference number, validates format, and renders 404, 429, 500, and 200 status cleanly without lookup token", async () => {
    const user = userEvent.setup();
    render(<EnquiryStatusLookup />);

    expect(screen.queryByLabelText(/Lookup Token/i)).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Check status" }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Enter your enquiry reference number."
    );

    await user.type(screen.getByLabelText(/Reference Number/i), "CS 999!!");
    await user.click(screen.getByRole("button", { name: "Check status" }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Enter a valid enquiry reference number"
    );

    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: false,
          message: "Enquiry not found",
          error: { code: "NOT_FOUND", details: [] },
        }),
        { status: 404, headers: { "content-type": "application/json" } }
      )
    );

    await user.clear(screen.getByLabelText(/Reference Number/i));
    await user.type(screen.getByLabelText(/Reference Number/i), "CS-999");
    await user.click(screen.getByRole("button", { name: "Check status" }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("Enquiry not found");
    });

    const [, reqInit] = fetchSpy.mock.calls[0];
    expect((reqInit?.headers as Record<string, string>)["X-Lookup-Token"]).toBeUndefined();

    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: false,
          message: "Rate limit exceeded",
          error: { code: "RATE_LIMITED", details: [] },
        }),
        { status: 429, headers: { "content-type": "application/json" } }
      )
    );

    await user.click(screen.getByRole("button", { name: "Check status" }));
    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("Wait a moment");
    });

    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: false,
          message: "Server error",
        }),
        { status: 500, headers: { "content-type": "application/json" } }
      )
    );

    await user.click(screen.getByRole("button", { name: "Check status" }));
    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("Server error");
    });

    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          message: "Operation completed successfully",
          data: {
            reference_number: "CS-101",
            enquiry_type: "project",
            status: "under_review",
            submitted_at: "2026-11-10T10:00:00Z",
          },
          meta: null,
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      )
    );

    await user.clear(screen.getByLabelText(/Reference Number/i));
    await user.type(screen.getByLabelText(/Reference Number/i), "CS-101");
    await user.click(screen.getByRole("button", { name: "Check status" }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("CS-101");
      expect(screen.getByRole("status")).toHaveTextContent("under_review");
      expect(screen.getByRole("status")).toHaveTextContent("Project Enquiry");
      expect(screen.getByRole("status")).toHaveTextContent("Review");
    });
  });

  it("handles lookup request timeouts cleanly without losing entered reference number", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockImplementation((_url, init) => {
      return new Promise((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => {
          const err = new Error("Aborted");
          err.name = "AbortError";
          reject(err);
        });
      });
    });

    render(<EnquiryStatusLookup requestTimeoutMs={30} />);
    await user.type(screen.getByLabelText(/Reference Number/i), "CS-505");
    await user.click(screen.getByRole("button", { name: "Check status" }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("timed out");
    });
    expect(screen.getByLabelText(/Reference Number/i)).toHaveValue("CS-505");
  });
});
