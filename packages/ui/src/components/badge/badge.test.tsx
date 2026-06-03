import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "./badge";

describe("Badge", () => {
  it("renders children text", () => {
    render(<Badge>New Event</Badge>);
    expect(screen.getByText("New Event")).toBeInTheDocument();
  });

  it("applies base style classes", () => {
    render(<Badge>Tag</Badge>);
    const badge = screen.getByText("Tag");
    expect(badge).toHaveClass("bg-steel");
    expect(badge).toHaveClass("text-white");
    expect(badge).toHaveClass("uppercase");
    expect(badge).toHaveClass("text-micro");
    expect(badge).toHaveClass("rounded-[2px]");
  });

  it("merges custom className", () => {
    render(<Badge className="mt-2">Custom</Badge>);
    expect(screen.getByText("Custom")).toHaveClass("mt-2");
  });

  it("forwards extra props", () => {
    render(<Badge data-testid="my-badge">Props</Badge>);
    expect(screen.getByTestId("my-badge")).toBeInTheDocument();
  });
});
