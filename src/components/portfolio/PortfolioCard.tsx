"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Eye } from "lucide-react";
import type { PortfolioItem } from "@/data/portfolio";
import { RegistrationMark } from "@/components/ui/RegistrationMark";
import { cn } from "@/lib/utils";

const MASONRY_ROW_UNIT_PX = 8;
const MASONRY_ROW_GAP_PX = 24;

interface PortfolioCardProps {
  item: PortfolioItem;
  onSelect: (item: PortfolioItem) => void;
  isTeaser?: boolean;
  enableMasonry?: boolean;
  className?: string;
}

export function PortfolioCard({
  item,
  onSelect,
  isTeaser = false,
  enableMasonry = false,
  className,
}: PortfolioCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rowSpan, setRowSpan] = useState<number | undefined>(undefined);
  const shouldReduceMotion = useReducedMotion();
  const isLargeFormat = item.category === "large-format";

  useLayoutEffect(() => {
    if (!enableMasonry) return;
    const el = cardRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      const height = el.offsetHeight;
      if (height <= 0) return;
      const nextSpan = Math.ceil((height + MASONRY_ROW_GAP_PX) / MASONRY_ROW_UNIT_PX);
      setRowSpan((prev) => (prev === nextSpan ? prev : nextSpan));
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, [enableMasonry, item.aspectClass]);

  const sizes =
    !isTeaser && isLargeFormat
      ? "(min-width: 1024px) 62vw, (min-width: 768px) 92vw, 100vw"
      : isTeaser && isLargeFormat
        ? "(min-width: 1024px) 30vw, (min-width: 768px) 92vw, 100vw"
        : "(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw";

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.26, ease: "easeOut" }}
      style={enableMasonry && rowSpan ? { gridRowEnd: `span ${rowSpan}` } : undefined}
      className={cn(
        enableMasonry ? "md:pb-6" : isTeaser ? "h-full" : "",
        className
      )}
    >
      <div
        ref={cardRef}
        className={cn(
          "group relative flex flex-col overflow-hidden rounded-xs border border-border bg-pure card-shadow transition-shadow hover:shadow-xl focus-within:shadow-xl",
          isTeaser && "h-full"
        )}
      >
        <button
          type="button"
          onClick={() => onSelect(item)}
          className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cmyk-cyan focus-visible:ring-inset cursor-pointer flex-1 flex flex-col"
        >
          <div className={cn("relative w-full overflow-hidden bg-muted", item.aspectClass)}>
            <Image
              src={item.image}
              alt={item.imageAlt}
              width={item.width}
              height={item.height}
              loading="eager"
              sizes={sizes}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] group-focus-within:scale-[1.04]"
            />

            {/* Readable contrast scrim on hover/focus-within, subtle top edge on touchscreens */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-transparent transition-opacity duration-300 max-md:opacity-90 [@media(hover:none)]:opacity-90 md:opacity-0 md:bg-gradient-to-t md:from-ink/70 md:via-ink/15 md:to-ink/45 group-hover:opacity-100 group-focus-within:opacity-100"
            />

            {/* Category overlay badge revealed on image hover/focus-within (subtle on touchscreens) */}
            <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-pure/20 bg-ink/85 px-3 py-1 font-sans text-[10px] sm:text-[11px] font-semibold tracking-[0.1em] uppercase text-pure backdrop-blur-sm shadow-sm transition-all duration-300 opacity-0 -translate-y-1 max-md:opacity-95 max-md:translate-y-0 [@media(hover:none)]:opacity-95 [@media(hover:none)]:translate-y-0 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0">
                <RegistrationMark className="h-3 w-3 text-cmyk-cyan" />
                {item.categoryLabel}
              </span>
            </div>

            {/* Inspect spec CTA pill */}
            <div className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-end">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-pure px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] uppercase text-ink opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 shadow-md">
                <Eye className="h-3.5 w-3.5 text-cmyk-magenta" aria-hidden="true" />
                Inspect Spec
              </span>
            </div>
          </div>

          <div className="p-5 md:p-6 space-y-2.5 flex-1 flex flex-col">
            <h3 className="font-display text-lg md:text-xl font-bold tracking-tight text-ink">
              {item.title}
            </h3>
            <p className="text-sm text-ink-secondary line-clamp-2">{item.description}</p>
          </div>
        </button>
      </div>
    </motion.article>
  );
}
