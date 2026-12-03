import { describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AboutWalkerHero } from "./AboutWalkerHero";
import { AboutPrinciplesCards } from "./AboutPrinciplesCards";

describe("AboutWalkerHero", () => {
  it("renders About hero without the removed About Coral Swift bottom navigation strip", () => {
    cleanup();
    render(<AboutWalkerHero />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /A platform built on disciplined cross-border delivery/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "International business initiatives are linked with competent delivery teams by explicit standards, realistic checks, and step-by-step progress monitoring."
      )
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Explore Our Story/i })).toHaveAttribute(
      "href",
      "#purpose"
    );

    expect(screen.queryByText(/^About Coral Swift$/i)).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Vision & Mission" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Core Principles" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Operating Model" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Delivery Corridor" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Explore Solutions" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Review Partnerships" })).not.toBeInTheDocument();
  });
});

describe("AboutPrinciplesCards", () => {
  it("retains all five standards cards in exact order and reveals description on hover/tap", async () => {
    cleanup();
    const user = userEvent.setup();
    const { container } = render(<AboutPrinciplesCards />);

    const titles = [
      "Understand business goals",
      "Plan the technical approach",
      "Build and test systems",
      "Connect and launch systems",
      "Support and improve results",
    ];

    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings.map((h) => h.textContent)).toEqual(titles);
    expect(container.innerHTML).not.toContain("#635BFF");
    expect(container.innerHTML).not.toContain("#F2F0FD");

    const cards = container.querySelectorAll("article[data-principle-card]");
    expect(cards).toHaveLength(5);
    expect(cards[2]).toHaveAttribute("data-expanded", "false");

    await user.hover(cards[2]);
    expect(cards[2]).toHaveAttribute("data-expanded", "true");
    expect(
      screen.getByText(
        "Develop, test, and verify secure, dependable software and smart tools."
      )
    ).toBeInTheDocument();

    await user.unhover(cards[2]);
    expect(cards[2]).toHaveAttribute("data-expanded", "false");

    fireEvent.touchStart(cards[0]);
    fireEvent.click(cards[0]);
    expect(cards[0]).toHaveAttribute("data-expanded", "true");
  });
});
