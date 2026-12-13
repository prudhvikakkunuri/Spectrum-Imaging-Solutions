import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { buildPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { WhySpectrumSection } from "@/components/sections/WhySpectrumSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata = buildPageMetadata({
  title: "About Us | Spectrum Imaging Solutions — Narayanguda, Hyderabad",
  description:
    "Learn about Spectrum Imaging Solutions at Spectrum House, Narayanguda (near YMCA), Hyderabad: commercial offset printing, brand printing, flex banners, signage works, packaging, and digital pre-press.",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "About Us", path: "/about" },
  ]);

  return (
    <div className="bg-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Page Hero */}
      <section className="bg-pure border-b border-border py-12 sm:py-16 md:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 space-y-6 sm:space-y-8">
          <SectionHeading
            kicker={`About ${BUSINESS_INFO.name}`}
            headline="PRINT MEETS ART. BUILT FOR PHYSICAL IMPACT."
            description={BUSINESS_INFO.positioning}
            headlineClassName="text-[2rem] sm:text-5xl md:text-6xl"
          />

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <Badge variant="dark">{BUSINESS_INFO.location.displayFull}</Badge>
            {/* TODO: Add verified founding year / studio milestone badge here once supplied */}
          </div>
        </div>
      </section>

      {/* Studio Story & Photography */}
      <section className="py-12 sm:py-16 md:py-24 border-b border-border">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-6 min-w-0">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-ink">
              Complete Print &amp; Visual Communication Under One Studio Roof
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-ink-secondary">
              Print succeeds when creative intent and technical production work in lockstep. At{" "}
              <strong className="text-ink">{BUSINESS_INFO.name}</strong>, our workflow bridges
              graphic layout and pre-press colour accuracy directly with offset, digital, and
              large-format production—followed by precision binding, packaging, and signage
              finishing.
            </p>
            {/* TODO: Insert verified company founding background, pressroom milestones, and team overview here once supplied */}
            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <Button asChild className="w-full sm:w-auto">
                <Link href="/services">
                  Explore Services <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="secondary" className="w-full sm:w-auto">
                <Link href="/contact">Contact Studio</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="rounded-xs border border-border bg-pure p-3 card-shadow">
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src="/assets/machinery/studio-print-craft-v2.webp"
                  alt="Multi-unit commercial offset printing presses with CMYK ink rollers"
                  width={1200}
                  height={900}
                  loading="eager"
                  sizes="(min-width: 1024px) 22vw, 100vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-[11px] font-semibold tracking-widest uppercase text-ink-muted">
                Commercial Offset &amp; Digital Print
              </p>
            </div>

            <div className="rounded-xs border border-border bg-pure p-3 card-shadow">
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src="/assets/machinery/studio-finishing-press-v3.webp"
                  alt="Print finishing and quality inspection bench with team checking bound catalogues, die-cut kraft packaging boxes, CMYK proof sheets, and swatch decks"
                  width={1200}
                  height={900}
                  loading="eager"
                  sizes="(min-width: 1024px) 22vw, 100vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-[11px] font-semibold tracking-widest uppercase text-ink-muted">
                Binding &amp; Finishing Craft
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Shared Four-Stage Production Workflow (Full Detail) */}
      <ProcessSection variant="full" surface="pure" />

      {/* Shared Studio Location & Verified Capabilities (Full Detail) */}
      <WhySpectrumSection variant="full" surface="paper" />
    </div>
  );
}
