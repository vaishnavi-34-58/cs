import { describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QualificationPostureVerticalTabs } from "./QualificationPostureVerticalTabs";

describe("QualificationPostureVerticalTabs", () => {
  it("renders light layout, #criteria anchor, unified criteria paragraph without separate cards, and orange CTA", async () => {
    cleanup();
    const user = userEvent.setup();
    const { container } = render(<QualificationPostureVerticalTabs />);

    const section = container.querySelector("section#criteria");
    expect(section).not.toBeNull();
    expect(section?.className).toContain("scroll-mt-24");
    expect(section?.className).not.toContain("bg-[#080B2E]");

    const tab1 = screen.getByRole("tab", { name: "Strategic Merger / Integration" });
    const tab2 = screen.getByRole("tab", { name: "Direct Project Delivery" });
    const tab3 = screen.getByRole("tab", { name: "Vendor / Subcontracting" });

    // Removed separate boxed sub-cards
    expect(screen.queryByText(/Intended Profile/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Qualification & Governance/i)).not.toBeInTheDocument();

    // Default active tab = Strategic Merger / Integration
    expect(tab1).toHaveAttribute("aria-selected", "true");
    expect(tab2).toHaveAttribute("aria-selected", "false");
    expect(tab3).toHaveAttribute("aria-selected", "false");
    expect(
      screen.getByText("Confidential leadership discussions for long-term collaboration.")
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Designed for established IT or operations firms exploring closer collaboration/i)
    ).toBeInTheDocument();
    expect(
      screen.queryByText("Direct project delivery for established partner teams.")
    ).not.toBeInTheDocument();

    // Switch to Tab 2: Direct Project Delivery
    await user.click(tab2);
    expect(tab2).toHaveAttribute("aria-selected", "true");
    expect(tab1).toHaveAttribute("aria-selected", "false");

    expect(screen.queryByText("PROPOSED CRITERIA APPLY")).not.toBeInTheDocument();
    expect(screen.queryByText("DOMAIN & SERVICE STANDARDS")).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Partnership engagement categories/i)
    ).not.toBeInTheDocument();
    expect(
      screen.getByText("Direct project delivery for established partner teams.")
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Built for financially established delivery partners ready to manage full client projects from start to finish. Standard criteria apply: 3+ operating years, 50+ staff, and an INR 2 crore annual revenue benchmark."
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Apply for direct delivery/i })
    ).toHaveAttribute("href", "/partnerships/apply");

    // Switch to Tab 3: Vendor / Subcontracting
    await user.click(tab3);
    expect(tab3).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText("Focused project modules for specialized teams.")
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Suited to specialized technical teams and operational units/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Apply as a vendor partner/i })
    ).toHaveAttribute("href", "/partnerships/apply");
  });
});
