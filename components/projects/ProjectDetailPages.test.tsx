import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import AvailableProjectDetailPage from "@/app/projects/[slug]/page";
import CompletedProjectDetailPage from "@/app/projects/completed/[slug]/page";
import CaseStudyDetailPage from "@/app/case-studies/[slug]/page";
import * as siteSections from "@/lib/site-sections";
import * as cms from "@/lib/cms";

vi.mock("@/lib/site-sections", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/site-sections")>();
  return {
    ...actual,
    getAvailableProjectBySlug: vi.fn(),
    getAvailableProjects: vi.fn(),
    getCaseStudyBySlug: vi.fn(),
    getCaseStudies: vi.fn(),
  };
});

vi.mock("@/lib/cms", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/cms")>();
  return {
    ...actual,
    getPublishedCmsItem: vi.fn(),
  };
});

describe("Project detail pages", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("renders Available Project detail page with backend fields, deliverables, skills, timeline, and related projects", async () => {
    vi.mocked(siteSections.getAvailableProjectBySlug).mockResolvedValue({
      ok: true,
      status: 200,
      message: "OK",
      data: {
        id: "ap-1",
        slug: "hospital-erp-rollout",
        title: "Hospital ERP rollout, phase 2",
        category: "ERP Solutions",
        summary: "Finance and inventory modules across four sites.",
        description: "Phase 1 went live at the main hospital.",
        scope: "Finance module configuration; Inventory and stock rules",
        location: "US Eastern overlap",
        timeline: "Scoping -> Build and test -> Go-live",
        budget_range: null,
        required_capabilities: ["ERP implementation", "SQL"],
        engagement_type: "Delivery partner",
        application_deadline: "2027-01-15T00:00:00Z",
        image_url: null,
        cta_label: null,
        cta_url: null,
        is_featured: true,
        display_order: 1,
        published_at: "2026-11-01T00:00:00Z",
      },
    });

    vi.mocked(siteSections.getAvailableProjects).mockResolvedValue({
      ok: true,
      status: 200,
      message: "OK",
      data: [
        {
          id: "ap-2",
          slug: "claims-coding-support",
          title: "Claims coding backlog support",
          category: "Medical coding",
          summary: "Ongoing backlog support.",
          description: "Dedicated coding pod.",
          scope: null,
          location: null,
          timeline: "Ongoing",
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
      ],
    });

    const ui = await AvailableProjectDetailPage({
      params: { slug: "hospital-erp-rollout" },
    });
    render(ui);

    expect(
      screen.getByRole("heading", { name: "Hospital ERP rollout, phase 2" })
    ).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
    expect(screen.getByText("ERP Solutions")).toBeInTheDocument();
    expect(screen.getByText("Finance module configuration")).toBeInTheDocument();
    expect(screen.getByText("ERP implementation")).toBeInTheDocument();
    expect(screen.getByText("Delivery partner")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Submit collaboration profile/i })
    ).toHaveAttribute("href", "/collaborate/apply?project=hospital-erp-rollout");
    expect(
      screen.getByText("Claims coding backlog support")
    ).toBeInTheDocument();
  });

  it("renders Completed Project detail page with metrics, challenge, solution, testimonial, and prev/next navigation", async () => {
    vi.mocked(siteSections.getCaseStudyBySlug).mockResolvedValue({
      ok: true,
      status: 200,
      message: "OK",
      data: {
        id: "cp-2",
        slug: "cloud-migration",
        title: "Cloud migration for a logistics group",
        subtitle: null,
        client_name: "Confidential Logistics",
        is_client_anonymized: true,
        industry: "Logistics",
        category: "Completed project",
        summary: "40 services moved to a managed cloud with zero planned downtime.",
        challenge: "Ageing servers in two data centres were costly to run.",
        solution:
          "We mapped every service and moved in waves.\nTechnologies used: AWS, Terraform",
        outcome: "The group now deploys daily instead of monthly.",
        metrics: [
          { "hosting cost": "-32%" },
          { "planned downtime": "0 h" },
        ],
        tags: ["Kubernetes"],
        cover_image_url: null,
        testimonial_quote: "We moved at peak season and our customers never noticed.",
        testimonial_author: "Confidential Logistics Lead",
        testimonial_role: "Head of IT",
        is_featured: false,
        display_order: 2,
        published_at: "2026-03-10T00:00:00Z",
      },
    });

    vi.mocked(siteSections.getCaseStudies).mockResolvedValue({
      ok: true,
      status: 200,
      message: "OK",
      data: [
        {
          id: "cp-1",
          slug: "document-processing",
          title: "Document processing for an insurer",
          subtitle: null,
          client_name: null,
          is_client_anonymized: true,
          industry: "Insurance",
          category: "Completed project",
          summary: null,
          challenge: "Manual indexing.",
          solution: "Automated OCR.",
          outcome: "99.6% accuracy.",
          metrics: [],
          tags: [],
          cover_image_url: null,
          testimonial_quote: null,
          testimonial_author: null,
          testimonial_role: null,
          is_featured: false,
          display_order: 1,
          published_at: null,
        },
        {
          id: "cp-2",
          slug: "cloud-migration",
          title: "Cloud migration for a logistics group",
          subtitle: null,
          client_name: null,
          is_client_anonymized: true,
          industry: "Logistics",
          category: "Completed project",
          summary: null,
          challenge: "",
          solution: "",
          outcome: "",
          metrics: [],
          tags: [],
          cover_image_url: null,
          testimonial_quote: null,
          testimonial_author: null,
          testimonial_role: null,
          is_featured: false,
          display_order: 2,
          published_at: null,
        },
      ],
    });

    vi.mocked(cms.getPublishedCmsItem).mockResolvedValue(null);

    const ui = await CompletedProjectDetailPage({
      params: { slug: "cloud-migration" },
    });
    render(ui);

    expect(
      screen.getByRole("heading", { name: "Cloud migration for a logistics group" })
    ).toBeInTheDocument();
    expect(screen.getByText("Completed 2026")).toBeInTheDocument();
    expect(screen.getByText("-32%")).toBeInTheDocument();
    expect(screen.getByText("0 h")).toBeInTheDocument();
    expect(screen.getByText("AWS")).toBeInTheDocument();
    expect(screen.getByText("Kubernetes")).toBeInTheDocument();
    expect(
      screen.getByText(/We moved at peak season and our customers never noticed/i)
    ).toBeInTheDocument();
    expect(screen.queryByText("Confidential Logistics Lead")).not.toBeInTheDocument();
    expect(
      screen.getByText("Document processing for an insurer")
    ).toBeInTheDocument();
  });

  it("renders Case Study detail page with hero, TOC, verified metrics band, and More case studies", async () => {
    vi.mocked(siteSections.getCaseStudyBySlug).mockResolvedValue({
      ok: true,
      status: 200,
      message: "OK",
      data: {
        id: "cs-1",
        slug: "billing-backlog",
        title: "How a billing provider cleared a 9-week backlog in 5 weeks",
        subtitle: "A dedicated coding pod and weekly reporting.",
        client_name: "Regional Billing Corp",
        is_client_anonymized: false,
        industry: "Healthcare",
        category: "Medical coding",
        summary: "Cleared nine weeks of claims waiting for coding.",
        challenge: "Denials were rising and cash flow was suffering.",
        solution: "We placed a dedicated pod of six coders.",
        outcome: "Backlog fell steadily from week three.",
        metrics: [{ "first-pass accuracy": "98%" }],
        tags: [],
        cover_image_url: null,
        testimonial_quote: null,
        testimonial_author: null,
        testimonial_role: null,
        is_featured: true,
        display_order: 1,
        published_at: "2026-11-15T00:00:00Z",
      },
    });

    vi.mocked(siteSections.getCaseStudies).mockResolvedValue({
      ok: true,
      status: 200,
      message: "OK",
      data: [
        {
          id: "cs-2",
          slug: "erp-finance-close",
          title: "ERP finance close, redesigned",
          subtitle: null,
          client_name: null,
          is_client_anonymized: true,
          industry: "Manufacturing",
          category: "ERP",
          summary: "Manufacturing group, 3 plants.",
          challenge: "",
          solution: "",
          outcome: "",
          metrics: [{ "processing time": "-40%" }],
          tags: [],
          cover_image_url: null,
          testimonial_quote: null,
          testimonial_author: null,
          testimonial_role: null,
          is_featured: false,
          display_order: 2,
          published_at: null,
        },
      ],
    });

    const ui = await CaseStudyDetailPage({
      params: { slug: "billing-backlog" },
    });
    render(ui);

    expect(
      screen.getByRole("heading", {
        name: "How a billing provider cleared a 9-week backlog in 5 weeks",
      })
    ).toBeInTheDocument();
    expect(screen.getByText("Featured · Healthcare")).toBeInTheDocument();
    expect(
      screen.getAllByText("Regional Billing Corp").length
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("98%")).toBeInTheDocument();
    expect(screen.getByText("ERP finance close, redesigned")).toBeInTheDocument();
  });
});
