import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Card } from "./card";

describe("Card", () => {
  it("renders the title", () => {
    render(<Card title="HURACÁN EVO" />);
    expect(screen.getByText("HURACÁN EVO")).toBeInTheDocument();
  });

  it("renders eyebrow badge when provided", () => {
    render(<Card title="Model" eyebrow="New" />);
    expect(screen.getByText("New")).toBeInTheDocument();
  });

  it("does not render badge when eyebrow is omitted", () => {
    render(<Card title="Model" />);
    expect(screen.queryByText(/new/i)).not.toBeInTheDocument();
  });

  it("renders body text when provided", () => {
    render(<Card title="Model" body="Lorem ipsum body text." />);
    expect(screen.getByText("Lorem ipsum body text.")).toBeInTheDocument();
  });

  it("renders read more link when href is provided", () => {
    render(<Card title="Model" href="/model" />);
    const link = screen.getByRole("link", { name: "Read More" });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/model");
  });

  it("uses custom readMoreLabel", () => {
    render(<Card title="Model" href="/model" readMoreLabel="Saiba mais" />);
    expect(screen.getByRole("link", { name: "Saiba mais" })).toBeInTheDocument();
  });

  it("does not render link when href is omitted", () => {
    render(<Card title="Model" />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("renders image when provided", () => {
    render(<Card title="Model" image="/car.jpg" imageAlt="Lamborghini" />);
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("src", "/car.jpg");
    expect(img).toHaveAttribute("alt", "Lamborghini");
  });

  it("does not render img element when image is omitted", () => {
    render(<Card title="Model" />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("applies charcoal background class", () => {
    render(<Card title="Model" data-testid="card" />);
    expect(screen.getByTestId("card")).toHaveClass("bg-charcoal");
  });

  it("merges custom className", () => {
    render(<Card title="Model" className="col-span-2" data-testid="card" />);
    expect(screen.getByTestId("card")).toHaveClass("col-span-2");
  });
});
