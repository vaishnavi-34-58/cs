import { describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { ServicesNewfrontHero } from "./ServicesNewfrontHero";

describe("ServicesNewfrontHero", () => {
  it("renders light split-screen hero without OUR SOLUTIONS eyebrow or floating image badge", () => {
    cleanup();
    const { container } = render(<ServicesNewfrontHero />);

    const section = container.querySelector("section");
    expect(section?.className).toContain("bg-[#FAFBFD]");
    expect(section?.className).not.toContain("bg-[#0A0E17]");

    expect(screen.queryByText("OUR SOLUTIONS")).not.toBeInTheDocument();
    expect(
      screen.queryByText("13 IT & Non-IT Delivery Domains")
    ).not.toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Enterprise IT & business operations built for execution/i,
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /Discuss a requirement/i })
    ).toHaveAttribute(
      "href",
      "/contact?enquiry=services&solution=General+%2F+Multiple+Solutions"
    );
    expect(
      screen.getByRole("link", { name: /Browse all capabilities/i })
    ).toHaveAttribute("href", "#it-solutions");

    const imgs = screen.getAllByRole("img");
    expect(imgs).toHaveLength(2);
    expect(imgs[0].getAttribute("src")).not.toBe(imgs[1].getAttribute("src"));
  });
});
