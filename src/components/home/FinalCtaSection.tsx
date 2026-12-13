import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-paper py-16 sm:py-24 md:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-grain-overlay opacity-50"
      />

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 text-center space-y-6 sm:space-y-8">
        <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-pure px-3.5 sm:px-4 py-1.5 text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] sm:tracking-[0.2em] uppercase text-ink-muted">
          <span className="h-2 w-2 rounded-full bg-print-green shrink-0" aria-hidden="true" />
          <span>Ready When Your Artwork Is</span>
        </div>

        <h2
          id="final-cta-heading"
          className="mx-auto max-w-4xl font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-[-0.035em] leading-[1.0] sm:leading-[0.98] text-ink"
        >
          HAVE SOMETHING IN MIND?{" "}
          <span className="text-print-red">LET&apos;S PRINT IT.</span>
        </h2>

        <p className="mx-auto max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-ink-secondary">
          Share your format, paper preference, quantity, or design brief. Our team near YMCA,
          Hyderabad will help you take it from digital file to physical print.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
          <Button asChild size="lg" variant="primary" className="w-full sm:w-auto">
            <Link href="/contact">
              START YOUR PROJECT <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
            <Link href="/services">EXPLORE SERVICES</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
