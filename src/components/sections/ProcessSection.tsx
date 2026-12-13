"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTION_PROCESS } from "@/data/process";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Button } from "@/components/ui/button";
import { prefersReducedMotion } from "@/lib/webgl";
import { revealElementsOnScroll } from "@/lib/motion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ProcessSectionProps {
  variant?: "teaser" | "full";
  surface?: "paper" | "pure";
  id?: string;
}

export function ProcessSection({
  variant = "full",
  surface = "paper",
  id = "process-workflow",
}: ProcessSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isTeaser = variant === "teaser";

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      if (trackRef.current) {
        gsap.fromTo(
          trackRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              end: "center 45%",
              scrub: 0.5,
            },
          }
        );
      }

      revealElementsOnScroll(".process-step-card", sectionRef.current, {
        y: 22,
        staggerDelay: 0.08,
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-labelledby={`${id}-heading`}
      className={cn(
        "relative py-14 sm:py-20 md:py-28 lg:py-32 border-b border-border/70 overflow-hidden",
        surface === "pure" ? "bg-pure" : "bg-paper"
      )}
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 space-y-10 sm:space-y-14">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id={`${id}-heading`}
            kicker={isTeaser ? "Production Workflow" : "How We Work"}
            headline={
              isTeaser
                ? "FROM DIGITAL PIXELS TO PHYSICAL PERFECTION."
                : "FOUR STAGES FROM PIXELS TO PRINT."
            }
            description={
              isTeaser
                ? "Four disciplined studio stages keep colour, structural precision, and finishing aligned from first layout to final delivery."
                : "Every commission follows four verified studio checkpoints—moving cleanly from concept design and colour-calibrated pre-press to press execution and finishing."
            }
          />
          {isTeaser ? (
            <Button asChild variant="outline" className="w-full sm:w-auto shrink-0">
              <Link href="/about#process-workflow">
                Full Production Process{" "}
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </Button>
          ) : null}
        </div>

        <div className="relative">
          {/* Desktop animated connecting spine */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-0 right-0 h-[2px] bg-border"
          >
            <div
              ref={trackRef}
              className="h-full w-full origin-left bg-gradient-to-r from-print-cyan via-print-red via-60% to-print-green"
            />
          </div>

          <ol className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {PRODUCTION_PROCESS.map((item) => (
              <li
                key={item.step}
                className={cn(
                  "process-step-card relative flex flex-col justify-between rounded-xs border border-border p-6 md:p-7 card-shadow min-w-0",
                  surface === "pure" ? "bg-paper" : "bg-pure"
                )}
              >
                <div className="space-y-4 sm:space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full font-display text-xs font-extrabold tracking-widest text-pure tabular-nums"
                      style={{ backgroundColor: item.accent }}
                    >
                      {item.step}
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-ink-muted">
                      STAGE {item.step}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-ink">
                      {item.title}
                    </h3>
                    <p className="text-sm font-semibold text-ink-secondary">{item.subtitle}</p>
                  </div>

                  {!isTeaser ? (
                    <p className="text-sm leading-relaxed text-ink-muted">{item.description}</p>
                  ) : null}
                </div>

                <div
                  aria-hidden="true"
                  className="mt-6 h-0.5 w-12"
                  style={{ backgroundColor: item.accent }}
                />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
