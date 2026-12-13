import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { BUSINESS_INFO, VERIFIED_CAPABILITIES } from "@/data/business";
import { PRODUCTION_PROCESS } from "@/data/process";
import { buildPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { SectionHeading } from "@/components/layout/SectionHeading";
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
            <Badge variant="verify">[VERIFY: Founding Year &amp; Company Story Placeholder]</Badge>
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
            <div className="rounded-xs border border-border bg-pure p-5 space-y-2">
              <p className="font-display text-xs font-bold tracking-[0.18em] uppercase text-ink-muted">
                Verified Business Information Note
              </p>
              <p className="text-sm text-ink-secondary leading-relaxed">
                [VERIFY: Insert verified company founding background, pressroom milestones, and
                team overview here once supplied. No unverified claims, awards, or statistics are
                displayed.]
              </p>
            </div>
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
                  sizes="(min-width: 1024px) 22vw, 100vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-[11px] font-semibold tracking-widest uppercase text-ink-muted">
                Commercial Offset &amp; Digital Print
              </p>
            </div>

            <div className="rounded-xs border border-border bg-pure p-3 card-shadow sm:mt-8">
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src="/assets/machinery/studio-finishing-press-v2.webp"
                  alt="Print finishing and bookbinding workshop with presses and paper stock drawers"
                  width={1200}
                  height={900}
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

      {/* Capabilities & Workflow */}
      <section className="bg-pure py-16 md:py-24 border-b border-border">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10 lg:px-14 space-y-12">
          <SectionHeading
            kicker="How We Work"
            headline="FOUR STAGES FROM PIXELS TO PRINT."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PRODUCTION_PROCESS.map((stage) => (
              <div
                key={stage.step}
                className="rounded-xs border border-border bg-paper p-6 space-y-3"
              >
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full font-display text-xs font-bold text-pure"
                  style={{ backgroundColor: stage.accent }}
                >
                  {stage.step}
                </span>
                <h3 className="font-display text-xl font-extrabold text-ink">{stage.title}</h3>
                <p className="text-sm font-semibold text-ink-secondary">{stage.subtitle}</p>
                <p className="text-sm text-ink-muted leading-relaxed">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Verified Capabilities */}
      <section className="py-12 sm:py-16 md:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 grid grid-cols-1 gap-8 lg:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-xs border border-border bg-ink text-paper p-5 sm:p-8 space-y-5 min-w-0">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-print-yellow">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Verified Studio Location</span>
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-pure">
              {BUSINESS_INFO.location.building}
            </h2>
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
                width={1200}
                height={780}
                sizes="(min-width: 1024px) 36vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="text-sm text-paper/75 leading-relaxed">
              Visit Spectrum House on Narayanguda Road (near YMCA) to review paper samples, press
              proofs, packaging structures, and finishing options in person.
            </p>
            <Button asChild variant="accent" className="mt-2">
              <Link href="/contact">Get a Quote</Link>
            </Button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {VERIFIED_CAPABILITIES.map((cap) => (
              <div
                key={cap.code}
                className="rounded-xs border border-border bg-pure p-6 space-y-2.5 card-shadow"
              >
                <span className="font-display text-xs font-extrabold tracking-widest text-print-cyan">
                  {cap.code}
                </span>
                <h3 className="font-display text-lg font-bold text-ink">{cap.title}</h3>
                <p className="text-sm text-ink-secondary leading-relaxed">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
