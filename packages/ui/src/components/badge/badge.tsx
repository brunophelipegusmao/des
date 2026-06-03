import { type HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {}

export function Badge({ className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block bg-steel text-white text-micro uppercase tracking-[0.225px] leading-none px-2 py-1 rounded-[2px] font-lambo",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
