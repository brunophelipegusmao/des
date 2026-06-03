import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center uppercase font-lambo tracking-[0.16px] transition-colors duration-150 cursor-pointer select-none rounded-none border-0 outline-none",
  {
    variants: {
      variant: {
        gold: "bg-lamborghini-gold text-absolute-black hover:bg-dark-gold",
        ghost:
          "bg-transparent text-white border border-white/50 hover:bg-teal-action/70 hover:border-transparent focus-visible:border-absolute-black focus-visible:outline-2 focus-visible:outline-absolute-black",
        white: "bg-white text-charcoal hover:bg-smoke",
        black: "bg-absolute-black text-white hover:bg-charcoal",
        gray: "bg-steel text-charcoal hover:bg-steel/90",
      },
      size: {
        lg: "px-6 py-4 text-body-ui",
        md: "px-4 py-3 text-btn-sm",
        sm: "px-3 py-2 text-[13px] leading-[1.2] tracking-[0.13px]",
      },
    },
    defaultVariants: {
      variant: "gold",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);

Button.displayName = "Button";
