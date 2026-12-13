"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Eye } from "lucide-react";
import type { PortfolioItem } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";

interface PortfolioCardProps {
  item: PortfolioItem;
  onSelect: (item: PortfolioItem) => void;
}

export function PortfolioCard({ item, onSelect }: PortfolioCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="group relative flex flex-col overflow-hidden rounded-xs border border-border bg-pure card-shadow transition-shadow hover:shadow-xl"
    >
      <button
        type="button"
        onClick={() => onSelect(item)}
        className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-print-cyan cursor-pointer flex-1 flex flex-col"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
          <Image
            src={item.image}
            alt={item.imageAlt}
            width={1200}
            height={900}
            loading="eager"
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />

          <div className="absolute top-3 left-3">
            <Badge variant="mockup">{item.badgeText}</Badge>
          </div>

          <div className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/15 flex items-end justify-end p-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-pure px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] uppercase text-ink opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 shadow-md">
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              Inspect Spec
            </span>
          </div>
        </div>

        <div className="p-5 md:p-6 space-y-2 flex-1 flex flex-col justify-between">
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-print-red">
              {item.categoryLabel}
            </p>
            <h3 className="font-display text-lg md:text-xl font-bold tracking-tight text-ink">
              {item.title}
            </h3>
          </div>
          <p className="text-sm text-ink-secondary line-clamp-2 pt-1">{item.description}</p>
        </div>
      </button>
    </motion.article>
  );
}
