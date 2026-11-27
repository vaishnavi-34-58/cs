import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CountUpNumber } from "./CountUpNumber";

describe("CountUpNumber", () => {
  it("renders non-numeric values directly without error", () => {
    render(<CountUpNumber value="Vetted" />);
    expect(screen.getByText("Vetted")).toBeInTheDocument();
  });

  it("renders initial value in SSR/fallback mode", () => {
    render(<CountUpNumber value="06" />);
    expect(screen.getByText(/0[06]/)).toBeInTheDocument();
  });

  it("renders formatted numbers with suffixes cleanly", () => {
    render(<CountUpNumber value="99.9%" />);
    expect(screen.getByText(/99\.9%|0\.0%/)).toBeInTheDocument();
  });
});
