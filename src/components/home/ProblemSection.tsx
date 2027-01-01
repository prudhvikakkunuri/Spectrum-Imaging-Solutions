"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { AlertCircle, Clock, EyeOff, Layers, Palette } from "lucide-react";
import { PRINT_PROBLEMS, type PrintProblem } from "@/data/social-proof";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { RegistrationMark } from "@/components/ui/RegistrationMark";
import { revealElementsOnScroll } from "@/lib/motion";

const PROBLEM_ICON_MAP: Record<PrintProblem["icon"], React.ComponentType<{ className?: string }>> = {
  palette: Palette,
  layers: Layers,
  clock: Clock,
  eyeOff: EyeOff,
};

export function ProblemSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      revealElementsOnScroll(".problem-card", sectionRef.current, {
        y: 22,
        staggerDelay: 0.08,
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="print-challenges"
      ref={sectionRef}
      aria-labelledby="problem-heading"
      className="relative bg-pure py-14 sm:py-20 md:py-28 lg:py-32 border-b border-border/70"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Editorial Framing */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-6">
            <SectionHeading
              id="problem-heading"
              kicker="The Print Gap"
              headline="WHY PRINT PROJECTS BREAK DOWN BEFORE PRESS."
              headlineClassName="text-[1.75rem] sm:text-4xl md:text-5xl lg:text-[3.1rem]"
              description="Most print disappointments don't happen on the press—they happen in the handoff between design files, uncalibrated shops, and separate finishing vendors."
            />

            <div className="rounded-xs border border-border bg-paper p-5 space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-print-red">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Common Cost of Fragmentation</span>
              </div>
              <p className="text-sm leading-relaxed text-ink-secondary">
                Reprints, delayed launches, and mismatched brand colours cost far more than setting
                pre-press, print, and finishing up cleanly under one roof from the start.
              </p>
            </div>
          </div>

          {/* Right 2x2 Pain Point Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {PRINT_PROBLEMS.map((problem) => {
              const Icon = PROBLEM_ICON_MAP[problem.icon];
              return (
                <article
                  key={problem.code}
                  className="problem-card relative flex flex-col justify-between overflow-hidden rounded-xs border border-border bg-paper p-5 sm:p-6 md:p-7 card-shadow min-w-0"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-pure text-ink">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-display text-xs font-extrabold tracking-[0.2em] text-ink-muted tabular-nums">
                        <RegistrationMark className="h-3 w-3 text-print-red" />
                        {problem.code}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-ink">
                        {problem.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-secondary">
                        {problem.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-3.5 border-t border-border/80">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-print-red">
                      Result: {problem.impact}
                    </p>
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
