import { type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";

export interface NavigationProps extends HTMLAttributes<HTMLElement> {
  logo: ReactNode;
  onMenuClick?: () => void;
  onSearchClick?: () => void;
  onBookmarkClick?: () => void;
  menuLabel?: string;
}

function HamburgerIcon() {
  return (
    <svg
      width="20"
      height="14"
      viewBox="0 0 20 14"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <line x1="0" y1="1" x2="20" y2="1" stroke="white" strokeWidth="2" />
      <line x1="0" y1="7" x2="20" y2="7" stroke="white" strokeWidth="2" />
      <line x1="0" y1="13" x2="20" y2="13" stroke="white" strokeWidth="2" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="8.5" cy="8.5" r="6.5" stroke="white" strokeWidth="2" />
      <line x1="13.5" y1="13.5" x2="19" y2="19" stroke="white" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

function BookmarkIcon() {
  return (
    <svg
      width="16"
      height="20"
      viewBox="0 0 16 20"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1 1H15V19L8 14L1 19V1Z"
        stroke="white"
        strokeWidth="2"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function Navigation({
  logo,
  onMenuClick,
  onSearchClick,
  onBookmarkClick,
  menuLabel = "MENU",
  className,
  ...props
}: NavigationProps) {
  return (
    <nav
      aria-label="Main navigation"
      className={cn(
        "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-transparent",
        className,
      )}
      {...props}
    >
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Open menu"
        className="flex items-center gap-2 text-white bg-transparent border-0 cursor-pointer p-0 group"
      >
        <HamburgerIcon />
        <span className="text-btn-sm font-lambo uppercase tracking-btn text-white leading-none">
          {menuLabel}
        </span>
      </button>

      <div className="absolute left-1/2 -translate-x-1/2">{logo}</div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onSearchClick}
          aria-label="Open search"
          className="flex items-center justify-center text-white bg-transparent border-0 cursor-pointer p-0"
        >
          <SearchIcon />
        </button>
        <button
          type="button"
          onClick={onBookmarkClick}
          aria-label="Open bookmarks"
          className="flex items-center justify-center text-white bg-transparent border-0 cursor-pointer p-0"
        >
          <BookmarkIcon />
        </button>
      </div>
    </nav>
  );
}
