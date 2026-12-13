"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_GROUPS } from "@/data/services";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Button } from "@/components/ui/button";
import { revealElementsOnScroll } from "@/lib/motion";
import { cn } from "@/lib/utils";

const ACCENT_MAP = {
  red: { bar: "bg-print-red", badge: "text-[#c42b1e]", borderHover: "hover:border-print-red/50" },
  cyan: { bar: "bg-print-cyan", badge: "text-[#006d9e]", borderHover: "hover:border-print-cyan/50" },
  yellow: {
    bar: "bg-print-yellow",
    badge: "text-ink",
    borderHover: "hover:border-print-yellow/70",
  },
  green: {
    bar: "bg-print-green",
    badge: "text-[#136d4e]",
    borderHover: "hover:border-print-green/50",
  },
};

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      revealElementsOnScroll(".service-group-card", sectionRef.current, {
        y: 26,
        staggerDelay: 0.08,
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="bg-pure py-14 sm:py-20 md:py-28 lg:py-36 border-b border-border/70"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 space-y-10 sm:space-y-14">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="services-heading"
            kicker="Studio Capabilities"
            headline="FOUR PILLARS OF PRINT &amp; VISUAL CRAFT."
            description="Every discipline connected in-house—from concept and pre-press calibration to press production, packaging, signage, and finishing."
          />
          <Button asChild variant="outline" className="w-full sm:w-auto md:self-auto shrink-0">
            <Link href="/services">
              View All Services <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
          {SERVICE_GROUPS.map((group) => {
            const accent = ACCENT_MAP[group.accentColor];
            return (
              <article
                key={group.id}
                className={cn(
                  "service-group-card group relative flex flex-col justify-between overflow-hidden rounded-xs border border-border bg-paper transition-all duration-300 hover:-translate-y-1 card-shadow min-w-0",
                  accent.borderHover
                )}
              >
                <div className={cn("h-1 w-full", accent.bar)} aria-hidden="true" />

                <div className="p-5 sm:p-6 md:p-8 space-y-5 sm:space-y-6 flex-1 flex flex-col justify-between min-w-0">
                  <div className="space-y-3 sm:space-y-4 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "font-display text-[11px] sm:text-xs font-extrabold tracking-[0.16em] sm:tracking-[0.22em] uppercase tabular-nums",
                          accent.badge
                        )}
                      >
                        {group.code} &mdash; STUDIO GROUP
                      </span>
                      <Link
                        href={`/services#${group.id}`}
                        aria-label={`Explore ${group.title}`}
                        className="inline-flex h-11 w-11 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-border bg-pure text-ink transition-colors group-hover:bg-ink group-hover:text-pure"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-ink break-words">
                      {group.title}
                    </h3>

                    <p className="text-sm md:text-base leading-relaxed text-ink-secondary">
                      {group.tagline}
                    </p>
                  </div>

                  <div className="space-y-5">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xs border border-border/80 bg-pure">
                      <Image
                        src={group.image}
                        alt={group.imageAlt}
                        width={1200}
                        height={750}
                        loading="eager"
                        sizes="(min-width: 768px) 44vw, 100vw"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>

                    <ul className="flex flex-wrap gap-2 pt-1">
                      {group.services.map((svc) => (
                        <li key={svc.id}>
                          <Link
                            href={`/services/${svc.id}`}
                            className="inline-flex min-h-11 sm:min-h-8 items-center rounded-full border border-border bg-pure px-4 sm:px-3.5 py-2 sm:py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-pure"
                          >
                            {svc.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
