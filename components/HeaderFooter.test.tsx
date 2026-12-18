import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Header from "./Header";
import Footer from "./Footer";
import ContactBottomSlot from "./ContactBottomSlot";

afterEach(cleanup);

describe("Header", () => {
  it("renders logo and toggles desktop Solutions & Partnerships dropdowns cleanly", async () => {
    const user = userEvent.setup();
    render(<Header />);

    expect(
      screen.getByAltText("Coral Swift Technologies")
    ).toHaveAttribute("src", "/logo-white.png");

    // Header has Home as first navigation item and About as last navigation item
    const nav = screen.getByRole("navigation", { name: "Main" });
    const links = nav.querySelectorAll("a, button");
    const linkLabels = Array.from(links).map((l) => l.textContent?.trim());
    expect(linkLabels[0]).toBe("Home");
    expect(linkLabels).toContain("Solutions");
    expect(linkLabels).toContain("Projects");
    expect(linkLabels).toContain("Collaborate");
    expect(linkLabels).not.toContain("Partnerships");
    expect(linkLabels).not.toContain("Opportunities");
    expect(linkLabels).not.toContain("Strategic Discussions");
    expect(linkLabels[linkLabels.length - 2]).toBe("About");
    expect(linkLabels[linkLabels.length - 1]).toBe("Contact Us");
    expect(links[links.length - 1]).toHaveAttribute("href", "/contact");

    // Header no longer renders the top utility strip
    expect(
      screen.queryByText(/International IT & Non-IT Project Solutions/i)
    ).not.toBeInTheDocument();

    const solutionsBtn = screen.getByRole("button", { name: "Solutions" });
    await user.click(solutionsBtn);
    expect(solutionsBtn).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "ERP Solutions" })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Banking KYC Operations" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /Case studies/i })
    ).not.toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(solutionsBtn).toHaveAttribute("aria-expanded", "false");

    const projectsBtn = screen.getByRole("button", { name: "Projects" });
    await user.hover(projectsBtn);
    expect(projectsBtn).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("link", { name: /^Available Projects\b/i })
    ).toHaveAttribute("href", "/projects");
    expect(
      screen.getByRole("link", { name: /^Completed Projects\b/i })
    ).toHaveAttribute("href", "/projects/completed");
    expect(
      screen.getByRole("link", { name: /^Case Studies\b/i })
    ).toHaveAttribute("href", "/case-studies");

    await user.unhover(projectsBtn);
    await user.click(projectsBtn);
    expect(projectsBtn).toHaveAttribute("aria-expanded", "true");

    const collaborateBtn = screen.getByRole("button", { name: "Collaborate" });
    await user.click(collaborateBtn);
    expect(
      screen.getByRole("link", { name: /^Collaboration Overview\b/i })
    ).toHaveAttribute("href", "/collaborate");
    expect(
      screen.getByRole("link", { name: /^Collaboration Models\b/i })
    ).toHaveAttribute("href", "/collaborate#pathways");
    expect(
      screen.getByRole("link", { name: /^Global Delivery Model\b/i })
    ).toHaveAttribute("href", "/collaborate#corridor");
    expect(
      screen.getByRole("link", { name: /^Collaboration Application\b/i })
    ).toHaveAttribute("href", "/collaborate/apply");
    expect(
      screen.queryByRole("link", { name: /^Available Projects\b/i })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /Partner Application/i })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /Strategic & Merger Talks/i })
    ).not.toBeInTheDocument();
  });

  it("opens mobile drawer and expands nested service navigation", async () => {
    const user = userEvent.setup();
    render(<Header />);

    const menuBtn = screen.getByRole("button", { name: /Open navigation menu/i });
    await user.click(menuBtn);

    const mobileNav = screen.getByRole("navigation", { name: "Mobile" });
    expect(mobileNav).toBeInTheDocument();
    expect(
      mobileNav.querySelector('a[href="/contact"]')
    ).toHaveTextContent("Contact Us");

    const mobileProjectsBtn = mobileNav.querySelector(
      'button[aria-controls="mobile-projects"]'
    );
    expect(mobileProjectsBtn).not.toBeNull();
    if (mobileProjectsBtn) {
      await user.click(mobileProjectsBtn);
      expect(
        mobileNav.querySelector('a[href="/projects"]')
      ).toHaveTextContent("Available Projects");
      expect(
        mobileNav.querySelector('a[href="/projects/completed"]')
      ).toHaveTextContent("Completed Projects");
      expect(
        mobileNav.querySelector('a[href="/case-studies"]')
      ).toHaveTextContent("Case Studies");
    }

    const mobileSolutionsBtn = mobileNav.querySelector("button");
    expect(mobileSolutionsBtn).not.toBeNull();
    if (mobileSolutionsBtn) {
      await user.click(mobileSolutionsBtn);
      expect(
        mobileNav.querySelector('a[href="/services/erp-solutions"]')
      ).not.toBeNull();
    }
  });
});

describe("Footer", () => {
  it("renders Coral Swift logo, exact navigation columns, and bottom legal disclosure", () => {
    render(<Footer />);
    expect(screen.getByAltText("Coral Swift Technologies")).toHaveAttribute(
      "src",
      "/logo.png"
    );
    expect(
      screen.getByRole("heading", { name: "Contact" })
    ).toBeInTheDocument();
    const solutionsHeading = screen.getByRole("heading", { name: "Solutions" });
    expect(solutionsHeading).toBeInTheDocument();
    expect(solutionsHeading.className).toContain("text-center");
    expect(
      solutionsHeading.parentElement?.querySelector(".grid.grid-cols-2")
    ).not.toBeNull();
    expect(
      screen.getByRole("heading", { name: "Collaborate" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Resources" })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Company" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Contact Us" })).toHaveAttribute(
      "href",
      "/contact"
    );
    expect(
      screen.getByRole("link", { name: "All IT & Non-IT solutions" })
    ).toHaveAttribute("href", "/services");
    expect(
      screen.getByRole("link", { name: "Data Entry and Document Processing" })
    ).toHaveAttribute("href", "/services/data-entry-and-document-processing");
    expect(
      screen.getByRole("link", { name: "Collaboration overview" })
    ).toHaveAttribute("href", "/collaborate");
    expect(
      screen.getByRole("link", { name: "Collaboration Application" })
    ).toHaveAttribute("href", "/collaborate/apply");
    expect(
      screen.queryByRole("link", { name: "Insights" })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "About Coral Swift" })
    ).toHaveAttribute("href", "/about");
    expect(
      screen.queryByRole("link", { name: "Security & Data Handling" })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Available Projects" })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Case Studies" })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Cookie Policy" })
    ).toHaveAttribute("href", "/cookies");
    // Quick actions strip above footer is completely removed
    expect(
      screen.queryByRole("navigation", { name: "Quick actions" })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Check Enquiry Status" })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Request a Meeting" })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Privacy Policy" })
    ).toHaveAttribute("href", "/privacy");
    expect(
      screen.getByRole("link", { name: "Terms & Conditions" })
    ).toHaveAttribute("href", "/terms");
    expect(
      screen.getByRole("link", { name: "Data Protection Notice" })
    ).toHaveAttribute("href", "/data-protection");
    expect(
      screen.getByRole("link", { name: "Collaboration Guidelines" })
    ).toHaveAttribute("href", "/collaboration-guidelines");
    expect(
      screen.getAllByRole("link", { name: "Cookie Policy" })
    ).toHaveLength(1);

    // Official partnership statement
    expect(
      screen.getByText(/Officially partnered with/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText("VPD Technologies")
    ).toBeInTheDocument();

    // Official office address and copyright removed
    expect(screen.queryByText("JQ CHAMBERS")).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Serilingampalle \(M\), Gachibowli/i)
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Hyderabad, Telangana – 500032/i)
    ).not.toBeInTheDocument();

    // Old legal disclaimer must be completely removed
    expect(
      screen.queryByText(/regulatory disclosures pending business confirmation/i)
    ).not.toBeInTheDocument();

    // Copyright removed
    expect(
      screen.queryByText(/© Coral Swift\. All rights reserved\./i)
    ).not.toBeInTheDocument();

    // Default confirmed business email and phone render cleanly with clickable links
    const defaultInfo = screen.getByLabelText("Contact information");
    expect(defaultInfo).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "info@coralswift.com" })
    ).toHaveAttribute("href", "mailto:info@coralswift.com");
    expect(
      screen.getByRole("link", { name: "+1 412-491-8810" })
    ).toHaveAttribute("href", "tel:+14124918810");
  });

  it("renders CMS contact details in Footer when populated and handles empty data gracefully", () => {
    render(
      <Footer
        siteContact={{
          ok: true,
          status: 200,
          message: "ok",
          data: {
            email: "contact@coralswift.example",
            phone: "+1 555 0199",
            office_city: "Hyderabad",
          },
        }}
      />
    );

    const info = screen.getByLabelText("Contact information");
    expect(info).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "contact@coralswift.example" })
    ).toHaveAttribute("href", "mailto:contact@coralswift.example");
    expect(screen.getByRole("link", { name: "+1 555 0199" })).toHaveAttribute(
      "href",
      "tel:+15550199"
    );
    expect(screen.getByText("Hyderabad")).toBeInTheDocument();
  });

  it("applies CMS navigation and dynamic CMS services to Header when provided", async () => {
    const user = userEvent.setup();
    render(
      <Header
        cmsNav={[
          {
            slug: "nav-main",
            content_type: "navigation",
            title: "Main Nav",
            summary: null,
            category: null,
            tags: [],
            published_at: null,
            last_reviewed_at: null,
            data: {
              links: [
                { label: "Home", href: "/" },
                { label: "Solutions", href: "/services" },
                { label: "Insights", href: "/insights" },
              ],
            },
          },
        ]}
        cmsServices={[
          {
            slug: "erp-solutions",
            content_type: "service",
            title: "ERP Modernization CMS",
            summary: null,
            category: "IT Solutions",
            tags: [],
            published_at: null,
            last_reviewed_at: null,
          },
        ]}
      />
    );

    expect(screen.getByRole("link", { name: "Insights" })).toHaveAttribute(
      "href",
      "/insights"
    );

    await user.click(screen.getByRole("button", { name: "Solutions" }));
    expect(
      screen.getByRole("link", { name: "ERP Modernization CMS" })
    ).toBeInTheDocument();
  });

  it("renders confirmed clickable mailto and tel links in ContactBottomSlot", () => {
    render(<ContactBottomSlot />);

    expect(
      screen.getByRole("link", { name: "info@coralswift.com" })
    ).toHaveAttribute("href", "mailto:info@coralswift.com");
    expect(
      screen.getByRole("link", { name: "+1 412-491-8810" })
    ).toHaveAttribute("href", "tel:+14124918810");
  });
});

