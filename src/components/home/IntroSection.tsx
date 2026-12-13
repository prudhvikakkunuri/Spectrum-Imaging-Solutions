"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Button } from "@/components/ui/button";
import { revealElementsOnScroll } from "@/lib/motion";

export function IntroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      revealElementsOnScroll(".intro-reveal", sectionRef.current, { y: 24, staggerDelay: 0.08 });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="intro-heading"
      className="relative bg-paper py-14 sm:py-20 md:py-28 lg:py-36 border-b border-border/70"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 intro-reveal min-w-0">
            <SectionHeading
              id="intro-heading"
              kicker="Creative Print Partner"
              headline="MORE THAN PRINT. WE CREATE IMPRESSIONS."
              headlineClassName="text-[1.75rem] sm:text-4xl md:text-5xl lg:text-[3.35rem]"
            />

            <div className="space-y-4 sm:space-y-5 text-sm sm:text-base md:text-lg leading-relaxed text-ink-secondary max-w-[56ch]">
              <p>{BUSINESS_INFO.positioning}</p>
              <p>
                Based at Spectrum House in {BUSINESS_INFO.location.displayShort}, we deliver
                commercial offset printing, brand printing, flex banners, signage works,
                packaging, and finishing across Hyderabad, Secunderabad, Abids, Koti,
                Himayathnagar, Kacheguda, and Musheerabad—treating ink, paper stock, and
                structural form as one continuous craft.
              </p>
            </div>

            <div className="flex flex-col items-start sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 pt-2">
              <Button asChild variant="outline" className="w-full sm:w-auto">
                <Link href="/about">
                  About Spectrum <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </Button>
              <span className="text-[11px] sm:text-xs font-medium tracking-[0.12em] sm:tracking-[0.14em] uppercase text-ink-muted">
                {BUSINESS_INFO.location.displayFull}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 intro-reveal min-w-0">
            <div className="relative p-3 md:p-4 bg-pure border border-border/90 card-shadow">
              {/* Registration mark corners inside card edges */}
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
                  src="/assets/machinery/studio-print-craft-v2.webp"
                  alt="Multi-unit commercial offset printing presses with cyan, yellow, and red ink rollers"
                  width={1200}
                  height={900}
                  loading="eager"
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] sm:tracking-[0.16em] uppercase text-ink-muted px-1">
                <span>PAPER &middot; COLOUR CALIBRATION &middot; FINISH</span>
                <span className="inline-flex gap-1.5 shrink-0" aria-hidden="true">
                  <span className="h-2 w-2 bg-print-cyan" />
                  <span className="h-2 w-2 bg-print-red" />
                  <span className="h-2 w-2 bg-print-yellow" />
                  <span className="h-2 w-2 bg-ink" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
