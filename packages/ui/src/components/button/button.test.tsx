import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";

describe("Button", () => {
  it("renders children", () => {
    render(<Button>Discover More</Button>);
    expect(screen.getByRole("button", { name: "Discover More" })).toBeInTheDocument();
  });

  it("applies gold variant classes by default", () => {
    render(<Button>CTA</Button>);
    const btn = screen.getByRole("button");
    expect(btn).toHaveClass("bg-lamborghini-gold");
    expect(btn).toHaveClass("text-absolute-black");
  });

  it("applies ghost variant classes", () => {
    render(<Button variant="ghost">Secondary</Button>);
    const btn = screen.getByRole("button");
    expect(btn).toHaveClass("bg-transparent");
    expect(btn).toHaveClass("text-white");
    expect(btn).toHaveClass("border");
  });

  it("applies white variant classes", () => {
    render(<Button variant="white">White</Button>);
    expect(screen.getByRole("button")).toHaveClass("bg-white", "text-charcoal");
  });

  it("applies black variant classes", () => {
    render(<Button variant="black">Black</Button>);
    expect(screen.getByRole("button")).toHaveClass("bg-absolute-black", "text-white");
  });

  it("applies gray variant classes", () => {
    render(<Button variant="gray">Gray</Button>);
    expect(screen.getByRole("button")).toHaveClass("bg-steel", "text-charcoal");
  });

  it("applies lg size classes", () => {
    render(<Button size="lg">Large</Button>);
    expect(screen.getByRole("button")).toHaveClass("px-6", "py-4", "text-body-ui");
  });

  it("applies sm size classes", () => {
    render(<Button size="sm">Small</Button>);
    expect(screen.getByRole("button")).toHaveClass("px-3", "py-2");
  });

  it("always has rounded-none class", () => {
    render(<Button>Sharp</Button>);
    expect(screen.getByRole("button")).toHaveClass("rounded-none");
  });

  it("always has uppercase class", () => {
    render(<Button>Text</Button>);
    expect(screen.getByRole("button")).toHaveClass("uppercase");
  });

  it("merges custom className", () => {
    render(<Button className="mt-4">Custom</Button>);
    expect(screen.getByRole("button")).toHaveClass("mt-4");
  });

  it("calls onClick when clicked", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click Me</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("forwards disabled prop", () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("forwards ref", () => {
    const ref = { current: null } as React.RefObject<HTMLButtonElement>;
    render(<Button ref={ref}>Ref</Button>);
    expect(ref.current).not.toBeNull();
  });
});
