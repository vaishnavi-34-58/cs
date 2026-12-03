import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CookieConsentBanner from "./CookieConsentBanner";
import { CONSENT_STORAGE_KEY, getStoredCookieConsent } from "@/lib/consent";

describe("CookieConsentBanner", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    window.localStorage.clear();
  });

  it("shows banner when no decision exists, expands Cookie Settings, and persists Accept All choice", async () => {
    const user = userEvent.setup();
    render(<CookieConsentBanner />);

    const region = screen.getByRole("region", { name: "Cookie Preferences" });
    expect(region).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Cookie Policy" })).toHaveAttribute(
      "href",
      "/cookies"
    );

    const settingsBtn = screen.getByRole("button", { name: "Cookie Settings" });
    const acceptBtn = screen.getByRole("button", { name: "Accept All" });
    const rejectBtn = screen.getByRole("button", { name: "Reject All" });
    expect(settingsBtn).toBeInTheDocument();
    expect(acceptBtn).toBeInTheDocument();
    expect(rejectBtn).toBeInTheDocument();

    await user.click(settingsBtn);
    expect(screen.getByText(/Cookie Preference Summary/i)).toBeInTheDocument();

    await user.click(acceptBtn);
    expect(screen.queryByRole("region", { name: "Cookie Preferences" })).not.toBeInTheDocument();

    const stored = getStoredCookieConsent();
    expect(stored?.decision).toBe("accepted");
    expect(stored?.policyVersion).toBe("2026-12");
    expect(stored?.timestamp).toBeTruthy();

    // Does not reappear on subsequent mount
    cleanup();
    render(<CookieConsentBanner />);
    expect(screen.queryByRole("region", { name: "Cookie Preferences" })).not.toBeInTheDocument();
  });

  it("persists Reject All choice without treating it as Accept All and stays hidden across remounts", async () => {
    const user = userEvent.setup();
    render(<CookieConsentBanner />);

    await user.click(screen.getByRole("button", { name: "Reject All" }));
    expect(screen.queryByRole("region", { name: "Cookie Preferences" })).not.toBeInTheDocument();

    const stored = getStoredCookieConsent();
    expect(stored?.decision).toBe("rejected");
    expect(stored?.decision).not.toBe("accepted");

    cleanup();
    render(<CookieConsentBanner />);
    expect(screen.queryByRole("region", { name: "Cookie Preferences" })).not.toBeInTheDocument();
  });

  it("ignores corrupted localStorage data and prompts again safely", () => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, "{bad json");
    render(<CookieConsentBanner />);
    expect(screen.getByRole("region", { name: "Cookie Preferences" })).toBeInTheDocument();
  });
});
