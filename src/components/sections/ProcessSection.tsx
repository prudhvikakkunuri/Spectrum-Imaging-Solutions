"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTION_PROCESS } from "@/data/process";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { RegistrationMark } from "@/components/ui/RegistrationMark";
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
  const diagramRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const isTeaser = variant === "teaser";

  useGSAP(
    () => {
      if (prefersReducedMotion() || !sectionRef.current || !diagramRef.current || !listRef.current) {
        return;
      }

      revealElementsOnScroll(".process-step-card", sectionRef.current, {
        y: 20,
        staggerDelay: 0.08,
      });

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const badges = gsap.utils.toArray<HTMLElement>(".process-badge", listRef.current);
        const hLines = gsap.utils.toArray<HTMLElement>(".process-line-h", listRef.current);
        const dotH = diagramRef.current?.querySelector<HTMLElement>(".process-travel-dot-h");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: listRef.current,
            start: "top 88%",
            end: "top 64%",
            scrub: 0.35,
          },
        });

        badges.forEach((badge, idx) => {
          const at = idx * 0.28;
          tl.fromTo(
            badge,
            { scale: 0.82, opacity: 0.9 },
            { scale: 1, opacity: 1, duration: 0.22, ease: "back.out(1.7)" },
            at
          );

          const line = hLines[idx];
          if (line) {
            tl.fromTo(
              line,
              { scaleX: 0 },
              { scaleX: 1, duration: 0.26, ease: "none" },
              at + 0.08
            );
          }
        });

        if (dotH) {
          tl.fromTo(
            dotH,
            { xPercent: 0 },
            { xPercent: 100, duration: 1.04, ease: "none" },
            0.04
          );
        }
      });

      mm.add("(max-width: 1023px)", () => {
        const stages = gsap.utils.toArray<HTMLElement>(".process-stage", listRef.current);

        stages.forEach((stageEl) => {
          const badge = stageEl.querySelector<HTMLElement>(".process-badge");
          const vLine = stageEl.querySelector<HTMLElement>(".process-line-v");

          if (badge) {
            gsap.fromTo(
              badge,
              { scale: 0.84, opacity: 0.9 },
              {
                scale: 1,
                opacity: 1,
                ease: "back.out(1.6)",
                scrollTrigger: {
                  trigger: stageEl,
                  start: "top 92%",
                  end: "top 74%",
                  scrub: 0.3,
                },
              }
            );
          }

          if (vLine) {
            gsap.fromTo(
              vLine,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: stageEl,
                  start: "top 84%",
                  end: "bottom 68%",
                  scrub: 0.35,
                },
              }
            );
          }
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const ringSurface = surface === "pure" ? "ring-pure" : "ring-paper";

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
                Learn how we work{" "}
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </Button>
          ) : null}
        </div>

        <div ref={diagramRef} className="relative">
          {/* Desktop traveling registration dot gliding behind stage badges */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute top-[22px] left-[22px] w-[calc(75%+1.3125rem)] h-4 -translate-y-1/2 z-10"
          >
            <div className="process-travel-dot-h relative w-full h-full will-change-transform">
              <span className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-pure border-2 border-ink shadow-xs" />
            </div>
          </div>

          <ol
            ref={listRef}
            className="relative flex flex-col gap-6 lg:grid lg:grid-cols-4 lg:gap-7"
          >
            {PRODUCTION_PROCESS.map((item, idx) => {
            const nextItem = PRODUCTION_PROCESS[idx + 1];
            const isLast = !nextItem;

            return (
              <li
                key={item.step}
                className="process-stage relative flex flex-col pl-14 sm:pl-16 lg:pl-0 min-w-0"
              >
                {/* Mobile vertical spine segment connecting stage i to stage i+1 */}
                {!isLast ? (
                  <div
                    aria-hidden="true"
                    className="lg:hidden pointer-events-none absolute left-[21px] top-[42px] -bottom-[66px] w-[2px] z-0 bg-border overflow-hidden"
                  >
                    <span
                      className="process-line-v block w-full h-full origin-top will-change-transform"
                      style={{
                        background: `linear-gradient(180deg, ${item.accent}, ${nextItem.accent})`,
                      }}
                    />
                  </div>
                ) : null}

                {/* Stage node & desktop horizontal connector */}
                <div className="lg:relative lg:flex lg:items-center lg:mb-6">
                  <span
                    className={cn(
                      "process-badge absolute left-0 top-5 lg:static z-20 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-xs font-extrabold tracking-widest tabular-nums ring-4 will-change-transform",
                      item.step === "03" ? "text-ink" : "text-pure",
                      ringSurface
                    )}
                    style={{ backgroundColor: item.accent }}
                  >
                    {item.step}
                  </span>

                  {!isLast ? (
                    <div
                      aria-hidden="true"
                      className="hidden lg:block pointer-events-none absolute left-11 right-[-1.75rem] top-1/2 -translate-y-1/2 h-[2px] z-0 bg-border overflow-hidden"
                    >
                      <span
                        className="process-line-h block h-full w-full origin-left will-change-transform"
                        style={{
                          background: `linear-gradient(90deg, ${item.accent}, ${nextItem.accent})`,
                        }}
                      />
                    </div>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="hidden lg:flex items-center gap-2 flex-1 pl-3 text-ink-muted/60"
                    >
                      <span className="h-[1px] flex-1 border-t border-dashed border-border" />
                      <RegistrationMark className="h-3.5 w-3.5 text-ink-muted" />
                    </div>
                  )}
                </div>

                {/* Stage content card */}
                <div
                  className={cn(
                    "process-step-card relative flex flex-col justify-between lg:flex-1 rounded-2xl border-t-8 p-5 sm:p-6 md:p-7 plate min-w-0 lg:min-h-[210px]",
                    !isTeaser && "lg:min-h-[268px]",
                  )}
                  style={{
                    borderColor: item.accent,
                    backgroundColor: `color-mix(in srgb, ${item.accent} 14%, white)`,
                  }}
                >
                  <div className="space-y-3.5 sm:space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-ink-muted">
                        STAGE {item.step}
                      </span>
                      <span aria-hidden="true" style={{ color: item.accent }}>
                        <RegistrationMark className="h-3.5 w-3.5 opacity-85" />
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-ink">
                        {item.title}
                      </h3>
                      <p className="text-sm font-semibold text-ink-secondary">{item.subtitle}</p>
                    </div>

                    {!isTeaser ? (
                      <div className="space-y-4">
                        <p className="text-sm leading-relaxed text-ink-muted">{item.description}</p>
                        <ul className="space-y-1.5 border-t border-border/70 pt-3">
                          {item.deliverables.map((deliv) => (
                            <li
                              key={deliv}
                              className="flex items-center gap-2 text-xs font-medium text-ink-secondary"
                            >
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full shrink-0"
                                style={{ backgroundColor: item.accent }}
                              />
                              <span>{deliv}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>

                  <div className="mt-6 space-y-2.5">
                    {!isTeaser ? (
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                        Checkpoint:{" "}
                        <span className="text-ink-secondary">{item.clientCheckpoint}</span>
                      </p>
                    ) : null}
                    <div
                      aria-hidden="true"
                      className="h-0.5 w-12"
                      style={{ backgroundColor: item.accent }}
                    />
                  </div>
                </div>
              </li>
            );
          })}
          </ol>
        </div>
      </div>
    </section>
  );
}
