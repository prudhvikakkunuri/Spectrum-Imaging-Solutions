import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 max-w-full whitespace-normal sm:whitespace-nowrap text-center font-display text-xs font-bold tracking-[0.12em] sm:tracking-[0.14em] uppercase leading-snug transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-print-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "rounded-full bg-[#c30f6e] text-white shadow-[4px_4px_0_#171717] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#171717] active:translate-y-0.5 active:shadow-[1px_1px_0_#171717]",
        secondary:
          "rounded-full border border-ink/25 bg-pure text-ink hover:border-ink hover:bg-muted/70",
        outline:
          "rounded-full border border-ink bg-transparent text-ink hover:bg-ink hover:text-pure",
        ghost: "rounded-full text-ink hover:bg-muted",
        accent:
          "rounded-full bg-[#ffc61a] text-[#171717] shadow-[4px_4px_0_#00aeef] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#00aeef]",
      },
      size: {
        default: "min-h-11 px-5 sm:px-6 py-2.5",
        sm: "min-h-11 sm:min-h-9 px-4 py-2 text-[11px]",
        lg: "min-h-12 sm:min-h-13 px-6 sm:px-8 py-3 text-xs",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
