import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Navigation } from "./navigation";

const logo = <span>BULL LOGO</span>;

describe("Navigation", () => {
  it("renders the menu button with label", () => {
    render(<Navigation logo={logo} />);
    expect(screen.getByRole("button", { name: "Open menu" })).toBeInTheDocument();
    expect(screen.getByText("MENU")).toBeInTheDocument();
  });

  it("renders custom menuLabel", () => {
    render(<Navigation logo={logo} menuLabel="NAV" />);
    expect(screen.getByText("NAV")).toBeInTheDocument();
  });

  it("renders the logo slot", () => {
    render(<Navigation logo={logo} />);
    expect(screen.getByText("BULL LOGO")).toBeInTheDocument();
  });

  it("renders search button", () => {
    render(<Navigation logo={logo} />);
    expect(screen.getByRole("button", { name: "Open search" })).toBeInTheDocument();
  });

  it("renders bookmark button", () => {
    render(<Navigation logo={logo} />);
    expect(screen.getByRole("button", { name: "Open bookmarks" })).toBeInTheDocument();
  });

  it("calls onMenuClick when menu button is clicked", async () => {
    const onMenuClick = vi.fn();
    render(<Navigation logo={logo} onMenuClick={onMenuClick} />);
    await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(onMenuClick).toHaveBeenCalledOnce();
  });

  it("calls onSearchClick when search button is clicked", async () => {
    const onSearchClick = vi.fn();
    render(<Navigation logo={logo} onSearchClick={onSearchClick} />);
    await userEvent.click(screen.getByRole("button", { name: "Open search" }));
    expect(onSearchClick).toHaveBeenCalledOnce();
  });

  it("calls onBookmarkClick when bookmark button is clicked", async () => {
    const onBookmarkClick = vi.fn();
    render(<Navigation logo={logo} onBookmarkClick={onBookmarkClick} />);
    await userEvent.click(screen.getByRole("button", { name: "Open bookmarks" }));
    expect(onBookmarkClick).toHaveBeenCalledOnce();
  });

  it("is fixed positioned and transparent", () => {
    render(<Navigation logo={logo} data-testid="nav" />);
    const nav = screen.getByTestId("nav");
    expect(nav).toHaveClass("fixed");
    expect(nav).toHaveClass("bg-transparent");
  });

  it("merges custom className", () => {
    render(<Navigation logo={logo} className="border-b" data-testid="nav" />);
    expect(screen.getByTestId("nav")).toHaveClass("border-b");
  });
});
