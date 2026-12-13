"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { VERIFIED_CAPABILITIES } from "@/data/business";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { revealElementsOnScroll } from "@/lib/motion";

export function WhySpectrumSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      revealElementsOnScroll(".why-item", sectionRef.current, { y: 20, staggerDelay: 0.07 });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="why-spectrum-heading"
      className="bg-paper py-14 sm:py-20 md:py-28 lg:py-36 border-b border-border/70"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 space-y-10 sm:space-y-14">
        <SectionHeading
          id="why-spectrum-heading"
          kicker="Why Spectrum"
          headline="ONE PARTNER. EVERY PRINTING SOLUTION."
          description="Built around real studio accountability—bringing creative layout, pre-press proofing, print production, packaging, and finishing together in one place."
        />

        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6 why-item min-w-0">
            <div className="relative overflow-hidden rounded-xs border border-border bg-pure p-3 md:p-4 card-shadow">
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src="/assets/machinery/studio-finishing-press-v2.webp"
                  alt="Commercial print finishing and binding workshop with presses, flat-file paper drawers, and stacked signatures"
                  width={1200}
                  height={900}
                  loading="eager"
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] sm:tracking-[0.16em] uppercase text-ink-muted px-1">
                <span>SPECTRUM FINISHING &amp; BINDING BENCH</span>
                <span>NARAYANGUDA &middot; HYDERABAD</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 min-w-0">
            {VERIFIED_CAPABILITIES.map((cap) => (
              <div
                key={cap.code}
                className="why-item flex flex-col justify-between rounded-xs border border-border bg-pure p-5 sm:p-6 card-shadow min-w-0"
              >
                <div className="space-y-3">
                  <span className="font-display text-xs font-extrabold tracking-[0.2em] text-print-red tabular-nums">
                    {cap.code}
                  </span>
                  <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                    {cap.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-secondary">{cap.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
