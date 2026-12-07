import { describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { CrossBorderDeliveryCorridor } from "./CrossBorderDeliveryCorridor";

describe("CrossBorderDeliveryCorridor", () => {
  it("renders light, two-column global delivery cards without India Delivery Ecosystem or UK/Europe copy", () => {
    cleanup();
    const { container } = render(<CrossBorderDeliveryCorridor />);

    const section = container.querySelector("section#corridor");
    expect(section).not.toBeNull();
    expect(section?.className).not.toContain("bg-[#080B2E]");

    expect(
      screen.getByRole("heading", { name: /Global delivery coordination/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "International Demand" })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Coral Swift sources and scopes international client project requirements, allocating structured work packages to capable delivery teams."
      )
    ).toBeInTheDocument();
    expect(screen.queryByText(/UK and Europe/i)).not.toBeInTheDocument();

    expect(
      screen.queryByRole("heading", { name: "India Delivery Ecosystem" })
    ).not.toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Project Scoping & Allocation" })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Once requirements are understood and scoped, Coral Swift allocates suitable project work to capable delivery teams and coordinates the agreed delivery expectations."
      )
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Entity & Reference Disclosures" })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Corporate credentials and project governance records/i)
    ).not.toBeInTheDocument();

    expect(container.querySelectorAll("[data-corridor-card]")).toHaveLength(2);

    expect(
      screen.getByRole("link", { name: /Review our collaboration model/i })
    ).toHaveAttribute("href", "/collaborate");
    expect(
      screen.queryByRole("link", { name: /Explore collaboration/i })
    ).not.toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: /Collaboration Application/i })
    ).toHaveLength(1);
    expect(
      screen.getByRole("link", { name: /Collaboration Application/i })
    ).toHaveAttribute("href", "/collaborate/apply");
    expect(
      screen.queryByRole("link", { name: /Apply as a partner/i })
    ).not.toBeInTheDocument();
  });
});
