"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { SOLUTION_COMPARISONS } from "@/data/social-proof";
import { GOOGLE_REVIEWS_SUMMARY } from "@/data/reviews";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { CmykCluster, RegistrationMark } from "@/components/ui/RegistrationMark";
import { Button } from "@/components/ui/button";
import { revealElementsOnScroll } from "@/lib/motion";
import { cn } from "@/lib/utils";

const ACCENT_STYLES = {
  cyan: {
    bar: "bg-cmyk-cyan",
    text: "text-[#006d9e]",
    badge: "bg-cmyk-cyan/10 text-[#006d9e]",
  },
  red: {
    bar: "bg-print-red",
    text: "text-[#c42b1e]",
    badge: "bg-print-red/10 text-[#c42b1e]",
  },
  yellow: {
    bar: "bg-cmyk-yellow",
    text: "text-ink",
    badge: "bg-cmyk-yellow/25 text-ink",
  },
  green: {
    bar: "bg-print-green",
    text: "text-[#136d4e]",
    badge: "bg-print-green/12 text-[#136d4e]",
  },
} as const;

export function SolutionValidationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      revealElementsOnScroll(".solution-reveal", sectionRef.current, {
        y: 22,
        staggerDelay: 0.08,
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="solution-validation"
      ref={sectionRef}
      aria-labelledby="solution-heading"
      className="relative bg-paper py-14 sm:py-20 md:py-28 lg:py-32 border-b border-border/70"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 space-y-12 sm:space-y-16">
        {/* Top Row: Unified Positioning + Studio Photograph */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6 space-y-6 solution-reveal min-w-0">
            <SectionHeading
              id="solution-heading"
              kicker="The Spectrum Solution"
              headline="ONE ROOF. CALIBRATED FROM ARTWORK TO FINISH."
              headlineClassName="text-[1.75rem] sm:text-4xl md:text-5xl lg:text-[3.2rem]"
            />

            <div className="space-y-4 text-sm sm:text-base md:text-lg leading-relaxed text-ink-secondary max-w-[58ch]">
              <p>{BUSINESS_INFO.positioning}</p>
              <p>
                As <strong className="font-semibold text-ink">{BUSINESS_INFO.brandDescriptor}</strong>{" "}
                at Spectrum House in {BUSINESS_INFO.location.displayShort}, we unite creative layout,
                CMYK pre-press, offset, digital, large-format, packaging, signage, and finishing so
                your brand looks identical across every surface.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <Button asChild variant="primary" className="w-full sm:w-auto">
                <Link href="/contact">
                  Start Your Print Project{" "}
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full sm:w-auto">
                <Link href="/about">
                  About Spectrum House{" "}
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 solution-reveal min-w-0">
            <div className="relative p-3 md:p-4 bg-pure border border-border/90 card-shadow">
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-ink"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-print-red"
              />

              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src="/assets/machinery/studio-finishing-press-v3.webp"
                  alt="Print specialists inspecting die-cut packaging cartons, open bound catalogues, CMYK proof sheets, and swatch decks at Spectrum House finishing bench"
                  width={1200}
                  height={900}
                  loading="eager"
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] sm:tracking-[0.16em] uppercase text-ink-muted px-1">
                <span className="inline-flex items-center gap-2">
                  <RegistrationMark className="h-3 w-3 text-ink-muted" />
                  <span>FINISHING &amp; PROOFING BENCH &middot; HYDERABAD</span>
                </span>
                <CmykCluster />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Problem → Solution & Validation Matrix */}
        <div className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-border/80 pb-4">
            <div className="space-y-1">
              <p className="font-serif italic text-sm font-medium text-ink-secondary">
                How We Fix Each Gap &amp; Back It Up
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-ink">
                SOLUTION &amp; CLIENT VALIDATION
              </h3>
            </div>
            <a
              href={GOOGLE_REVIEWS_SUMMARY.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary hover:text-print-red"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {GOOGLE_REVIEWS_SUMMARY.ratingValue}/5 Google Rating ({GOOGLE_REVIEWS_SUMMARY.reviewCount} reviews)
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {SOLUTION_COMPARISONS.map((row) => {
              const style = ACCENT_STYLES[row.accent];
              return (
                <article
                  key={row.code}
                  className="solution-reveal relative flex flex-col justify-between overflow-hidden rounded-xs border border-border bg-pure card-shadow min-w-0"
                >
                  <div aria-hidden="true" className={cn("h-1 w-full", style.bar)} />

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 md:p-7 gap-5">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em]",
                            style.badge
                          )}
                        >
                          <span>Fixes: {row.problemLabel}</span>
                        </span>
                        <span className="font-display text-xs font-extrabold tracking-[0.2em] text-ink-muted tabular-nums">
                          {row.code}
                        </span>
                      </div>

                      <h4 className="font-display text-xl font-extrabold tracking-tight text-ink">
                        {row.solutionTitle}
                      </h4>

                      <p className="text-sm leading-relaxed text-ink-secondary">
                        {row.solutionDescription}
                      </p>
                    </div>

                    <div className="flex items-start gap-2.5 rounded-xs border border-border/80 bg-paper px-3.5 py-3">
                      <CheckCircle2
                        className={cn("mt-0.5 h-4 w-4 shrink-0", style.text)}
                        aria-hidden="true"
                      />
                      <p className="text-xs leading-relaxed text-ink-secondary">
                        <strong className="font-semibold text-ink">Validation: </strong>
                        {row.validationCue}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
