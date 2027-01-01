import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { GOOGLE_REVIEWS_SUMMARY } from "@/data/reviews";
import { CmykCluster } from "@/components/ui/RegistrationMark";
import { Button } from "@/components/ui/button";

export function FinalCtaSection() {
  return (
    <section
      id="get-started"
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-ink text-paper py-16 sm:py-24 md:py-28 lg:py-32"
    >
      {/* Top CMYK calibration rule */}
      <div
        aria-hidden="true"
        className="cmyk-rule absolute inset-x-0 top-0"
      >
        <span className="bg-cmyk-cyan" />
        <span className="bg-cmyk-magenta" />
        <span className="bg-cmyk-yellow" />
        <span className="bg-print-green" />
      </div>

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14">
        <div className="mx-auto max-w-4xl text-center space-y-6 sm:space-y-8">
          <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-paper/20 bg-paper/8 px-3.5 sm:px-4 py-1.5 font-serif italic text-xs sm:text-sm text-paper/90">
            <CmykCluster />
            <span>Ready When Your Artwork Is</span>
          </div>

          <h2
            id="final-cta-heading"
            className="mx-auto max-w-4xl font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-[-0.035em] leading-[1.0] sm:leading-[0.98] text-pure"
          >
            HAVE SOMETHING IN MIND?{" "}
            <span className="text-print-yellow">LET&apos;S PRINT IT.</span>
          </h2>

          <p className="mx-auto max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-paper/80">
            Share your format, paper preference, quantity, or design brief. Our team at Spectrum
            House near YMCA, Hyderabad will take it from digital file to physical print.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Button asChild size="lg" variant="accent" className="w-full sm:w-auto">
              <Link href="/contact">
                GET A QUOTE <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="w-full sm:w-auto border-paper/30 bg-transparent text-pure hover:border-pure hover:bg-pure hover:text-ink"
            >
              <a href={BUSINESS_INFO.contact.phoneHref}>
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                CALL {BUSINESS_INFO.contact.phone}
              </a>
            </Button>
          </div>

          <div className="pt-1">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-paper/75 transition-colors hover:text-print-yellow"
            >
              <span>Explore All 11 Services</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Verified Studio Info Strip */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-paper/15 grid grid-cols-1 gap-5 sm:grid-cols-3 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2.5 text-xs text-paper/80">
            <MapPin className="h-4 w-4 text-print-yellow shrink-0 sm:mt-0.5" aria-hidden="true" />
            <div className="space-y-0.5">
              <p className="font-display font-bold uppercase tracking-[0.12em] text-pure">
                Studio Address
              </p>
              <p>{BUSINESS_INFO.location.verifiedAddress}</p>
              <a
                href={GOOGLE_REVIEWS_SUMMARY.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-print-yellow hover:underline pt-0.5"
              >
                <span>Open Directions</span>
                <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2.5 text-xs text-paper/80">
            <Clock className="h-4 w-4 text-cmyk-cyan shrink-0 sm:mt-0.5" aria-hidden="true" />
            <div className="space-y-0.5">
              <p className="font-display font-bold uppercase tracking-[0.12em] text-pure">
                Working Hours
              </p>
              <p>{BUSINESS_INFO.contact.hours}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2.5 text-xs text-paper/80">
            <Phone className="h-4 w-4 text-print-green shrink-0 sm:mt-0.5" aria-hidden="true" />
            <div className="space-y-0.5">
              <p className="font-display font-bold uppercase tracking-[0.12em] text-pure">
                Direct Line
              </p>
              <a
                href={BUSINESS_INFO.contact.phoneHref}
                className="font-semibold text-pure hover:text-print-yellow transition-colors"
              >
                {BUSINESS_INFO.contact.phone}
              </a>
              <p className="text-paper/65">Quotes, press proofs &amp; urgent print jobs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
