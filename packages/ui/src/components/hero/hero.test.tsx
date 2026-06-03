import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Hero } from "./hero";

describe("Hero", () => {
  it("renders the title", () => {
    render(<Hero title="TEMERARIO" />);
    expect(screen.getByRole("heading", { level: 1, name: "TEMERARIO" })).toBeInTheDocument();
  });

  it("renders eyebrow label when provided", () => {
    render(<Hero title="Model" eyebrow="New Model 2025" />);
    expect(screen.getByText("New Model 2025")).toBeInTheDocument();
  });

  it("renders subtitle when provided", () => {
    render(<Hero title="Model" subtitle="The most powerful V10 ever." />);
    expect(screen.getByText("The most powerful V10 ever.")).toBeInTheDocument();
  });

  it("renders primary CTA button", () => {
    render(<Hero title="Model" primaryCta={{ label: "Discover More" }} />);
    expect(screen.getByRole("button", { name: "Discover More" })).toBeInTheDocument();
  });

  it("renders secondary CTA button", () => {
    render(<Hero title="Model" secondaryCta={{ label: "Watch Video" }} />);
    expect(screen.getByRole("button", { name: "Watch Video" })).toBeInTheDocument();
  });

  it("calls primary CTA onClick", async () => {
    const onClick = vi.fn();
    render(<Hero title="Model" primaryCta={{ label: "Go", onClick }} />);
    await userEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("renders video element when videoSrc is provided", () => {
    render(<Hero title="Model" videoSrc="/hero.mp4" />);
    expect(document.querySelector("video")).toBeInTheDocument();
  });

  it("renders img element when imageSrc is provided and no videoSrc", () => {
    render(<Hero title="Model" imageSrc="/hero.jpg" imageAlt="Hero image" />);
    expect(screen.getByRole("img", { name: "Hero image" })).toBeInTheDocument();
  });

  it("does not render img when videoSrc takes precedence", () => {
    render(<Hero title="Model" videoSrc="/hero.mp4" imageSrc="/hero.jpg" imageAlt="Hero" />);
    expect(screen.queryByRole("img", { name: "Hero" })).not.toBeInTheDocument();
  });

  it("renders progress bar when showProgress is true", () => {
    render(<Hero title="Model" showProgress progressValue={40} />);
    const bar = screen.getByRole("progressbar");
    expect(bar).toBeInTheDocument();
    expect(bar).toHaveAttribute("aria-valuenow", "40");
  });

  it("does not render progress bar by default", () => {
    render(<Hero title="Model" />);
    expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
  });

  it("renders pause button when media is present", () => {
    render(<Hero title="Model" videoSrc="/hero.mp4" />);
    expect(screen.getByRole("button", { name: "Pause video" })).toBeInTheDocument();
  });

  it("shows play label when isPaused", () => {
    render(<Hero title="Model" videoSrc="/hero.mp4" isPaused />);
    expect(screen.getByRole("button", { name: "Play video" })).toBeInTheDocument();
  });

  it("calls onPauseToggle when pause button is clicked", async () => {
    const onPauseToggle = vi.fn();
    render(<Hero title="Model" videoSrc="/hero.mp4" onPauseToggle={onPauseToggle} />);
    await userEvent.click(screen.getByRole("button", { name: "Pause video" }));
    expect(onPauseToggle).toHaveBeenCalledOnce();
  });

  it("applies h-screen and full-viewport classes", () => {
    render(<Hero title="Model" data-testid="hero" />);
    expect(screen.getByTestId("hero")).toHaveClass("h-screen");
  });

  it("merges custom className", () => {
    render(<Hero title="Model" className="min-h-[800px]" data-testid="hero" />);
    expect(screen.getByTestId("hero")).toHaveClass("min-h-[800px]");
  });
});
