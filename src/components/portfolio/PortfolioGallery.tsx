"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategoryId,
  type PortfolioItem,
} from "@/data/portfolio";
import { PortfolioCard } from "@/components/portfolio/PortfolioCard";
import { ProjectDetailModal } from "@/components/portfolio/ProjectDetailModal";
import { RegistrationMark } from "@/components/ui/RegistrationMark";
import { cn } from "@/lib/utils";

interface PortfolioGalleryProps {
  variant?: "teaser" | "full";
}

function getGridItemClass(
  item: PortfolioItem,
  isTeaser: boolean,
  isAllCategory: boolean
): string {
  if (isTeaser) {
    return item.id === "demo-large-format-01" ? "md:col-span-2 lg:col-span-1" : "";
  }

  if (item.id === "demo-large-format-01") {
    return isAllCategory ? "md:col-span-2 md:order-6 lg:order-5" : "md:col-span-2";
  }

  if (item.id === "demo-signage-01" && isAllCategory) {
    return "md:order-5 lg:order-6";
  }

  return "";
}

export function PortfolioGallery({ variant = "full" }: PortfolioGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategoryId>("all");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [isDesktopGrid, setIsDesktopGrid] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const isTeaser = variant === "teaser";

  useEffect(() => {
    if (isTeaser || typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const syncViewport = () => setIsDesktopGrid(mediaQuery.matches);
    syncViewport();

    mediaQuery.addEventListener("change", syncViewport);
    return () => mediaQuery.removeEventListener("change", syncViewport);
  }, [isTeaser]);

  const visibleItems = isTeaser
    ? PORTFOLIO_ITEMS.filter((item) => item.featuredOnHome).slice(0, 3)
    : activeCategory === "all"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const isAllCategory = activeCategory === "all";
  const useMasonry = !isTeaser && isDesktopGrid && visibleItems.length > 1;

  return (
    <div className={isTeaser ? "" : "space-y-8 sm:space-y-10"}>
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
                    "group relative inline-flex min-h-11 sm:min-h-10 items-center justify-center overflow-hidden rounded-xs px-3 sm:px-4 py-2 font-sans text-[11px] sm:text-xs font-semibold tracking-[0.07em] sm:tracking-[0.1em] uppercase transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cmyk-cyan",
                    isSelected
                      ? "bg-ink text-pure border border-ink"
                      : "border border-border bg-pure text-ink-secondary hover:border-cmyk-cyan hover:text-ink"
                  )}
                >
                  <span className="relative z-10">{category.label}</span>
                  {isSelected ? (
                    <motion.span
                      layoutId="portfolio-active-tab"
                      aria-hidden="true"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-cmyk-cyan via-cmyk-magenta to-cmyk-yellow"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-cmyk-cyan transition-transform duration-300 group-hover:scale-x-100"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Single Studio Demonstration Archive Disclaimer */}
          <div className="rounded-xs border border-border border-l-2 border-l-cmyk-cyan bg-pure px-5 py-3.5 text-xs md:text-sm text-ink-secondary flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <span className="flex items-start sm:items-center gap-2.5">
              <RegistrationMark className="mt-0.5 sm:mt-0 h-4 w-4 text-cmyk-cyan shrink-0" />
              <span>
                <strong className="font-semibold text-ink">Studio Demonstration Archive:</strong>{" "}
                All pieces shown below are original Spectrum demonstration mockups illustrating
                layout, paper stock, and finishing capabilities.
              </span>
            </span>
            <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              {visibleItems.length} {visibleItems.length === 1 ? "Spec" : "Specs"} Shown
            </span>
          </div>
        </>
      ) : null}

      {/* Varied / Masonry CSS Grid */}
      <div
        className={cn(
          "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-flow-dense",
          isTeaser
            ? "gap-5 sm:gap-7"
            : useMasonry
              ? "gap-x-6 gap-y-6 md:gap-y-0 md:auto-rows-[8px]"
              : "gap-6"
        )}
      >
        <AnimatePresence mode="popLayout">
          {visibleItems.map((item) => (
            <PortfolioCard
              key={item.id}
              item={item}
              onSelect={setSelectedItem}
              isTeaser={isTeaser}
              enableMasonry={useMasonry}
              className={getGridItemClass(item, isTeaser, isAllCategory)}
            />
          ))}
        </AnimatePresence>
      </div>

      <ProjectDetailModal
        item={selectedItem}
        onOpenChange={(open) => {
          if (!open) setSelectedItem(null);
        }}
      />
    </div>
  );
}
