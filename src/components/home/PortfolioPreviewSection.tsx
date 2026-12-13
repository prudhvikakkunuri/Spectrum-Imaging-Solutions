"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_ITEMS, type PortfolioItem } from "@/data/portfolio";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { PortfolioCard } from "@/components/portfolio/PortfolioCard";
import { ProjectDetailModal } from "@/components/portfolio/ProjectDetailModal";
import { Button } from "@/components/ui/button";

export function PortfolioPreviewSection() {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  return (
    <section
      aria-labelledby="selected-work-heading"
      className="bg-pure py-14 sm:py-20 md:py-28 lg:py-36 border-b border-border/70"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 space-y-10 sm:space-y-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="selected-work-heading"
            kicker="Selected Work"
            headline="PRINT OBJECTS DESIGNED TO BE HELD."
            description="Studio demonstration mockups spanning all six core categories—clearly labelled as Spectrum capability demonstrations until real client photography is supplied."
          />
          <Button asChild variant="outline" className="w-full sm:w-auto md:self-auto shrink-0">
            <Link href="/portfolio">
              Open Full Portfolio <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_ITEMS.map((item) => (
            <PortfolioCard key={item.id} item={item} onSelect={setSelectedItem} />
          ))}
        </div>
      </div>

      <ProjectDetailModal
        item={selectedItem}
        onOpenChange={(open) => {
          if (!open) setSelectedItem(null);
        }}
      />
    </section>
  );
}
