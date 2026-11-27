import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import EnquiryStatusLookup from "./EnquiryStatusLookup";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("EnquiryStatusLookup", () => {
  it("validates required inputs, toggles token visibility, and renders 404, 429, or 200 status cleanly", async () => {
    const user = userEvent.setup();
    render(<EnquiryStatusLookup />);

    await user.click(screen.getByRole("button", { name: "Check status" }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Enter both your reference number and lookup token."
    );

    const tokenInput = screen.getByLabelText(/Lookup Token/i);
    expect(tokenInput).toHaveAttribute("type", "password");
    await user.click(screen.getByRole("button", { name: "Show token value" }));
    expect(tokenInput).toHaveAttribute("type", "text");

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

    await user.type(screen.getByLabelText(/Reference Number/i), "CS-999");
    await user.type(tokenInput, "wrong-tok");
    await user.click(screen.getByRole("button", { name: "Check status" }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("Enquiry not found");
    });

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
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

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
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

  it("handles lookup request timeouts cleanly without losing entered credentials", async () => {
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
    await user.type(screen.getByLabelText(/Lookup Token/i), "tok-505");
    await user.click(screen.getByRole("button", { name: "Check status" }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("timed out");
    });
    expect(screen.getByLabelText(/Reference Number/i)).toHaveValue("CS-505");
  });
});
