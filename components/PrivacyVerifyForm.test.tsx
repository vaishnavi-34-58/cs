import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PrivacyVerifyForm from "./PrivacyVerifyForm";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("PrivacyVerifyForm", () => {
  it("validates token length and handles 404/200 verification states", async () => {
    const user = userEvent.setup();
    render(
      <PrivacyVerifyForm endpointOverride="https://api.example.test/api/v1/privacy/requests/verify" />
    );

    await user.click(screen.getByRole("button", { name: "Verify privacy request" }));
    expect(screen.getByText(/Enter the single-use verification token/i)).toBeInTheDocument();

    await user.type(screen.getByLabelText(/Verification token/i), "short");
    await user.click(screen.getByRole("button", { name: "Verify privacy request" }));
    expect(screen.getByText(/at least 10 characters/i)).toBeInTheDocument();

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: false,
          message: "Verification token already redeemed",
          error: { code: "CONFLICT", details: [] },
        }),
        { status: 409, headers: { "content-type": "application/json" } }
      )
    );

    await user.clear(screen.getByLabelText(/Verification token/i));
    await user.type(screen.getByLabelText(/Verification token/i), "priv-tok-already-used-123");
    await user.click(screen.getByRole("button", { name: "Verify privacy request" }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Verification token already redeemed (CONFLICT)"
      );
    });

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          message: "Email ownership verified.",
          data: { status: "verified", kind: "access" },
          meta: null,
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      )
    );

    await user.click(screen.getByRole("button", { name: "Verify privacy request" }));
    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("Privacy request confirmed");
      expect(screen.getByRole("status")).toHaveTextContent("verified");
    });
  });
});

