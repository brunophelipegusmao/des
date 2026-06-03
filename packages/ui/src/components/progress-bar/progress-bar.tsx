import { type HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
}

export function ProgressBar({ value, className, ...props }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("w-full h-px bg-white/20", className)}
      {...props}
    >
      <div
        className="h-full bg-white transition-all duration-300"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
