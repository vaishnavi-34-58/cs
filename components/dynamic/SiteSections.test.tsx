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
import { CertificationsPreviewStrip } from "./DynamicSectionPreviews";
import { CompletedProjectsExplorer } from "@/components/projects/CompletedProjectsExplorer";
import { ProjectsEditorialShowcase } from "@/components/projects/ProjectsEditorialShowcase";
import { parseCaseStudySolution } from "@/lib/project-filters";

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

  it("renders published Available Projects in editorial cards, supports dynamic category filtering, and shows error/retry", async () => {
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
          {
            id: "2",
            slug: "qa-portal-review",
            title: "Customer Portal Review",
            category: "Software testing",
            summary: null,
            description: "Usability assessment without an image or publish date.",
            scope: null,
            location: null,
            timeline: null,
            budget_range: null,
            required_capabilities: [],
            engagement_type: null,
            application_deadline: null,
            image_url: null,
            cta_label: null,
            cta_url: null,
            is_featured: false,
            display_order: 2,
            published_at: null,
          },
        ]}
        initialMeta={{ page: 1, page_size: 12, total: 2, pages: 1 }}
      />
    );

    expect(
      screen.getByRole("link", { name: /ERP Cloud Rollout/i })
    ).toHaveAttribute("href", "/projects/erp-rollout");
    expect(
      screen.getByRole("link", { name: /Customer Portal Review/i })
    ).toHaveAttribute("href", "/projects/qa-portal-review");
    expect(screen.getByText("Featured")).toBeInTheDocument();
    expect(screen.getByText("2026")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "All Projects" })
    ).toBeInTheDocument();

    // Trigger dynamic category filter fetch that returns 500 -> verify explicit alert + Retry
    await user.click(screen.getByRole("button", { name: "IT Solutions" }));
    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        /Service temporarily unavailable/i
      );
    });
    expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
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
    expect(
      screen.getByText("Streamlined KYC documentation queues.")
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Read Case Study" })).toHaveAttribute(
      "href",
      "/case-studies/banking-kyc-modernization"
    );
    expect(screen.queryByText(/Cycle Time/i)).not.toBeInTheDocument();
    expect(screen.queryByRole("searchbox")).not.toBeInTheDocument();
    expect(screen.queryByText(/Featured only/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/All industries/i)).not.toBeInTheDocument();

    const parsed = parseCaseStudySolution(
      "Unified platform.\n\nKey features: online booking, pharmacy.\n\nTechnologies used: Next.js, TypeScript.",
      ["Healthcare"]
    );
    expect(parsed.overviewNarrative).toBe("Unified platform.");
    expect(parsed.keyFeatures).toEqual(["online booking", "pharmacy"]);
    expect(parsed.technologies).toEqual([
      "Next.js",
      "TypeScript",
      "Healthcare",
    ]);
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

  it("renders enhanced ProjectsEditorialShowcase with anchor navigation, continuous sections, closing CTA, and removes repeated sections", () => {
    render(
      <ProjectsEditorialShowcase
        availableProjects={[
          {
            id: "av-1",
            slug: "sevanest",
            title: "SevaNest",
            category: "In progress",
            summary: "In progress since 7 October 2026.",
            description: "Platform build.",
            scope: null,
            location: null,
            timeline: null,
            budget_range: null,
            required_capabilities: ["React", "FastAPI"],
            engagement_type: null,
            application_deadline: null,
            image_url: null,
            cta_label: null,
            cta_url: null,
            is_featured: false,
            display_order: 1,
            published_at: "2026-12-18T00:00:00Z",
          },
        ]}
        caseStudies={[
          {
            id: "cs-comp-1",
            slug: "pawguard-dog-rescue",
            title: "PawGuard-Dog Rescue",
            subtitle: null,
            client_name: null,
            is_client_anonymized: false,
            industry: null,
            category: "Completed project",
            summary: "Completed 18 September 2026.",
            challenge: "Workflow backlog.",
            solution: "Coordinated portal delivery.",
            outcome: "Completed cleanly.",
            metrics: [],
            tags: [],
            cover_image_url: null,
            testimonial_quote: null,
            testimonial_author: null,
            testimonial_role: null,
            is_featured: false,
            display_order: 1,
            published_at: "2026-12-18T00:00:00Z",
          },
        ]}
      />
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Projects" })
    ).toBeInTheDocument();

    const sectionNav = screen.getByRole("navigation", {
      name: "Project sections",
    });
    expect(
      sectionNav.querySelector('a[href="#all-projects"]')
    ).toHaveTextContent("All Projects");
    expect(
      sectionNav.querySelector('a[href="#available-projects"]')
    ).toHaveTextContent("Available Projects");
    expect(
      sectionNav.querySelector('a[href="#completed-projects"]')
    ).toHaveTextContent("Completed Projects");
    expect(
      sectionNav.querySelector('a[href="#case-studies"]')
    ).toHaveTextContent("Case Studies");

    // Repeated sections removed cleanly
    expect(
      screen.queryByRole("heading", {
        name: "Delivering Capabilities Across Industries",
      })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Explore Our Work" })
    ).not.toBeInTheDocument();

    // All directory sections displayed continuously without tabs hiding them
    expect(
      screen.getByRole("heading", { level: 2, name: "Available Projects" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Completed Projects" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Case Studies" })
    ).toBeInTheDocument();

    // Closing CTA linking to Contact page
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Discuss Your Project With Coral Swift/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Contact Coral Swift" })
    ).toHaveAttribute("href", "/contact?enquiry=Project+Enquiry");
  });

  it("renders staggered two-certificate showcase without Issued by or View Details and opens/closes certificate preview modal", async () => {
    const user = userEvent.setup();
    const certs = [
      {
        id: "cert-1",
        slug: "aws-malaysia-region-deployment",
        name: "AWS Malaysia Cloud Region Deployment",
        code: null,
        issuing_body: "VPD Technologies Private Limited",
        category: "Project completion",
        summary: "Cloud infrastructure deployment credential.",
        description: null,
        certificate_number: null,
        issued_date: null,
        valid_until: null,
        badge_image_url: "/media/6dc197a6/file",
        verification_url: "/media/6dc197a6/file",
        scope: null,
        display_order: 1,
        published_at: "2026-12-18T06:01:51Z",
      },
      {
        id: "cert-2",
        slug: "aws-malaysia-region-deployment-2",
        name: "AWS Cloud Infrastructure Assurance",
        code: null,
        issuing_body: "VPD Technologies Private Limited",
        category: "Project completion",
        summary: null,
        description: "Secondary completion record.",
        certificate_number: "MY-2024-000427",
        issued_date: "2024-10-15T00:00:00Z",
        valid_until: null,
        badge_image_url: "/media/184754f9/file",
        verification_url: "/media/184754f9/file",
        scope: null,
        display_order: 2,
        published_at: "2026-12-18T06:05:00Z",
      },
    ];

    render(
      <CertificationsExplorer
        initialItems={certs}
        initialMeta={{ page: 1, page_size: 12, total: 2, pages: 1 }}
      />
    );

    expect(screen.getByText("2 certifications")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "All" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Project completion" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("AWS Malaysia Cloud Region Deployment")
    ).toBeInTheDocument();
    expect(
      screen.getByText("AWS Cloud Infrastructure Assurance")
    ).toBeInTheDocument();

    expect(screen.queryByText(/Issued by/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/View details/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Verify credential/i)).not.toBeInTheDocument();

    const viewButtons = screen.getAllByRole("button", {
      name: "View Certificate",
    });
    expect(viewButtons).toHaveLength(2);

    await user.click(viewButtons[0]);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(document.body.style.overflow).toBe("hidden");

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe("");

    cleanup();
    render(<CertificationsPreviewStrip certifications={certs} />);
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Certifications & Recognition",
      })
    ).toBeInTheDocument();
    expect(screen.queryByText(/Explore Certifications/i)).not.toBeInTheDocument();

    await user.click(
      screen.getAllByRole("button", { name: "View Certificate" })[1]
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Zoom in certificate" }));
    expect(
      screen.getByRole("button", { name: "Reset certificate zoom" })
    ).toBeInTheDocument();
    await user.click(
      screen.getByRole("button", { name: "Close certificate preview" })
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    cleanup();
    render(
      <CertificationsPreviewStrip
        certifications={[
          {
            ...certs[0],
            badge_image_url: null,
            verification_url: null,
          },
        ]}
      />
    );
    await user.click(screen.getByRole("button", { name: "View Certificate" }));
    expect(
      screen.getByText(/Certificate document is currently unavailable/i)
    ).toBeInTheDocument();
  });

  it("renders CompletedProjectsExplorer cards without search or filter controls", () => {
    render(
      <CompletedProjectsExplorer
        initialCaseStudies={[
          {
            id: "cp-1",
            slug: "medilink",
            title: "Medilink",
            subtitle: null,
            client_name: null,
            is_client_anonymized: false,
            industry: "Healthcare",
            category: "Completed project",
            summary: "Clinical patient portal delivery.",
            challenge: "Fragmented care workflows.",
            solution: "Unified Next.js portal.",
            outcome: "Streamlined patient triage.",
            metrics: [],
            tags: ["Next.js"],
            cover_image_url: null,
            testimonial_quote: null,
            testimonial_author: null,
            testimonial_role: null,
            is_featured: false,
            display_order: 1,
            published_at: "2026-12-18T00:00:00Z",
          },
          {
            id: "cp-2",
            slug: "finbridge",
            title: "Finbridge",
            subtitle: null,
            client_name: null,
            is_client_anonymized: false,
            industry: "Financial services",
            category: "Completed project",
            summary: "Payment reconciliation operations.",
            challenge: "Manual ledger delays.",
            solution: "Automated reconciliation pipeline.",
            outcome: "Reliable daily settlement.",
            metrics: [],
            tags: ["Python"],
            cover_image_url: null,
            testimonial_quote: null,
            testimonial_author: null,
            testimonial_role: null,
            is_featured: false,
            display_order: 2,
            published_at: "2026-12-18T00:00:00Z",
          },
        ]}
        initialMeta={{ page: 1, page_size: 24, total: 2, pages: 1 }}
      />
    );

    expect(screen.queryByRole("searchbox")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Industry")).not.toBeInTheDocument();
    expect(screen.getByText("Medilink")).toBeInTheDocument();
    expect(screen.getByText("Finbridge")).toBeInTheDocument();
  });
});
