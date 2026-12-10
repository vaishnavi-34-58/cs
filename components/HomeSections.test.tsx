import { describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HomeHero } from "./HomeHero";
import { ItSolutionsCarousel } from "./ItSolutionsCarousel";
import { OpportunityPanels } from "./OpportunityPanels";
import { IT_SERVICES } from "@/lib/services-data";

describe("ItSolutionsCarousel with header arrows", () => {
  it("renders single header row with IT Solutions heading, left/right carousel arrows, and no duplicate arrow row", async () => {
    cleanup();
    const user = userEvent.setup();
    render(<ItSolutionsCarousel services={IT_SERVICES} showHeader />);

    const heading = screen.getByRole("heading", { name: "IT Solutions" });
    expect(heading).toBeInTheDocument();
    expect(heading.className).toContain("text-2xl");
    expect(heading.className).toContain("sm:text-3xl");
    expect(
      screen.queryByRole("link", { name: /Six engineering disciplines/i })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /Explore all solutions/i })
    ).not.toBeInTheDocument();

    const prevBtns = screen.getAllByRole("button", {
      name: /Scroll IT solutions left/i,
    });
    const nextBtns = screen.getAllByRole("button", {
      name: /Scroll IT solutions right/i,
    });
    expect(prevBtns).toHaveLength(1);
    expect(nextBtns).toHaveLength(1);

    const desktopTrack = document.querySelector(
      ".hidden.sm\\:block .overflow-x-auto"
    ) as HTMLElement;
    expect(desktopTrack).not.toBeNull();
    const scrollSpy = vi.fn();
    desktopTrack.scrollBy = scrollSpy;

    await user.click(nextBtns[0]);
    expect(scrollSpy).toHaveBeenCalledTimes(1);
    expect(scrollSpy.mock.calls[0][0].left).toBeGreaterThan(0);

    await user.click(prevBtns[0]);
    expect(scrollSpy).toHaveBeenCalledTimes(2);
    expect(scrollSpy.mock.calls[1][0].left).toBeLessThan(0);
  });
});

describe("OpportunityPanels", () => {
  it("removes Submit scope and keeps minimal transparent Explore capability link", async () => {
    cleanup();
    const user = userEvent.setup();
    render(
      <OpportunityPanels
        items={[
          {
            domain: "IT",
            title: "ERP Solutions",
            scope: "Unified enterprise workflow systems.",
            serviceSlug: "erp-solutions",
          },
        ]}
      />
    );

    await user.click(
      screen.getByRole("button", { name: /Expand ERP Solutions/i })
    );

    expect(
      screen.queryByRole("link", { name: /Submit scope/i })
    ).not.toBeInTheDocument();

    const exploreLink = screen.getByRole("link", {
      name: /Explore capability/i,
    });
    expect(exploreLink).toHaveAttribute("href", "/services/erp-solutions");
    expect(exploreLink.className).not.toContain("bg-white");
    expect(exploreLink.className).toContain("text-white");
  });
});

describe("HomeHero split-screen showcase", () => {
  it("renders editorial copy, primary/secondary CTAs, and multi-column scrolling image tracks", () => {
    cleanup();
    const { container } = render(<HomeHero />);

    expect(
      screen.getByRole("heading", { level: 1 })
    ).toHaveTextContent("Connecting Global Opportunities");
    expect(
      screen.getByRole("heading", { level: 1 })
    ).toHaveTextContent("with Delivery Excellence");
    expect(
      screen.getByText(
        "Coral Swift connects project requirements with delivery expertise through strategic collaboration."
      )
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /Discuss a Project/i })
    ).toHaveAttribute(
      "href",
      "/contact?enquiry=services&solution=General+%2F+Multiple+Solutions"
    );
    expect(
      screen.getByRole("link", { name: /Collaborate/i })
    ).toHaveAttribute("href", "/collaborate");

    const tracks = container.querySelectorAll(".hero-marquee-track");
    expect(tracks).toHaveLength(2);
    expect(tracks[0].className).toContain("animate-hero-marquee-up");
    expect(tracks[1].className).toContain("animate-hero-marquee-down");

    const accessibleImages = screen.getAllByRole("img");
    expect(accessibleImages).toHaveLength(12);
    const heroSrcs = accessibleImages.map((img) => img.getAttribute("src"));
    expect(new Set(heroSrcs).size).toBe(12);
    for (const src of heroSrcs) {
      expect(src).toMatch(/^\/images\/capabilities\/.+\.jpg$/);
    }

    const showcaseRegion = screen.getByRole("region", {
      name: /IT and business operations capability showcase/i,
    });
    expect(showcaseRegion.querySelector(".bg-gradient-to-b")).toBeNull();
    expect(showcaseRegion.querySelector(".bg-gradient-to-t")).toBeNull();
  });

  it("supports CMS hero overrides while preserving split-screen showcase structure", () => {
    cleanup();
    render(
      <HomeHero
        cmsHero={{
          headlineLine1: "Custom CMS Headline",
          headlineLine2: "Delivered Worldwide",
          supportingText: "Custom supporting summary.",
          primaryCta: { label: "Start Scoping", href: "/contact" },
          secondaryCta: { label: "Review Criteria", href: "/partnerships" },
          imageSrc: "https://example.com/custom-hero.jpg",
          imageAlt: "Custom CMS hero image",
        }}
      />
    );

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Custom CMS Headline"
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Delivered Worldwide"
    );
    expect(screen.getByText("Custom supporting summary.")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Start Scoping/i })
    ).toHaveAttribute("href", "/contact");
    expect(
      screen.getByRole("link", { name: /Review Criteria/i })
    ).toHaveAttribute("href", "/partnerships");
    expect(screen.getByAltText("Custom CMS hero image")).toHaveAttribute(
      "src",
      "https://example.com/custom-hero.jpg"
    );
  });
});
