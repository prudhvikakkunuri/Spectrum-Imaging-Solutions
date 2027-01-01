import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICE_GROUPS } from "@/data/services";
import {
  buildPageMetadata,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  VERIFIED_FAQS,
} from "@/lib/seo";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title:
    "Services | Offset, Brand, Flex & Signage Printing Works in Hyderabad",
  description:
    "Spectrum Imaging Solutions at Narayanguda, Hyderabad: offset printing, digital printing, brand printing, flex & banner printing, indoor & outdoor signage works, brochures, books, packaging, pre-press, and binding.",
  path: "/services",
  extraKeywords: [
    "Offset printing works in Hyderabad",
    "Flex printing Narayanguda Hyderabad",
    "Signage printing works Hyderabad",
    "Brand printing services Hyderabad",
  ],
});

export default function ServicesPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Services", path: "/services" },
  ]);
  const faqJsonLd = buildFaqJsonLd();

  return (
    <div className="bg-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbJsonLd, faqJsonLd]) }}
      />
      {/* Page Hero */}
      <section className="field-yellow halftone py-12 sm:py-16 md:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 space-y-6">
          <SectionHeading
            kicker="Complete Print Capabilities"
            headline="TEN SERVICES. FOUR INTEGRATED DISCIPLINES."
            description="Every stage of print production—from editorial design and pre-press colour preparation through offset, digital, packaging, signage, and finishing."
            headlineClassName="text-[2rem] sm:text-5xl md:text-6xl"
          />

          <nav aria-label="Service category quick links" className="flex flex-wrap gap-2 pt-2">
            {SERVICE_GROUPS.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="inline-flex min-h-11 sm:min-h-9 items-center rounded-2xl sm:rounded-full border border-border bg-paper px-3.5 sm:px-4 py-2 text-[11px] sm:text-xs font-semibold tracking-[0.08em] sm:tracking-[0.12em] uppercase text-ink transition-colors hover:border-ink hover:bg-ink hover:text-pure"
              >
                {g.code}. {g.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Four Service Groups */}
      <div className="divide-y divide-border">
        {SERVICE_GROUPS.map((group, groupIdx) => {
          const isPaperBg = groupIdx % 2 === 0;
          const isReversed = groupIdx % 2 === 1;
          const isSingleService = group.services.length === 1;

          return (
            <section
              key={group.id}
              id={group.id}
              className={cn(
                "scroll-mt-20 sm:scroll-mt-24 py-12 sm:py-16 md:py-24",
                ["field-tint-magenta", "field-tint-cyan", "bg-paper", "bg-pure"][groupIdx % 4]
              )}
            >
              <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 space-y-10 sm:space-y-12">
                {/* Group Overview Header */}
                <div className="grid grid-cols-1 gap-8 lg:gap-12 lg:grid-cols-12 lg:items-center">
                  <div
                    className={cn(
                      "lg:col-span-6 space-y-4 min-w-0",
                      isReversed ? "lg:order-2" : "lg:order-1"
                    )}
                  >
                    <Badge variant={group.accentColor === "yellow" ? "verify" : group.accentColor}>
                      GROUP {group.code}
                    </Badge>
                    <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink break-words">
                      {group.title}
                    </h2>
                    <p className="text-base sm:text-lg font-medium text-ink">{group.tagline}</p>
                    <p className="text-sm sm:text-base leading-relaxed text-ink-secondary">
                      {group.description}
                    </p>
                  </div>

                  <div
                    className={cn(
                      "lg:col-span-6 min-w-0",
                      isReversed ? "lg:order-1" : "lg:order-2"
                    )}
                  >
                    <div
                      className={cn(
                        "relative aspect-[16/10] overflow-hidden rounded-xs border border-border card-shadow",
                        isPaperBg ? "bg-pure" : "bg-paper"
                      )}
                    >
                      <Image
                        src={group.image}
                        alt={group.imageAlt}
                        width={1200}
                        height={750}
                        loading="eager"
                        sizes="(min-width: 1024px) 46vw, 100vw"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Service Cards (Adaptive layout prevents orphan empty columns when length === 1) */}
                {isSingleService ? (
                  <div className="grid grid-cols-1">
                    {group.services.map((svc) => (
                      <article
                        key={svc.id}
                        id={svc.id}
                        className={cn(
                          "scroll-mt-24 rounded-xs border border-border p-5 sm:p-8 card-shadow min-w-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 lg:items-center",
                          isPaperBg ? "bg-pure" : "bg-paper"
                        )}
                      >
                        <div className="lg:col-span-5 space-y-3 min-w-0">
                          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink">
                            {svc.name}
                          </h3>
                          <p className="text-sm sm:text-base leading-relaxed text-ink-secondary">
                            {svc.summary}
                          </p>
                        </div>

                        <div className="lg:col-span-4 min-w-0">
                          <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-ink-muted mb-3">
                            Included Scope
                          </p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                            {svc.applications.map((app) => (
                              <li
                                key={app}
                                className="flex items-start gap-2 text-xs font-medium text-ink-secondary"
                              >
                                <Check
                                  className="h-3.5 w-3.5 text-print-green shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{app}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col xl:flex-row lg:justify-end gap-2 min-w-0">
                          <Button asChild variant="secondary" size="sm" className="w-full sm:flex-1 lg:w-full xl:w-auto">
                            <Link href={`/services/${svc.id}`}>Details</Link>
                          </Button>
                          <Button asChild variant="outline" size="sm" className="w-full sm:flex-1 lg:w-full xl:w-auto">
                            <Link href={`/contact?service=${encodeURIComponent(svc.name)}`}>
                              Request Quote
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            </Link>
                          </Button>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div
                    className={cn(
                      "grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2",
                      group.services.length >= 3 && "lg:grid-cols-3"
                    )}
                  >
                    {group.services.map((svc) => (
                      <article
                        key={svc.id}
                        id={svc.id}
                        className={cn(
                          "scroll-mt-24 flex flex-col justify-between rounded-xs border border-border p-5 sm:p-6 md:p-7 card-shadow min-w-0",
                          isPaperBg ? "bg-pure" : "bg-paper"
                        )}
                      >
                        <div className="space-y-4 min-w-0">
                          <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                            <Link
                              href={`/services/${svc.id}`}
                              className="hover:text-print-red transition-colors"
                            >
                              {svc.name}
                            </Link>
                          </h3>
                          <p className="text-sm leading-relaxed text-ink-secondary">{svc.summary}</p>
                          <ul className="space-y-2 pt-3 border-t border-border/80">
                            {svc.applications.map((app) => (
                              <li
                                key={app}
                                className="flex items-start gap-2 text-xs font-medium text-ink-secondary"
                              >
                                <Check
                                  className="h-3.5 w-3.5 text-print-green shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{app}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-2.5">
                          <Button asChild variant="secondary" size="sm" className="w-full sm:flex-1 lg:w-full xl:flex-1">
                            <Link href={`/services/${svc.id}`}>Service Details</Link>
                          </Button>
                          <Button asChild variant="outline" size="sm" className="w-full sm:flex-1 lg:w-full xl:flex-1">
                            <Link href={`/contact?service=${encodeURIComponent(svc.name)}`}>
                              Request Quote
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            </Link>
                          </Button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {/* Verified Hyderabad Printing FAQ */}
      <section className="bg-paper border-t border-border py-12 sm:py-16 md:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 space-y-10">
          <SectionHeading
            kicker="Common Print Questions"
            headline="HYDERABAD PRINT WORKS FAQ."
            description="Quick details on our Narayanguda print studio, offset, digital, flex, signage, and pre-press workflow."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {VERIFIED_FAQS.map((faq) => (
              <article
                key={faq.question}
                className="rounded-xs border border-border bg-pure p-5 sm:p-7 space-y-2.5 card-shadow"
              >
                <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                  {faq.question}
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
