import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProgressBar } from "./progress-bar";

describe("ProgressBar", () => {
  it("renders with progressbar role", () => {
    render(<ProgressBar value={50} />);
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("sets aria-valuenow to the given value", () => {
    render(<ProgressBar value={35} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "35");
  });

  it("sets aria-valuemin to 0 and aria-valuemax to 100", () => {
    render(<ProgressBar value={50} />);
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("aria-valuemin", "0");
    expect(bar).toHaveAttribute("aria-valuemax", "100");
  });

  it("clamps value above 100 to 100", () => {
    render(<ProgressBar value={150} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
  });

  it("clamps value below 0 to 0", () => {
    render(<ProgressBar value={-10} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
  });

  it("renders inner fill div with correct width style", () => {
    render(<ProgressBar value={60} />);
    const fill = screen.getByRole("progressbar").firstElementChild as HTMLElement;
    expect(fill.style.width).toBe("60%");
  });

  it("merges custom className", () => {
    render(<ProgressBar value={50} className="mt-4" />);
    expect(screen.getByRole("progressbar")).toHaveClass("mt-4");
  });
});
