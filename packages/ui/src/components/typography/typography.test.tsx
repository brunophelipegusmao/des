import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Typography } from "./typography";

describe("Typography", () => {
  it("renders display variant as h1 by default", () => {
    render(<Typography variant="display">URUS</Typography>);
    expect(screen.getByRole("heading", { level: 1, name: "URUS" })).toBeInTheDocument();
  });

  it("renders display-2 variant as h1 by default", () => {
    render(<Typography variant="display-2">TEMERARIO</Typography>);
    expect(screen.getByRole("heading", { level: 1 })).toHaveClass("text-display-2");
  });

  it("renders section-title variant as h2 by default", () => {
    render(<Typography variant="section-title">Models</Typography>);
    expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
  });

  it("renders subsection variant as h3 by default", () => {
    render(<Typography variant="subsection">Performance</Typography>);
    expect(screen.getByRole("heading", { level: 3 })).toBeInTheDocument();
  });

  it("renders feature variant as h4 by default", () => {
    render(<Typography variant="feature">V10 Engine</Typography>);
    expect(screen.getByRole("heading", { level: 4 })).toBeInTheDocument();
  });

  it("renders body as p by default", () => {
    render(<Typography variant="body">Body text content</Typography>);
    const el = screen.getByText("Body text content");
    expect(el.tagName.toLowerCase()).toBe("p");
  });

  it("renders body-lg as p by default", () => {
    render(<Typography variant="body-lg">Large body</Typography>);
    const el = screen.getByText("Large body");
    expect(el.tagName.toLowerCase()).toBe("p");
  });

  it("renders caption as span by default", () => {
    render(<Typography variant="caption">Caption text</Typography>);
    const el = screen.getByText("Caption text");
    expect(el.tagName.toLowerCase()).toBe("span");
  });

  it("renders label as span by default", () => {
    render(<Typography variant="label">Label text</Typography>);
    const el = screen.getByText("Label text");
    expect(el.tagName.toLowerCase()).toBe("span");
  });

  it("renders micro as span by default", () => {
    render(<Typography variant="micro">Micro text</Typography>);
    const el = screen.getByText("Micro text");
    expect(el.tagName.toLowerCase()).toBe("span");
  });

  it("overrides tag via as prop", () => {
    render(<Typography variant="body" as="div">Override tag</Typography>);
    const el = screen.getByText("Override tag");
    expect(el.tagName.toLowerCase()).toBe("div");
  });

  it("applies uppercase class on display variants", () => {
    render(<Typography variant="display">HURACAN</Typography>);
    expect(screen.getByRole("heading", { level: 1 })).toHaveClass("uppercase");
  });

  it("applies uppercase class on caption variant", () => {
    render(<Typography variant="caption">Cap</Typography>);
    expect(screen.getByText("Cap")).toHaveClass("uppercase");
  });

  it("merges custom className", () => {
    render(<Typography variant="body" className="mt-8">Custom</Typography>);
    expect(screen.getByText("Custom")).toHaveClass("mt-8");
  });
});
