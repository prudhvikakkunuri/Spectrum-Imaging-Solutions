"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { Star, ArrowUpRight, Quote } from "lucide-react";
import { GOOGLE_REVIEWS, GOOGLE_REVIEWS_SUMMARY } from "@/data/reviews";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { RegistrationMark } from "@/components/ui/RegistrationMark";
import { Button } from "@/components/ui/button";
import { revealElementsOnScroll } from "@/lib/motion";
import { cn } from "@/lib/utils";

const REVIEW_ACCENTS = ["bg-cmyk-cyan", "bg-cmyk-magenta", "bg-cmyk-yellow"] as const;

interface ReviewsSectionProps {
  surface?: "paper" | "pure";
}

export function ReviewsSection({ surface = "pure" }: ReviewsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardSurface = surface === "paper" ? "bg-pure" : "bg-paper";

  useGSAP(
    () => {
      revealElementsOnScroll(".review-card", sectionRef.current, {
        y: 22,
        staggerDelay: 0.08,
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="reviews-heading"
      className={cn(
        "py-14 sm:py-20 md:py-28 lg:py-32 border-b border-border/70",
        surface === "paper" ? "bg-paper" : "bg-pure"
      )}
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 space-y-10 sm:space-y-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="reviews-heading"
            kicker="Client Voices on Google"
            headline="TRUSTED BY HYDERABAD CREATIVES &amp; BUSINESSES."
            description="Verified public customer reviews from Spectrum Imaging's Google Maps listing in Narayanguda, Hyderabad."
          />

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 shrink-0">
            <div
              className={cn(
                "inline-flex flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-3 rounded-2xl sm:rounded-full border border-border px-3.5 sm:px-4 py-2.5",
                cardSurface
              )}
            >
              <div className="flex items-center gap-0.5 text-print-yellow shrink-0" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="font-display text-sm font-extrabold text-ink tabular-nums">
                {GOOGLE_REVIEWS_SUMMARY.ratingValue} / 5.0
              </span>
              <span className="text-xs text-ink-muted">
                ({GOOGLE_REVIEWS_SUMMARY.reviewCount} Google reviews)
              </span>
            </div>

            <Button asChild variant="outline" size="sm" className="w-full sm:w-auto">
              <a
                href={GOOGLE_REVIEWS_SUMMARY.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on Google Maps
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
          {GOOGLE_REVIEWS.map((review, idx) => (
            <article
              key={review.id}
              className={cn(
                "review-card relative flex flex-col justify-between overflow-hidden rounded-xs border border-border card-shadow min-w-0",
                cardSurface
              )}
            >
              <div
                aria-hidden="true"
                className={cn("h-1 w-full", REVIEW_ACCENTS[idx % REVIEW_ACCENTS.length])}
              />

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-7 md:p-8">
                <div className="space-y-4 sm:space-y-5 min-w-0">
                  <div className="flex items-center justify-between">
                    <div
                      className="flex items-center gap-1 text-print-yellow"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-ink/20 shrink-0" aria-hidden="true" />
                  </div>

                  <blockquote className="font-serif italic text-lg sm:text-xl md:text-[1.35rem] font-medium leading-snug tracking-normal text-ink break-words">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 sm:mt-8 pt-4 border-t border-border/80 flex items-center justify-between gap-3 min-w-0">
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-ink truncate">
                      {review.author}
                    </p>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-ink-muted truncate">
                      {review.badge ? `${review.badge} · ` : ""}Google Review
                    </p>
                  </div>
                  <RegistrationMark className="h-3.5 w-3.5 text-ink-muted/60 shrink-0" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
