"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Phone, Plus, Minus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faq";
import { BUSINESS_INFO } from "@/data/business";
import { buildFaqJsonLd } from "@/lib/seo";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const faqJsonLd = buildFaqJsonLd(
    FAQ_ITEMS.map((item) => ({ question: item.question, answer: item.answer }))
  );

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative bg-pure py-14 sm:py-20 md:py-28 lg:py-32 border-b border-border/70"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-6">
            <SectionHeading
              id="faq-heading"
              kicker="Frequently Asked Questions"
              headline="CLEAR ANSWERS BEFORE YOU PRINT."
              headlineClassName="text-[1.75rem] sm:text-4xl md:text-5xl lg:text-[3.1rem]"
              description="Everything you need to know about preparing artwork, choosing offset vs. digital, proofing paper stocks at Spectrum House, and requesting a quote."
            />

            <div className="rounded-2xl bg-[#fff0bd] p-5 sm:p-6 space-y-4">
              <div className="space-y-1">
                <p className="font-display text-sm font-bold text-ink">
                  Have a specific print spec or custom box size?
                </p>
                <p className="text-xs leading-relaxed text-ink-secondary">
                  Speak directly with our team at Spectrum House, Narayanguda (Mon–Sat, 10:00 AM –
                  11:30 PM).
                </p>
              </div>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5">
                <Button asChild size="sm" variant="primary" className="w-full sm:w-auto">
                  <Link href="/contact">Ask Our Team</Link>
                </Button>
                <Button asChild size="sm" variant="outline" className="w-full sm:w-auto">
                  <a href={BUSINESS_INFO.contact.phoneHref}>
                    <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {BUSINESS_INFO.contact.phone}
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Right Accessible Accordion */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-border border-y border-border">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openId === item.id;
                const panelId = `${item.id}-panel`;
                const buttonId = `${item.id}-button`;
                const isExternal = item.linkHref?.startsWith("http");

                return (
                  <div key={item.id} className={cn("group px-3 sm:px-5 transition-colors", isOpen && "bg-[#e2f6fd]")}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className="flex w-full items-start justify-between gap-4 py-5 sm:py-6 text-left transition-colors hover:text-print-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-print-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-pure cursor-pointer"
                      >
                        <span className="flex items-start gap-3.5 sm:gap-5 min-w-0">
                          <span
                            className={cn(
                              "mt-1 font-display text-xs font-extrabold tracking-[0.18em] tabular-nums shrink-0",
                              isOpen ? "text-print-red" : "text-ink-muted"
                            )}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="font-display text-base sm:text-lg font-bold leading-snug text-ink group-hover:text-print-red transition-colors">
                            {item.question}
                          </span>
                        </span>

                        <span
                          aria-hidden="true"
                          className={cn(
                            "mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                            isOpen
                              ? "border-[#c30f6e] bg-[#c30f6e] text-white"
                              : "border-border bg-paper text-ink group-hover:border-ink"
                          )}
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isOpen}
                      className="pb-6 pl-8 sm:pl-11 pr-2 sm:pr-10 space-y-3"
                    >
                      <p className="text-sm sm:text-base leading-relaxed text-ink-secondary">
                        {item.answer}
                      </p>

                      {item.linkHref && item.linkLabel ? (
                        isExternal ? (
                          <a
                            href={item.linkHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-print-red hover:text-ink transition-colors"
                          >
                            <span>{item.linkLabel}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            href={item.linkHref}
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-print-red hover:text-ink transition-colors"
                          >
                            <span>{item.linkLabel}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </Link>
                        )
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
