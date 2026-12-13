import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 max-w-full whitespace-normal break-words rounded-2xl sm:rounded-full px-3 py-1 font-sans text-[11px] font-semibold tracking-[0.08em] sm:tracking-[0.1em] uppercase leading-snug transition-colors",
  {
    variants: {
      variant: {
        default: "bg-muted text-ink-secondary border border-border",
        dark: "bg-ink text-pure",
        mockup: "bg-pure/95 text-ink border border-ink/15 backdrop-blur-sm",
        verify: "bg-print-yellow/20 text-ink border border-print-yellow/60",
        red: "bg-print-red/10 text-print-red border border-print-red/25",
        cyan: "bg-print-cyan/10 text-print-cyan border border-print-cyan/25",
        green: "bg-print-green/10 text-print-green border border-print-green/25",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
