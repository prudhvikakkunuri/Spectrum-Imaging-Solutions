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
import { RegistrationMark } from "@/components/ui/RegistrationMark";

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
            <div className="md:col-span-6 relative aspect-[4/3] overflow-hidden rounded-xs border border-border bg-muted min-w-0">
              <Image
                src={item.image}
                alt={item.imageAlt}
                width={item.width}
                height={item.height}
                sizes="(min-width: 768px) 52vw, 92vw"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="md:col-span-6 space-y-4 min-w-0">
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
                      <RegistrationMark className="mt-0.5 h-3.5 w-3.5 text-cmyk-cyan" />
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
                <Button asChild className="w-full whitespace-normal h-auto py-3">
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
