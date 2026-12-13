"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioItem } from "@/data/portfolio";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProjectDetailModalProps {
  item: PortfolioItem | null;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDetailModal({ item, onOpenChange }: ProjectDetailModalProps) {
  return (
    <Dialog open={Boolean(item)} onOpenChange={onOpenChange}>
      <DialogContent>
        {item ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
            <div className="md:col-span-7 relative aspect-[4/3] overflow-hidden rounded-xs border border-border bg-muted min-w-0">
              <Image
                src={item.image}
                alt={item.imageAlt}
                width={1200}
                height={900}
                sizes="(min-width: 768px) 52vw, 92vw"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="md:col-span-5 space-y-4 md:pr-8 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="red">{item.categoryLabel}</Badge>
                <Badge variant="verify">{item.badgeText}</Badge>
              </div>

              <DialogTitle className="text-xl sm:text-2xl">{item.title}</DialogTitle>
              <DialogDescription>{item.description}</DialogDescription>

              <div className="space-y-2 pt-2 border-t border-border">
                <p className="font-display text-xs font-bold tracking-[0.18em] uppercase text-ink-muted">
                  Print Specification Notes
                </p>
                <ul className="space-y-1.5 text-sm text-ink-secondary">
                  {item.printSpecs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-print-cyan"
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-ink-muted italic">
                Note: Studio demonstration mockup illustrating Spectrum finish &amp; layout
                capabilities until real client photography is supplied.
              </p>

              <div className="pt-1">
                <Button asChild className="w-full">
                  <Link href={`/contact?service=${encodeURIComponent(item.categoryLabel)}`}>
                    Request Similar Print Quote
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
