"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PRODUCTION_PROCESS } from "@/data/process";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { prefersReducedMotion } from "@/lib/webgl";
import { revealElementsOnScroll } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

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
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="relative bg-paper py-14 sm:py-20 md:py-28 lg:py-36 border-b border-border/70 overflow-hidden"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 space-y-10 sm:space-y-16">
        <SectionHeading
          id="process-heading"
          kicker="Production Workflow"
          headline="FROM DIGITAL PIXELS TO PHYSICAL PERFECTION."
          description="Four disciplined studio stages keep colour, typography, structural precision, and finishing aligned from first layout to final delivery."
        />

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

          <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {PRODUCTION_PROCESS.map((item) => (
              <li
                key={item.step}
                className="process-step-card relative flex flex-col justify-between rounded-xs border border-border bg-pure p-6 md:p-7 card-shadow"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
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

                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink">
                      {item.title}
                    </h3>
                    <p className="text-sm font-semibold text-ink-secondary">{item.subtitle}</p>
                  </div>

                  <p className="text-sm leading-relaxed text-ink-muted">{item.description}</p>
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
