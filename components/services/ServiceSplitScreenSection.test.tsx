import { describe, expect, it } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ServiceSplitScreenSection } from "./ServiceSplitScreenSection";
import { SERVICES, getServiceBySlug, getServiceImage } from "@/lib/services-data";

describe("ServiceSplitScreenSection", () => {
  it("renders left introduction and 4 service cards for web applications matching approved layout", () => {
    cleanup();
    const service = getServiceBySlug("web-applications-and-business-portals")!;
    const heroImage = getServiceImage(service.slug);

    render(
      <ServiceSplitScreenSection
        service={service}
        heroImage={heroImage}
        enquiryHref="/project-opportunities?category=web_app_development"
      />
    );

    // 1. Category Eyebrow
    expect(screen.getByText("IT Solutions")).toBeInTheDocument();

    // 2. Main Title
    expect(
      screen.getByRole("heading", {
        name: /Web Applications and Business Portals/i,
      })
    ).toBeInTheDocument();

    // 3. CTA Buttons
    expect(
      screen.getByRole("link", { name: /Discuss This Service/i })
    ).toHaveAttribute(
      "href",
      "/project-opportunities?category=web_app_development"
    );
    expect(
      screen.getByRole("link", { name: /Deliver as a partner/i })
    ).toHaveAttribute("href", "/partnerships/apply");

    // 4. Right side heading
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "What This Service Covers",
      })
    ).toBeInTheDocument();

    // 5. Four distinct capability cards
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: "Partner & Client Portals",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: "Team Work Dashboards",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: "System & Login Connections",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: "Clean, Responsive Web Design",
      })
    ).toBeInTheDocument();
  });

  it("verifies all 13 services render with 4 distinct, plain-English service cards", () => {
    expect(SERVICES).toHaveLength(13);

    SERVICES.forEach((service) => {
      cleanup();
      const heroImage = getServiceImage(service.slug);
      render(
        <ServiceSplitScreenSection
          service={service}
          heroImage={heroImage}
          enquiryHref="/project-opportunities"
        />
      );

      expect(
        screen.getByRole("heading", {
          level: 2,
          name: "What This Service Covers",
        })
      ).toBeInTheDocument();

      const level3Headings = screen.getAllByRole("heading", { level: 3 });
      expect(level3Headings).toHaveLength(4);
    });
  });
});
