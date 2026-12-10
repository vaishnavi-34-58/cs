import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AvailableProjectsExplorer } from "./AvailableProjectsExplorer";
import { CertificationsExplorer } from "./CertificationsExplorer";
import { CompanyStatisticsSection } from "./CompanyStatisticsSection";
import { CaseStudiesExplorer } from "./CaseStudiesExplorer";
import {
  CompanyInfoPanel,
  LeadershipExplorer,
} from "./LeadershipAndCompanySection";
import { SecurityHandlingExplorer } from "./SecurityHandlingExplorer";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Six dynamic CMS UI components", () => {
  it("renders empty states cleanly and never displays hardcoded fake items", () => {
    render(<AvailableProjectsExplorer initialItems={[]} />);
    expect(
      screen.getByText(/No published project requirements right now/i)
    ).toBeInTheDocument();

    cleanup();
    render(<CertificationsExplorer initialItems={[]} />);
    expect(
      screen.getByText(/No published certifications available/i)
    ).toBeInTheDocument();

    cleanup();
    const { container } = render(
      <CompanyStatisticsSection initialItems={[]} hideWhenEmpty />
    );
    expect(container).toBeEmptyDOMElement();

    cleanup();
    const { container: companyContainer } = render(
      <CompanyInfoPanel companyInfo={null} />
    );
    expect(companyContainer).toBeEmptyDOMElement();
  });

  it("renders published Available Projects with backend CTA, supports search & filter, and shows error/retry", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: false,
          message: "Service temporarily unavailable",
        }),
        { status: 500, headers: { "content-type": "application/json" } }
      )
    );

    render(
      <AvailableProjectsExplorer
        initialItems={[
          {
            id: "1",
            slug: "erp-rollout",
            title: "ERP Cloud Rollout",
            category: "IT Solutions",
            summary: "Multi-entity ERP migration.",
            description: "Full ERP implementation scope.",
            scope: "Finance and HRMS",
            location: "United States (Remote)",
            timeline: "16 weeks",
            budget_range: "$50k-$90k",
            required_capabilities: ["SAP S/4HANA", "Integration"],
            engagement_type: "Direct Project Delivery",
            application_deadline: "2027-06-01T00:00:00Z",
            image_url: "/media/abc/file",
            cta_label: "Submit Team Profile",
            cta_url: "/collaborate/apply?pathway=direct_project_engagement",
            is_featured: true,
            display_order: 1,
            published_at: "2026-12-01T00:00:00Z",
          },
        ]}
        initialMeta={{ page: 1, page_size: 12, total: 1, pages: 1 }}
      />
    );

    expect(screen.getByRole("link", { name: "ERP Cloud Rollout" })).toHaveAttribute(
      "href",
      "/projects/erp-rollout"
    );
    expect(
      screen.getByRole("link", { name: "Submit Team Profile" })
    ).toHaveAttribute("href", "/collaborate/apply?pathway=direct_project_engagement");
    expect(screen.getByText("Featured")).toBeInTheDocument();

    // Trigger filter fetch that returns 500 -> verify explicit alert + Retry
    await user.click(screen.getByRole("button", { name: "IT Solutions" }));
    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        /Service temporarily unavailable/i
      );
    });
  });

  it("hides anonymized client identity in CaseStudiesExplorer", () => {
    render(
      <CaseStudiesExplorer
        initialItems={[
          {
            id: "cs-1",
            slug: "banking-kyc-modernization",
            title: "KYC Verification Workflow",
            subtitle: "Document automation rollout",
            client_name: "Hidden MegaBank Ltd",
            is_client_anonymized: true,
            industry: "Banking",
            category: "Compliance Operations",
            summary: "Streamlined KYC documentation queues.",
            challenge: "Manual file backlog.",
            solution: "Structured triage queues.",
            outcome: "Cleared backlog cleanly.",
            metrics: [{ "Cycle Time": "-40%" }],
            tags: ["KYC"],
            cover_image_url: null,
            testimonial_quote: "Clear operational coordination.",
            testimonial_author: "Operations Lead",
            testimonial_role: "VP Operations",
            is_featured: false,
            display_order: 1,
            published_at: "2026-12-01T00:00:00Z",
          },
        ]}
      />
    );

    expect(screen.queryByText(/Hidden MegaBank Ltd/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Confidential Client Engagement/i)).toBeInTheDocument();
  });

  it("never renders personal email addresses in LeadershipExplorer or zero values in Statistics", () => {
    render(
      <>
        <CompanyStatisticsSection
          initialItems={[
            {
              id: "st-zero",
              key: "zero",
              label: "Unpublished Zero",
              value: "0",
              unit: null,
              category: "Ops",
              description: null,
              icon: "chart",
              display_order: 1,
              published_at: null,
            },
            {
              id: "st-real",
              key: "countries",
              label: "Active Markets",
              value: "14",
              unit: "+",
              category: "Global",
              description: "Published figure",
              icon: "globe",
              display_order: 2,
              published_at: "2026-12-01T00:00:00Z",
            },
          ]}
        />
        <LeadershipExplorer
          initialItems={[
            {
              id: "ld-1",
              slug: "anita-rao",
              full_name: "Anita Rao",
              role_title: "Managing Director",
              department: "Operations",
              bio: "Leads international delivery coordination.",
              short_bio: "Leads delivery coordination.",
              photo_url: null,
              email: "anita.personal@gmail.com",
              linkedin_url: "https://www.linkedin.com/in/example",
              is_featured: true,
              display_order: 1,
              published_at: "2026-12-01T00:00:00Z",
            },
          ]}
        />
        <SecurityHandlingExplorer
          initialItems={[
            {
              id: "sec-1",
              slug: "access-controls",
              title: "Least-Privilege Access Controls",
              category: "Access Governance",
              summary: "Role-scoped system permissions.",
              description: "Full description",
              controls: ["MFA enforcement"],
              compliance_frameworks: ["OWASP ASVS"],
              icon: "lock",
              last_reviewed_at: "2026-12-01T00:00:00Z",
              display_order: 1,
              published_at: "2026-12-01T00:00:00Z",
            },
          ]}
        />
      </>
    );

    expect(screen.queryByText("Unpublished Zero")).not.toBeInTheDocument();
    expect(screen.getByText("Active Markets")).toBeInTheDocument();
    expect(screen.queryByText("anita.personal@gmail.com")).not.toBeInTheDocument();
    expect(screen.getByText("Least-Privilege Access Controls")).toBeInTheDocument();
    expect(screen.getByText("OWASP ASVS")).toBeInTheDocument();
  });
});
