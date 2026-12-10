import { describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QualificationPostureVerticalTabs } from "./QualificationPostureVerticalTabs";

describe("QualificationPostureVerticalTabs", () => {
  it("renders light layout, #criteria anchor, two collaboration models without Leadership Discussions, and contact CTAs", async () => {
    cleanup();
    const user = userEvent.setup();
    const { container } = render(<QualificationPostureVerticalTabs />);

    const section = container.querySelector("section#criteria");
    expect(section).not.toBeNull();
    expect(section?.className).toContain("scroll-mt-24");
    expect(section?.className).not.toContain("bg-[#080B2E]");

    const tab1 = screen.getByRole("tab", { name: "Direct Project Delivery" });
    const tab2 = screen.getByRole("tab", { name: "Vendor / Specialist Collaboration" });

    // Leadership Discussions track and old requirement badges are removed
    expect(
      screen.queryByRole("tab", { name: /Strategic Merger/i })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Confidential leadership discussions/i)
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/PARTNER REQUIREMENTS/i)).not.toBeInTheDocument();
    expect(
      screen.queryByText(/CONFIDENTIAL EXECUTIVE REVIEW/i)
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/Intended Profile/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Qualification & Governance/i)).not.toBeInTheDocument();

    // Default active tab = Direct Project Delivery
    expect(tab1).toHaveAttribute("aria-selected", "true");
    expect(tab2).toHaveAttribute("aria-selected", "false");
    expect(
      screen.getByText("End-to-end delivery coordination for established teams.")
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Built for established delivery organizations ready to manage complete client engagements/i)
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/3\+ operating years|50\+ staff|INR 2 crore/i)
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Collaborate on direct delivery/i })
    ).toHaveAttribute("href", "/collaborate/apply?pathway=direct_project_engagement");

    // Switch to Tab 2: Vendor / Specialist Collaboration
    await user.click(tab2);
    expect(tab2).toHaveAttribute("aria-selected", "true");
    expect(tab1).toHaveAttribute("aria-selected", "false");
    expect(
      screen.getByText("Focused project modules for specialized delivery teams.")
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Suited to specialized technical teams and operational units/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Collaborate with us/i })
    ).toHaveAttribute("href", "/collaborate/apply?pathway=vendor_subcontracting");
  });
});
