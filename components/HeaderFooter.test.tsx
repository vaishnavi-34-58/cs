import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Header from "./Header";
import Footer from "./Footer";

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
    expect(linkLabels).toContain("Partnerships");
    expect(linkLabels).not.toContain("Opportunities");
    expect(linkLabels).not.toContain("Strategic Discussions");
    expect(linkLabels[linkLabels.length - 2]).toBe("About");
    expect(linkLabels[linkLabels.length - 1]).toContain("Partnerships");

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

    await user.keyboard("{Escape}");
    expect(solutionsBtn).toHaveAttribute("aria-expanded", "false");
  });

  it("opens mobile drawer and expands nested service navigation", async () => {
    const user = userEvent.setup();
    render(<Header />);

    const menuBtn = screen.getByRole("button", { name: /Open navigation menu/i });
    await user.click(menuBtn);

    const mobileNav = screen.getByRole("navigation", { name: "Mobile" });
    expect(mobileNav).toBeInTheDocument();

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
      screen.getByRole("heading", { name: "Solutions" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Engagement" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Company & Legal" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "All IT & Non-IT solutions" })
    ).toHaveAttribute("href", "/services");
    // Quick actions are hidden on homepage
    expect(
      screen.queryByRole("link", { name: "Check Enquiry Status" })
    ).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute(
      "href",
      "/privacy"
    );
    expect(
      screen.getByRole("link", { name: "Data Protection Notice" })
    ).toHaveAttribute("href", "/data-protection");
    expect(
      screen.getByRole("link", { name: "Partner Guidelines" })
    ).toHaveAttribute("href", "/partner-guidelines");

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
  });

  it("renders quick actions when forceShowQuickActions is enabled or on other pages", () => {
    render(<Footer forceShowQuickActions />);
    expect(
      screen.getByRole("link", { name: "Check Enquiry Status" })
    ).toHaveAttribute("href", "/contact#status");
    expect(
      screen.getByRole("link", { name: "Request a Meeting" })
    ).toHaveAttribute("href", "/meetings");
    expect(
      screen.getByRole("link", { name: "Contact" })
    ).toHaveAttribute("href", "/contact");
  });
});

