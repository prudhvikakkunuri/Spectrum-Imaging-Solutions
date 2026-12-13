import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  kicker?: string;
  headline: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  headlineClassName?: string;
}

export function SectionHeading({
  id,
  kicker,
  headline,
  description,
  align = "left",
  className,
  headlineClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-4xl",
        className
      )}
    >
      {kicker ? (
        <div
          className={cn(
            "inline-flex items-center gap-2.5 font-sans text-xs font-semibold tracking-[0.2em] uppercase text-ink-muted",
            align === "center" && "justify-center"
          )}
        >
          <span className="inline-flex gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-print-cyan" />
            <span className="h-1.5 w-1.5 rounded-full bg-print-red" />
            <span className="h-1.5 w-1.5 rounded-full bg-print-yellow" />
            <span className="h-1.5 w-1.5 rounded-full bg-print-green" />
          </span>
          <span>{kicker}</span>
        </div>
      ) : null}

      <h2
        id={id}
        className={cn(
          "font-display text-[1.75rem] sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] leading-[1.04] text-ink break-words",
          headlineClassName
        )}
      >
        {headline}
      </h2>

      {description ? (
        <p
          className={cn(
            "text-base md:text-lg leading-relaxed text-ink-secondary max-w-[60ch]",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
