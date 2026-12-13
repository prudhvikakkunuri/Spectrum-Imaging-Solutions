import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Mail, Clock } from "lucide-react";
import { BUSINESS_INFO, NAV_LINKS } from "@/data/business";
import { SERVICE_GROUPS } from "@/data/services";
import { SpectrumLogo } from "@/components/layout/SpectrumLogo";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-ink text-paper border-t border-ink">
      <div className="cmyk-rule" aria-hidden="true">
        <span className="bg-cmyk-cyan" />
        <span className="bg-cmyk-magenta" />
        <span className="bg-cmyk-yellow" />
        <span className="bg-ink-secondary" />
      </div>

      <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 py-12 sm:py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5 min-w-0">
            <Link href="/" className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-print-cyan rounded-sm">
              <SpectrumLogo variant="light" className="h-16 sm:h-20 w-auto" />
            </Link>

            <p className="text-sm leading-relaxed text-paper/75 max-w-sm">
              {BUSINESS_INFO.brandDescriptor} &mdash; offset, digital, large-format, packaging, and
              signage studio in {BUSINESS_INFO.location.displayShort}.
            </p>

            <div className="pt-1">
              <Button asChild variant="accent" className="w-full sm:w-auto">
                <Link href="/contact">
                  Start Your Project <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4 min-w-0">
            <h3 className="font-display text-xs font-bold tracking-[0.18em] uppercase text-paper/50">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-paper/80 transition-colors hover:text-pure"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4 min-w-0">
            <h3 className="font-display text-xs font-bold tracking-[0.18em] uppercase text-paper/50">
              Disciplines
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_GROUPS.map((group) => (
                <li key={group.id}>
                  <Link
                    href={`/services#${group.id}`}
                    className="text-paper/80 transition-colors hover:text-pure"
                  >
                    {group.code}. {group.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-print-cyan transition-colors hover:text-pure"
                >
                  <span>All 10 Services</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact / Location Column */}
          <div className="lg:col-span-3 space-y-4 min-w-0">
            <h3 className="font-display text-xs font-bold tracking-[0.18em] uppercase text-paper/50">
              Studio &amp; Enquiries
            </h3>
            <ul className="space-y-3.5 text-sm text-paper/80">
              <li className="flex items-start gap-2.5 min-w-0">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-print-red" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-medium text-pure">{BUSINESS_INFO.location.building}</p>
                  <p className="text-xs text-paper/75 mt-0.5 leading-relaxed break-words">
                    {BUSINESS_INFO.location.verifiedAddress}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2.5 min-w-0">
                <Phone className="h-4 w-4 shrink-0 mt-0.5 text-print-cyan" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.contact.phoneHref}
                  className="text-sm font-medium text-pure hover:text-print-cyan transition-colors"
                >
                  {BUSINESS_INFO.contact.phone}
                </a>
              </li>
              {/* TODO: Render verified studio email once set in src/data/business.ts */}
              {BUSINESS_INFO.contact.email ? (
                <li className="flex items-start gap-2.5 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 mt-0.5 text-print-yellow" aria-hidden="true" />
                  <a
                    href={`mailto:${BUSINESS_INFO.contact.email}`}
                    className="text-xs text-paper/80 hover:text-print-yellow transition-colors break-words min-w-0"
                  >
                    {BUSINESS_INFO.contact.email}
                  </a>
                </li>
              ) : null}
              <li className="flex items-start gap-2.5 min-w-0">
                <Clock className="h-4 w-4 shrink-0 mt-0.5 text-print-green" aria-hidden="true" />
                <span className="text-xs text-paper/85 break-words min-w-0">
                  {BUSINESS_INFO.contact.hours}
                </span>
              </li>
            </ul>

            {BUSINESS_INFO.contact.socials.length > 0 ? (
              <div className="pt-2 flex flex-wrap gap-3">
                {BUSINESS_INFO.contact.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="text-xs uppercase tracking-wider text-paper/70 hover:text-pure"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-paper/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-paper/55">
          <p>
            {BUSINESS_INFO.name} &mdash; {BUSINESS_INFO.location.displayShort}
          </p>
          <p className="tracking-wider uppercase">
            &ldquo;{BUSINESS_INFO.tagline}&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}
