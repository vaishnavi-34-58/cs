import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import TimezoneHelper from "./TimezoneHelper";

afterEach(() => {
  cleanup();
});

describe("TimezoneHelper", () => {
  it("renders international overlap zones anchored around UTC", () => {
    render(<TimezoneHelper />);
    expect(screen.getByText("International Overlap Clock (UTC Anchor)")).toBeInTheDocument();
    expect(screen.getByText("US Eastern (ET)")).toBeInTheDocument();
    expect(screen.getByText("US Pacific (PT)")).toBeInTheDocument();
    expect(screen.getByText("Coordinated Universal (UTC)")).toBeInTheDocument();
    expect(screen.getByText("India Standard (IST)")).toBeInTheDocument();
  });
});

