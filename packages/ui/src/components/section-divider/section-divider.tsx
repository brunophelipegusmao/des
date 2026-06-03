import { type HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export interface SectionDividerProps extends HTMLAttributes<HTMLHRElement> {}

export function SectionDivider({ className, ...props }: SectionDividerProps) {
  return (
    <hr
      className={cn("border-0 border-b border-charcoal w-full m-0", className)}
      {...props}
    />
  );
}
