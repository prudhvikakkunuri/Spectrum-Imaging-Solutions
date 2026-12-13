import React from "react";
import { cn } from "@/lib/utils";

interface CmykClusterProps {
  className?: string;
}

/**
 * Tight 2x2 CMYK separation dot cluster used before editorial eyebrow labels.
 */
export function CmykCluster({ className }: CmykClusterProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-grid grid-cols-2 gap-[2px] shrink-0 align-middle",
        className
      )}
    >
      <span className="h-[5px] w-[5px] rounded-full bg-cmyk-cyan" />
      <span className="h-[5px] w-[5px] rounded-full bg-cmyk-magenta" />
      <span className="h-[5px] w-[5px] rounded-full bg-cmyk-yellow" />
      <span className="h-[5px] w-[5px] rounded-full bg-cmyk-key" />
    </span>
  );
}

interface RegistrationMarkProps {
  className?: string;
}

/**
 * Printer's optical registration crosshair mark used for technical spec bullets and corner accents.
 */
export function RegistrationMark({ className }: RegistrationMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={cn("h-3.5 w-3.5 shrink-0", className)}
    >
      <circle cx="8" cy="8" r="4.25" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M8 1v14M1 8h14"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="8" cy="8" r="1.2" fill="currentColor" />
    </svg>
  );
}
