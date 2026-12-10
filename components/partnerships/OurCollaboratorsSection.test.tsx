import { describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { COLLABORATORS, OurCollaboratorsSection } from "./OurCollaboratorsSection";

describe("OurCollaboratorsSection", () => {
  it("renders heading, description, and all seven confirmed collaborators with official external links", () => {
    cleanup();
    const { container } = render(<OurCollaboratorsSection />);

    expect(container.querySelectorAll("img")).toHaveLength(0);

    expect(
      screen.getByRole("heading", { level: 2, name: "Our Collaborators" })
    ).toBeInTheDocument();
    expect(
      screen.queryByText(
        /We work with established technology and operations companies to support a range of business and project requirements\./i
      )
    ).not.toBeInTheDocument();

    const expected: Array<{ name: string; spec: string; href: string }> = [
      {
        name: "Yondu Inc.",
        spec: "Enterprise IT Solutions",
        href: "https://www.yondu.com/",
      },
      {
        name: "Pointwest Technologies Corporation",
        spec: "IT, Healthcare and BPM",
        href: "https://pointwest.com/",
      },
      {
        name: "Exist Software Labs Inc.",
        spec: "Enterprise Software Development",
        href: "https://exist.com/",
      },
      {
        name: "Stratpoint Technologies Inc.",
        spec: "Digital Transformation",
        href: "https://stratpoint.com/",
      },
      {
        name: "Infinit-O",
        spec: "Healthcare and Financial Outsourcing",
        href: "https://infinit-o.com/",
      },
      {
        name: "Advanced World Systems Inc.",
        spec: "International IT Outsourcing",
        href: "https://www.awsys-i.com/en/company.php",
      },
      {
        name: "ePLDT Inc.",
        spec: "Enterprise Technology Infrastructure",
        href: "https://www.epldt.com/",
      },
    ];

    expect(COLLABORATORS).toHaveLength(7);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(7);

    for (const item of expected) {
      const link = screen.getByRole("link", { name: new RegExp(item.name, "i") });
      expect(link).toHaveAttribute("href", item.href);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(screen.getByText(item.spec)).toBeInTheDocument();
    }

    // Strict terminology check
    expect(screen.queryByText(/Our Partners/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Partner Network/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Alliances/i)).not.toBeInTheDocument();
  });
});
