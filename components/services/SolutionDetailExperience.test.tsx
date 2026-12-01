import { describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SolutionDetailExperience } from "./SolutionDetailExperience";
import { SolutionClosingCta } from "./SolutionClosingCta";
import { SERVICES, getServiceBySlug, getServiceImage } from "@/lib/services-data";
import { getSolutionDetailCopy } from "@/lib/solution-detail-copy";

describe("SolutionDetailExperience & SolutionClosingCta", () => {
  it("renders without hero or applications section, shows connected 4-stage timeline, interactive tabs, and bottom CTA", async () => {
    cleanup();
    const user = userEvent.setup();
    const service = getServiceBySlug("custom-software-development")!;
    const heroImage = getServiceImage(service.slug);
    const detailCopy = getSolutionDetailCopy(service);

    const { container } = render(
      <>
        <SolutionDetailExperience service={service} />
        <SolutionClosingCta
          service={service}
          image={heroImage}
          enquiryHref="/project-opportunities?category=custom_software"
          closingCopy="Build custom automation tools, database links, and web services designed around your exact business processes."
        />
      </>
    );

    // Hero (#overview) and #applications section completely removed
    expect(container.querySelector("section#overview")).toBeNull();
    expect(container.querySelector("section#applications")).toBeNull();
    expect(screen.queryByRole("heading", { name: "Business Applications" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Technology & Integration Scope" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Operational & Governance Inputs" })).not.toBeInTheDocument();

    // Starts cleanly with compact solution identity above What This Service Covers
    const h1 = screen.getByRole("heading", { level: 1, name: service.title });
    const h2Covers = screen.getByRole("heading", { level: 2, name: "What This Service Covers" });
    expect(h1).toBeInTheDocument();
    expect(h2Covers).toBeInTheDocument();
    expect(h1.compareDocumentPosition(h2Covers) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByText(detailCopy.identitySummary)).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Key Focus Areas" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "How Delivery Works" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Ready to move your project forward?" })).toBeInTheDocument();

    // 4 connected delivery stages (single list, no numbered 01-04 labels)
    expect(screen.getByRole("heading", { level: 3, name: "Clarify Requirements" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Partner Alignment" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Milestone Execution" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Quality & Handover" })).toBeInTheDocument();
    expect(screen.queryByText(/^01$/)).not.toBeInTheDocument();
    expect(screen.getByText(detailCopy.workflowSteps[0])).toBeInTheDocument();
    expect(screen.queryByText(service.disclaimer)).not.toBeInTheDocument();

    // Interactive focus tab switch
    const tabs = screen.getAllByRole("tab");
    expect(tabs.length).toBeGreaterThanOrEqual(2);
    await user.click(tabs[1]);
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");

    // Closing CTA links
    expect(screen.getByRole("link", { name: /Discuss This Service/i })).toHaveAttribute(
      "href",
      "/project-opportunities?category=custom_software"
    );
    expect(screen.getByRole("link", { name: /Deliver as a Partner/i })).toHaveAttribute(
      "href",
      "/partnerships/apply"
    );
  });

  it("renders compact identity section with unique images, clean capabilities, delivery descriptions, and timeline across all 13 IT & Non-IT services", () => {
    expect(SERVICES).toHaveLength(13);
    const seenImages = new Set<string>();

    for (const service of SERVICES) {
      cleanup();
      const image = getServiceImage(service.slug);
      seenImages.add(image.src);
      const detailCopy = getSolutionDetailCopy(service);
      const { container } = render(
        <>
          <SolutionDetailExperience service={service} />
          <SolutionClosingCta
            service={service}
            image={image}
            enquiryHref="/project-opportunities"
            closingCopy="Discuss next steps for this solution."
          />
        </>
      );

      expect(container.querySelector("section#overview")).toBeNull();
      expect(container.querySelector("section#applications")).toBeNull();
      expect(container.querySelector("section#solution-identity")).not.toBeNull();
      expect(container.querySelector("section#solution-identity .bg-\\[\\#080B2E\\]")).not.toBeNull();
      expect(screen.getByRole("heading", { level: 1, name: service.title })).toBeInTheDocument();
      expect(screen.getByText(detailCopy.identitySummary)).toBeInTheDocument();
      expect(screen.getByRole("heading", { level: 2, name: "What This Service Covers" })).toBeInTheDocument();
      expect(screen.getByText(detailCopy.workflowSteps[0])).toBeInTheDocument();
      expect(screen.getByText(detailCopy.workflowSteps[3])).toBeInTheDocument();
      expect(screen.getByRole("heading", { name: "Ready to move your project forward?" })).toBeInTheDocument();
    }

    expect(seenImages.size).toBe(13);
  });
});
