import { describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import {
  HOME_COLLABORATORS,
  HomeCollaboratorsMarquee,
} from "./HomeCollaboratorsMarquee";

describe("HomeCollaboratorsMarquee", () => {
  it("renders Collaborators heading and all seven confirmed collaborator links with verified official logos", () => {
    cleanup();
    const { container } = render(<HomeCollaboratorsMarquee />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Collaborators" })
    ).toBeInTheDocument();

    const expected: Array<{ name: string; href: string; logoSrc?: string }> = [
      {
        name: "Yondu Inc.",
        href: "https://www.yondu.com/",
        logoSrc: "/images/collaborators/yondu.png",
      },
      {
        name: "Pointwest Technologies Corporation",
        href: "https://pointwest.com/",
        logoSrc: "/images/collaborators/pointwest.png",
      },
      {
        name: "Exist Software Labs Inc.",
        href: "https://exist.com/",
        logoSrc: "/images/collaborators/exist.webp",
      },
      {
        name: "Stratpoint Technologies Inc.",
        href: "https://stratpoint.com/",
        logoSrc: "/images/collaborators/stratpoint.png",
      },
      {
        name: "Infinit-O",
        href: "https://infinit-o.com/",
        logoSrc: "/images/collaborators/infinit-o.png",
      },
      {
        name: "Advanced World Systems Inc.",
        href: "https://www.awsys-i.com/en/company.php",
        logoSrc: "/images/collaborators/awsys.png",
      },
      {
        name: "ePLDT Inc.",
        href: "https://www.epldt.com/",
      },
    ];

    expect(HOME_COLLABORATORS).toHaveLength(7);

    // Accessibility-visible primary track exposes exactly the 7 links once
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(7);

    for (const item of expected) {
      const link = screen.getByRole("link", {
        name: new RegExp(item.name, "i"),
      });
      expect(link).toHaveAttribute("href", item.href);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      if (item.logoSrc) {
        const img = link.querySelector("img");
        expect(img).not.toBeNull();
        expect(img).toHaveAttribute("src", item.logoSrc);
      }
    }

    // 6 verified logo images per strip (primary + duplicate) = 12 rendered <img> elements; ePLDT Inc. uses text wordmark
    expect(container.querySelectorAll("img")).toHaveLength(12);
    expect(screen.getAllByText("ePLDT Inc.").length).toBeGreaterThanOrEqual(1);

    // Marquee classes for smooth scrolling & hover-pause present
    expect(container.querySelector(".collaborator-marquee-group")).not.toBeNull();
    expect(container.querySelector(".animate-collaborator-marquee")).not.toBeNull();

    // Forbidden terminology must not appear
    expect(screen.queryByText(/Our Partners/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Partner Network/i)).not.toBeInTheDocument();
  });
});
