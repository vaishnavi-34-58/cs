import { describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FinancialOperationsThreeCard } from "./FinancialOperationsThreeCard";

describe("FinancialOperationsThreeCard", () => {
  it("renders warm off-white carousel with all 3 financial operations, image cards, and manual arrow navigation", async () => {
    cleanup();
    const user = userEvent.setup();
    render(<FinancialOperationsThreeCard />);

    expect(
      screen.getByRole("heading", { name: /Banking, mortgage & fund operations/i })
    ).toBeInTheDocument();

    const prevBtn = screen.getByRole("button", { name: /Previous financial operation/i });
    const nextBtn = screen.getByRole("button", { name: /Next financial operation/i });
    expect(prevBtn).toBeInTheDocument();
    expect(nextBtn).toBeInTheDocument();

    expect(screen.getByRole("heading", { name: "Banking Operations" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Mortgage Operations" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Mutual Fund Operations" })).toBeInTheDocument();

    for (const link of screen.getAllByRole("link", { name: /Banking Operations/i })) {
      expect(link).toHaveAttribute("href", "/services/banking-kyc-operations");
    }
    for (const link of screen.getAllByRole("link", { name: /Mortgage Operations/i })) {
      expect(link).toHaveAttribute("href", "/services/mortgage-operations");
    }
    for (const link of screen.getAllByRole("link", { name: /Mutual Fund Operations/i })) {
      expect(link).toHaveAttribute("href", "/services/mutual-fund-operations");
    }

    expect(
      screen.getByAltText(/Compliance analyst verifying banking KYC identity documentation/i)
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(/Mortgage operations specialist reviewing residential loan file/i)
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(/Mutual fund operations analyst presenting account matching/i)
    ).toBeInTheDocument();

    const region = screen.getByRole("region", {
      name: /Banking, mortgage, and fund operations carousel/i,
    });
    const scrollSpy = vi.fn();
    region.scrollBy = scrollSpy;
    Object.defineProperty(region, "scrollWidth", { value: 1400, configurable: true });
    Object.defineProperty(region, "clientWidth", { value: 800, configurable: true });
    Object.defineProperty(region, "scrollLeft", { value: 0, configurable: true });
    fireEvent(window, new Event("resize"));

    expect(nextBtn).toBeEnabled();
    await user.click(nextBtn);
    expect(scrollSpy).toHaveBeenCalledTimes(1);
    expect(scrollSpy.mock.calls[0][0].left).toBeGreaterThan(0);
  });
});
