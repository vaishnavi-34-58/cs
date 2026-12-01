import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PurposeBuiltServicesSection } from "./PurposeBuiltServicesSection";
import { SERVICES_PRESENTATION_MAP } from "@/lib/services-presentation-data";

describe("PurposeBuiltServicesSection", () => {
  it("renders heading, category navigation, and 3 service cards for web applications", () => {
    render(
      <PurposeBuiltServicesSection
        slug="web-applications-and-business-portals"
        enquiryHref="/project-opportunities?category=web_app_development"
      />
    );

    // 1. Heading
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Key Focus Areas",
      })
    ).toBeInTheDocument();

    // 2. Categories
    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(3);
    expect(tabs[0]).toHaveTextContent("Customer & Partner Portals");
    expect(tabs[1]).toHaveTextContent("Business Operations");
    expect(tabs[2]).toHaveTextContent("System Connections");
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(tabs[1]).toHaveAttribute("aria-selected", "false");

    // 3. Initial 3 cards
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: "Client Onboarding Portals",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: "Vendor & Partner Workspaces",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: "Self-Service Document Uploads",
      })
    ).toBeInTheDocument();

    // 4. Learn more links
    const links = screen.getAllByRole("link", { name: /learn more/i });
    expect(links).toHaveLength(3);
    links.forEach((link) => {
      expect(link).toHaveAttribute(
        "href",
        "/project-opportunities?category=web_app_development"
      );
    });

    // 5. Switching category updates cards
    fireEvent.click(tabs[1]);
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(tabs[0]).toHaveAttribute("aria-selected", "false");

    expect(
      screen.getByRole("heading", {
        level: 3,
        name: "Central Task & Request Sorting",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: "Milestone & Deadline Dashboards",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: "Step-by-Step Team Approvals",
      })
    ).toBeInTheDocument();
  });

  it("verifies presentation data coverage across all 13 individual services", () => {
    const allSlugs = Object.keys(SERVICES_PRESENTATION_MAP);
    expect(allSlugs).toHaveLength(13);

    allSlugs.forEach((slug) => {
      const data = SERVICES_PRESENTATION_MAP[slug];
      expect(data).toBeDefined();
      expect(data.categories).toHaveLength(3);

      data.categories.forEach((cat) => {
        expect(cat.label.trim().length).toBeGreaterThan(0);
        expect(cat.cards).toHaveLength(3);
        cat.cards.forEach((card) => {
          expect(card.title.trim().length).toBeGreaterThan(0);
          expect(card.description.trim().length).toBeGreaterThan(20);
        });
      });
    });
  });
});
