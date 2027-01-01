import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { PortfolioGallery } from "@/components/portfolio/PortfolioGallery";
import { Button } from "@/components/ui/button";
import { RegistrationMark } from "@/components/ui/RegistrationMark";
import { PORTFOLIO_ITEMS } from "@/data/portfolio";

export function PortfolioSection() {
  return (
    <section
      aria-labelledby="selected-work-heading"
      className="field-tint-magenta py-14 sm:py-20 md:py-28 lg:py-32 border-b border-border/70"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 space-y-10 sm:space-y-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="selected-work-heading"
            kicker="Selected Work"
            headline="PRINT OBJECTS DESIGNED TO BE HELD."
            description="A curated preview across brochures, books, packaging, stationery, wide-format banners, and signage."
          />
          <Button asChild variant="outline" className="w-full sm:w-auto md:self-auto shrink-0">
            <Link href="/portfolio">
              View Full Portfolio ({PORTFOLIO_ITEMS.length}){" "}
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <PortfolioGallery variant="teaser" />

        <p className="flex items-start sm:items-center gap-2 text-xs text-ink-muted">
          <RegistrationMark className="mt-0.5 sm:mt-0 h-3.5 w-3.5 shrink-0 text-cmyk-cyan" />
          <span>
            <strong className="font-semibold text-ink-secondary">
              Studio Demonstration Archive:
            </strong>{" "}
            Original Spectrum demonstration mockups illustrating paper stocks, bindings, and
            finishing capabilities.
          </span>
        </p>
      </div>
    </section>
  );
}
