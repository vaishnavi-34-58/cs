import { describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { CrossBorderDeliveryCorridor } from "./CrossBorderDeliveryCorridor";

describe("CrossBorderDeliveryCorridor", () => {
  it("renders light, balanced corridor cards with simplified copy and modern CTAs", () => {
    cleanup();
    const { container } = render(<CrossBorderDeliveryCorridor />);

    const section = container.querySelector("section#corridor");
    expect(section).not.toBeNull();
    expect(section?.className).not.toContain("bg-[#080B2E]");

    expect(
      screen.getByRole("heading", { name: /Cross-border delivery corridor/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "International Demand" })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "International client projects and business needs across the US, UK and Europe."
      )
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "India Delivery Ecosystem" })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Hyderabad brings together software development and business operations teams."
      )
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Entity & Reference Disclosures" })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Company details and partner information are shared through official business documents when required."
      )
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /Review our partnership standards/i })
    ).toHaveAttribute("href", "/partnerships");
    expect(
      screen.getAllByRole("link", { name: /Apply as a partner/i })
    ).toHaveLength(2);
    expect(
      screen.getAllByRole("link", { name: /Contact our team/i })
    ).toHaveLength(2);
    for (const link of screen.getAllByRole("link", {
      name: /Apply as a partner/i,
    })) {
      expect(link).toHaveAttribute("href", "/partnerships/apply");
    }
    for (const link of screen.getAllByRole("link", {
      name: /Contact our team/i,
    })) {
      expect(link).toHaveAttribute("href", "/contact");
    }
  });
});
