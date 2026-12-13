"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { BUSINESS_INFO, VERIFIED_CAPABILITIES } from "@/data/business";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Button } from "@/components/ui/button";
import { revealElementsOnScroll } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface WhySpectrumSectionProps {
  variant?: "teaser" | "full";
  surface?: "paper" | "pure";
  id?: string;
}

export function WhySpectrumSection({
  variant = "full",
  surface = "paper",
  id = "why-spectrum",
}: WhySpectrumSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isTeaser = variant === "teaser";

  useGSAP(
    () => {
      revealElementsOnScroll(".why-item", sectionRef.current, { y: 20, staggerDelay: 0.07 });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-labelledby={`${id}-heading`}
      className={cn(
        "py-14 sm:py-20 md:py-28 lg:py-32 border-b border-border/70",
        surface === "pure" ? "bg-pure" : "bg-paper"
      )}
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 space-y-10 sm:space-y-14">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id={`${id}-heading`}
            kicker="Why Spectrum"
            headline="ONE PARTNER. EVERY PRINTING SOLUTION."
            description={
              isTeaser
                ? "Built around real studio accountability—creative layout, pre-press proofing, print production, packaging, and finishing in one place."
                : "Visit Spectrum House on Narayanguda Road (near YMCA) for physical paper-stock inspections, press proofs, and direct production oversight."
            }
          />
          {isTeaser ? (
            <Button asChild variant="outline" className="w-full sm:w-auto shrink-0">
              <Link href="/about#why-spectrum">
                Studio &amp; Capabilities{" "}
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </Button>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {isTeaser ? (
            <div className="lg:col-span-6 why-item min-w-0">
              <div className="relative overflow-hidden rounded-xs border border-border bg-pure p-3 md:p-4 card-shadow">
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image
                    src="/assets/machinery/studio-finishing-press-v3.webp"
                    alt="Print specialists inspecting die-cut packaging cartons, open bound catalogues, CMYK proof sheets, and swatch decks at the finishing bench beside the commercial presses"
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
          ) : (
            <div className="lg:col-span-5 why-item rounded-xs border border-border bg-ink text-paper p-5 sm:p-8 space-y-5 min-w-0">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-print-yellow">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Verified Studio Location</span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-extrabold text-pure">
                {BUSINESS_INFO.location.building}
              </h3>
              <p className="text-sm text-paper/85 leading-relaxed">
                {BUSINESS_INFO.location.verifiedAddress}
              </p>
              <div className="space-y-1 text-xs text-paper/80 border-l-2 border-print-yellow pl-3">
                <p>
                  <strong className="text-pure">Phone:</strong>{" "}
                  <a href={BUSINESS_INFO.contact.phoneHref} className="hover:text-print-yellow">
                    {BUSINESS_INFO.contact.phone}
                  </a>
                </p>
                <p>
                  <strong className="text-pure">Hours:</strong> {BUSINESS_INFO.contact.hours}
                </p>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-xs border border-paper/15 bg-ink">
                <Image
                  src="/assets/branding/spectrum-house-signage.webp"
                  alt="Spectrum Imaging — The Digital Pre-Press House architectural signage at Spectrum House, Narayanguda Road, Hyderabad"
                  width={1024}
                  height={682}
                  loading="eager"
                  sizes="(min-width: 1024px) 36vw, 100vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="text-sm text-paper/75 leading-relaxed">
                Visit Spectrum House on Narayanguda Road (near YMCA) to review paper samples, press
                proofs, packaging structures, and finishing options in person.
              </p>
              <Button asChild variant="accent" className="mt-2 w-full sm:w-auto">
                <Link href="/contact">Get a Quote</Link>
              </Button>
            </div>
          )}

          <div
            className={cn(
              "grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 min-w-0",
              isTeaser ? "lg:col-span-6" : "lg:col-span-7"
            )}
          >
            {VERIFIED_CAPABILITIES.map((cap) => (
              <div
                key={cap.code}
                className="why-item flex flex-col justify-between rounded-xs border border-border bg-pure p-5 sm:p-6 card-shadow min-w-0"
              >
                <div className="space-y-2.5">
                  <span className="font-display text-xs font-extrabold tracking-[0.2em] text-print-red tabular-nums">
                    {cap.code}
                  </span>
                  <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                    {cap.title}
                  </h3>
                  {!isTeaser ? (
                    <p className="text-sm leading-relaxed text-ink-secondary">{cap.description}</p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
