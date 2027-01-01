import React from "react";
import { CmykCluster } from "@/components/ui/RegistrationMark";
import { MisregisteredHeadline } from "@/components/ui/MisregisteredHeadline";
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
        "space-y-3.5 sm:space-y-4 text-ink",
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-4xl",
        className
      )}
    >
      {kicker ? (
        <div
          className={cn(
            "inline-flex items-center gap-2.5 eyebrow-label text-xs sm:text-sm",
            align === "center" && "justify-center"
          )}
        >
          <CmykCluster />
          <span>{kicker}</span>
        </div>
      ) : null}

      <h2
        id={id}
        className={cn(
          "section-headline text-[1.75rem] sm:text-4xl md:text-5xl lg:text-6xl break-words",
          headlineClassName
        )}
      >
        <MisregisteredHeadline block>{headline}</MisregisteredHeadline>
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
