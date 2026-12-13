"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS, type PortfolioCategoryId, type PortfolioItem } from "@/data/portfolio";
import { PortfolioCard } from "@/components/portfolio/PortfolioCard";
import { ProjectDetailModal } from "@/components/portfolio/ProjectDetailModal";
import { cn } from "@/lib/utils";

interface PortfolioGalleryProps {
  variant?: "teaser" | "full";
}

export function PortfolioGallery({ variant = "full" }: PortfolioGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategoryId>("all");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const isTeaser = variant === "teaser";

  const visibleItems = isTeaser
    ? PORTFOLIO_ITEMS.filter((item) => item.featuredOnHome).slice(0, 3)
    : activeCategory === "all"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className={isTeaser ? "" : "space-y-10"}>
      {!isTeaser ? (
        <>
          {/* Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="flex flex-wrap items-center gap-2 sm:gap-2.5 pb-4 border-b border-border"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={cn(
                    "relative rounded-full px-3.5 sm:px-4 py-1.5 sm:py-2 font-sans text-[11px] sm:text-xs font-semibold tracking-[0.08em] sm:tracking-[0.1em] uppercase transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cmyk-cyan",
                    isSelected
                      ? "bg-ink text-pure border border-ink border-b-2 border-b-cmyk-magenta"
                      : "border border-border bg-pure text-ink-secondary hover:border-cmyk-cyan hover:text-ink"
                  )}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Transparent Mockup Disclaimer */}
          <div className="rounded-xs border border-border bg-pure px-5 py-3.5 text-xs md:text-sm text-ink-secondary flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <span>
              <strong className="font-semibold text-ink">Studio Demonstration Archive:</strong> All
              pieces shown below are original Spectrum demonstration mockups illustrating layout,
              paper stock, and finishing capabilities.
            </span>
            <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              {visibleItems.length} {visibleItems.length === 1 ? "Spec" : "Specs"} Shown
            </span>
          </div>
        </>
      ) : null}

      {/* Grid */}
      <motion.div layout={!isTeaser} className="grid grid-cols-1 gap-5 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visibleItems.map((item) => (
            <PortfolioCard key={item.id} item={item} onSelect={setSelectedItem} />
          ))}
        </AnimatePresence>
      </motion.div>

      <ProjectDetailModal
        item={selectedItem}
        onOpenChange={(open) => {
          if (!open) setSelectedItem(null);
        }}
      />
    </div>
  );
}
