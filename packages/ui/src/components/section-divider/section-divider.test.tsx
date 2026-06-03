import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SectionDivider } from "./section-divider";

describe("SectionDivider", () => {
  it("renders an hr element", () => {
    render(<SectionDivider />);
    expect(screen.getByRole("separator")).toBeInTheDocument();
  });

  it("applies border-b and border-charcoal classes", () => {
    render(<SectionDivider data-testid="divider" />);
    const el = screen.getByTestId("divider");
    expect(el).toHaveClass("border-b");
    expect(el).toHaveClass("border-charcoal");
  });

  it("has border-0 to remove default hr border", () => {
    render(<SectionDivider data-testid="divider" />);
    expect(screen.getByTestId("divider")).toHaveClass("border-0");
  });

  it("merges custom className", () => {
    render(<SectionDivider className="my-8" data-testid="divider" />);
    expect(screen.getByTestId("divider")).toHaveClass("my-8");
  });
});
