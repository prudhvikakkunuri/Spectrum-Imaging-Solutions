import React, { Suspense } from "react";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, ShieldCheck, ArrowUpRight } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { GOOGLE_REVIEWS_SUMMARY } from "@/data/reviews";
import { buildPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { QuoteForm } from "@/components/contact/QuoteForm";
import { RegistrationMark } from "@/components/ui/RegistrationMark";
import { Button } from "@/components/ui/button";

export const metadata = buildPageMetadata({
  title: "Contact Us | Offset, Brand, Flex & Signage Print Quotes in Hyderabad",
  description:
    "Contact Spectrum Imaging Solutions at Spectrum House, Narayanguda, Hyderabad (040 6610 6655) for offset printing, brand printing, flex printing, signage works, packaging boxes, brochures, and books.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Contact Us", path: "/contact" },
  ]);

  return (
    <div className="bg-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="bg-pure border-b border-border py-12 sm:py-16 md:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14">
          <SectionHeading
            kicker="Get in Touch"
            headline="LET'S BRING YOUR NEXT PRINT PIECE TO LIFE."
            description="Share your specifications, timelines, or creative brief with our Hyderabad print team."
            headlineClassName="text-[2rem] sm:text-5xl md:text-6xl"
          />
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 grid grid-cols-1 gap-8 lg:gap-10 lg:grid-cols-12 lg:items-start">
          {/* Quote Form */}
          <div className="lg:col-span-7 min-w-0">
            <Suspense
              fallback={
                <div className="rounded-xs border border-border bg-pure p-6 sm:p-10 text-sm text-ink-muted">
                  Loading quote specification form...
                </div>
              }
            >
              <QuoteForm />
            </Suspense>
          </div>

          {/* Studio Details Column */}
          <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-28 min-w-0">
            <div className="rounded-xs border border-border bg-ink text-paper p-5 sm:p-7 md:p-8 space-y-6">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-print-red">
                  Studio Headquarters
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-pure">
                  {BUSINESS_INFO.name}
                </h2>
              </div>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3 min-w-0">
                  <MapPin className="h-4 w-4 shrink-0 mt-1 text-print-red" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-semibold text-pure">
                      {BUSINESS_INFO.location.building}
                    </p>
                    <p className="text-xs text-paper/80 mt-0.5 leading-relaxed break-words">
                      {BUSINESS_INFO.location.verifiedAddress}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3 min-w-0">
                  <Phone className="h-4 w-4 shrink-0 mt-1 text-print-cyan" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-semibold text-pure">
                      {BUSINESS_INFO.contact.whatsapp ? "Phone & WhatsApp" : "Phone"}
                    </p>
                    <p className="text-sm font-medium text-pure mt-0.5">
                      <a
                        href={BUSINESS_INFO.contact.phoneHref}
                        className="hover:text-print-cyan transition-colors"
                      >
                        {BUSINESS_INFO.contact.phone}
                      </a>
                    </p>
                    {/* TODO: Render verified WhatsApp number once set in src/data/business.ts */}
                    {BUSINESS_INFO.contact.whatsapp ? (
                      <p className="text-xs text-paper/80 mt-0.5 break-words">
                        WhatsApp: {BUSINESS_INFO.contact.whatsapp}
                      </p>
                    ) : null}
                  </div>
                </li>

                {/* TODO: Render verified studio email once set in src/data/business.ts */}
                {BUSINESS_INFO.contact.email ? (
                  <li className="flex items-start gap-3 min-w-0">
                    <Mail className="h-4 w-4 shrink-0 mt-1 text-print-yellow" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-semibold text-pure">Email</p>
                      <p className="text-xs text-paper/80 mt-0.5 break-words">
                        <a
                          href={`mailto:${BUSINESS_INFO.contact.email}`}
                          className="hover:text-print-yellow transition-colors"
                        >
                          {BUSINESS_INFO.contact.email}
                        </a>
                      </p>
                    </div>
                  </li>
                ) : null}

                <li className="flex items-start gap-3 min-w-0">
                  <Clock className="h-4 w-4 shrink-0 mt-1 text-print-green" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-semibold text-pure">Studio Hours</p>
                    <p className="text-xs text-paper/85 mt-0.5 break-words">
                      {BUSINESS_INFO.contact.hours}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="space-y-4 pt-2 border-t border-paper/15">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xs border border-paper/15 bg-ink">
                  <Image
                    src="/assets/branding/spectrum-house-signage.webp"
                    alt="Spectrum Imaging — The Digital Pre-Press House storefront signage at Spectrum House, Narayanguda Road, Hyderabad"
                    width={1200}
                    height={780}
                    loading="eager"
                    sizes="(min-width: 1024px) 36vw, 100vw"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="relative aspect-[16/10] h-48 sm:h-52 w-full overflow-hidden rounded-xs border border-paper/15 bg-ink">
                  <iframe
                    title="Google Map showing Spectrum Imaging Solutions at Spectrum House, Narayanguda, Hyderabad"
                    src="https://www.google.com/maps?q=Spectrum+Imaging+Narayanguda+Hyderabad&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                </div>

                <Button asChild variant="accent" size="sm" className="w-full sm:w-auto">
                  <a
                    href={GOOGLE_REVIEWS_SUMMARY.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Directions on Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="rounded-xs border border-border bg-pure p-5 sm:p-6 space-y-3 card-shadow">
              <div className="flex items-center gap-2.5 text-ink">
                <ShieldCheck className="h-4 w-4 text-print-green shrink-0" aria-hidden="true" />
                <h3 className="font-display text-sm font-bold uppercase tracking-wider">
                  Areas Served &amp; Pre-Press Checklist
                </h3>
              </div>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Serving Narayanguda, YMCA, Himayathnagar, Abids, Koti, Kacheguda, Musheerabad,
                Basheerbagh, Chikkadpally, Secunderabad, and Hyderabad.
              </p>
              <ul className="space-y-2 text-xs text-ink-secondary leading-relaxed">
                <li className="flex items-start gap-2">
                  <RegistrationMark className="mt-0.5 h-3.5 w-3.5 text-cmyk-cyan" />
                  <span>Export artwork as press-ready PDF with 3 mm bleed where possible.</span>
                </li>
                <li className="flex items-start gap-2">
                  <RegistrationMark className="mt-0.5 h-3.5 w-3.5 text-cmyk-magenta" />
                  <span>Use CMYK colour mode or Pantone spot notes for accurate ink matching.</span>
                </li>
                <li className="flex items-start gap-2">
                  <RegistrationMark className="mt-0.5 h-3.5 w-3.5 text-cmyk-yellow" />
                  <span>Need layout or pre-press setup? Our studio handles artwork preparation.</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
