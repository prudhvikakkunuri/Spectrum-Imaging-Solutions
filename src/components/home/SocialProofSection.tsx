"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Star } from "lucide-react";
import { TRUST_HIGHLIGHTS } from "@/data/social-proof";
import { GOOGLE_REVIEWS_SUMMARY } from "@/data/reviews";
import { CmykCluster } from "@/components/ui/RegistrationMark";
import { revealElementsOnScroll } from "@/lib/motion";
import { cn } from "@/lib/utils";

const ACCENT_BAR = {
  cyan: "bg-cmyk-cyan",
  magenta: "bg-cmyk-magenta",
  yellow: "bg-cmyk-yellow",
  green: "bg-print-green",
} as const;

export function SocialProofSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      revealElementsOnScroll(".proof-tile", sectionRef.current, {
        y: 16,
        staggerDelay: 0.06,
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Verified Studio Proof Points"
      className="relative bg-paper py-10 sm:py-12 md:py-14 border-b border-border/70"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_HIGHLIGHTS.map((item) => {
            const isExternal = item.href?.startsWith("http");
            const inner = (
              <div className="proof-tile group relative flex h-full flex-col justify-between overflow-hidden rounded-xs border border-border bg-pure p-5 card-shadow transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/40">
                <div
                  aria-hidden="true"
                  className={cn("absolute inset-x-0 top-0 h-1", ACCENT_BAR[item.accent])}
                />
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-2xl sm:text-[1.65rem] font-extrabold tracking-tight text-ink tabular-nums">
                      {item.value}
                    </span>
                    {item.accent === "yellow" ? (
                      <Star
                        className="h-4 w-4 fill-print-yellow text-print-yellow shrink-0"
                        aria-hidden="true"
                      />
                    ) : isExternal ? (
                      <ArrowUpRight
                        className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    ) : null}
                  </div>
                  <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-ink-secondary">
                    {item.label}
                  </p>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">
                  {item.detail}
                </p>
              </div>
            );

            if (!item.href) {
              return <div key={item.label}>{inner}</div>;
            }

            if (isExternal) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-print-cyan"
                >
                  {inner}
                </a>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-print-cyan"
              >
                {inner}
              </Link>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-[11px] font-medium text-ink-muted">
          <span className="inline-flex items-center gap-2.5">
            <CmykCluster />
            <span>
              Trusted by Hyderabad businesses, builders &amp; agencies —{" "}
              <strong className="font-semibold text-ink-secondary">
                Spectrum House, Narayanguda (near YMCA)
              </strong>
            </span>
          </span>
          <a
            href={GOOGLE_REVIEWS_SUMMARY.mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:text-print-red"
          >
            <span>Verify on Google Maps</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
