import { type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
}

export function ButtonGroup({
  orientation = "horizontal",
  className,
  children,
  ...props
}: ButtonGroupProps) {
  return (
    <div
      role="group"
      className={cn(
        "flex",
        orientation === "horizontal"
          ? "[&>*:not(:first-child)]:border-l-0 [&>*]:rounded-none"
          : "flex-col [&>*:not(:first-child)]:border-t-0 [&>*]:rounded-none",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
