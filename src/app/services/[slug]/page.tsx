import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, MapPin, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import {
  getAllServicesWithGroup,
  getServiceBySlug,
  SERVICE_GROUPS,
} from "@/data/services";
import { buildBreadcrumbJsonLd, buildPageMetadata, getSiteUrl } from "@/lib/seo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export async function generateStaticParams() {
  return getAllServicesWithGroup().map(({ service }) => ({
    slug: service.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getServiceBySlug(slug);
  if (!entry) {
    return buildPageMetadata({
      title: "Service Not Found | Spectrum Imaging Solutions",
      description: BUSINESS_INFO.positioning,
      path: "/services",
    });
  }

  return buildPageMetadata({
    title: entry.service.seoTitle,
    description: entry.service.seoDescription,
    path: `/services/${entry.service.id}`,
    extraKeywords: entry.service.seoKeywords,
  });
}

function ServiceDetailFallback() {
  return (
    <div className="bg-paper min-h-[70vh] py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 space-y-6">
        <div className="h-4 w-48 rounded-xs bg-muted" />
        <div className="h-12 w-3/4 rounded-xs bg-muted" />
        <div className="h-24 w-2/3 rounded-xs bg-muted" />
      </div>
    </div>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <React.Suspense fallback={<ServiceDetailFallback />}>
      <ServiceDetailContent params={params} />
    </React.Suspense>
  );
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getServiceBySlug(slug);

  if (!entry) {
    notFound();
  }

  const { service, group } = entry;
  const baseUrl = getSiteUrl();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Services", path: "/services" },
    { name: service.name, path: `/services/${service.id}` },
  ]);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.name} in Hyderabad`,
    serviceType: service.name,
    description: service.seoDescription,
    url: `${baseUrl}/services/${service.id}`,
    provider: {
      "@id": `${baseUrl}/#organization`,
    },
    areaServed: [
      { "@type": "City", name: "Hyderabad" },
      { "@type": "City", name: "Secunderabad" },
      { "@type": "Place", name: "Narayanguda, Hyderabad" },
      { "@type": "Place", name: "YMCA, Hyderabad" },
      { "@type": "Place", name: "Himayathnagar, Hyderabad" },
      { "@type": "Place", name: "Abids, Hyderabad" },
      { "@type": "Place", name: "Koti, Hyderabad" },
      { "@type": "Place", name: "Kacheguda, Hyderabad" },
      { "@type": "Place", name: "Musheerabad, Hyderabad" },
      { "@type": "Place", name: "Basheerbagh, Hyderabad" },
      { "@type": "Place", name: "Chikkadpally, Hyderabad" },
      { "@type": "AdministrativeArea", name: "Telangana" },
    ],
  };

  const relatedServices = SERVICE_GROUPS.flatMap((g) => g.services)
    .filter((s) => s.id !== service.id)
    .slice(0, 4);

  return (
    <div className="bg-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbJsonLd, serviceJsonLd]),
        }}
      />

      {/* Breadcrumb & Service Hero */}
      <section className="bg-pure border-b border-border py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 space-y-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <Link href="/" className="hover:text-ink transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/services" className="hover:text-ink transition-colors">
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-ink">{service.name}</span>
          </nav>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6 space-y-5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={group.accentColor === "yellow" ? "verify" : group.accentColor}>
                  {group.code} &middot; {group.title}
                </Badge>
                <Badge variant="default">Narayanguda, Hyderabad</Badge>
              </div>

              <h1 className="font-display text-[2rem] sm:text-5xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.02] text-ink break-words">
                {service.name} in Hyderabad.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-ink-secondary">
                {service.overview}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <Link href={`/contact?service=${encodeURIComponent(service.name)}`}>
                    Request {service.name} Quote
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                  <Link href="/services">
                    <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                    All Services
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xs border border-border bg-paper card-shadow">
                <Image
                  src={group.image}
                  alt={group.imageAlt}
                  width={1200}
                  height={750}
                  priority
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications & Local Studio Details */}
      <section className="py-12 sm:py-16 md:py-24 border-b border-border">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-xs border border-border bg-pure p-6 sm:p-8 space-y-5 card-shadow min-w-0">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
              What We Produce Under {service.name}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-ink-secondary">
              {service.summary}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-border">
              {service.applications.map((app) => (
                <li
                  key={app}
                  className="flex items-start gap-2.5 text-sm font-medium text-ink"
                >
                  <Check
                    className="h-4 w-4 text-print-green shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-5 rounded-xs border border-border bg-ink text-paper p-6 sm:p-8 space-y-5 min-w-0">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-print-yellow">
              Local Print Studio &middot; Hyderabad
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-pure">
              {BUSINESS_INFO.name}
            </h2>
            <p className="text-xs sm:text-sm text-paper/80 leading-relaxed flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-print-red shrink-0 mt-0.5" aria-hidden="true" />
              <span>{BUSINESS_INFO.location.verifiedAddress}</span>
            </p>
            <p className="text-xs sm:text-sm text-paper/85 flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-print-cyan shrink-0" aria-hidden="true" />
              <a href={BUSINESS_INFO.contact.phoneHref} className="hover:text-print-cyan">
                {BUSINESS_INFO.contact.phone}
              </a>
              <span className="text-paper/55">&middot; {BUSINESS_INFO.contact.hours}</span>
            </p>
            <p className="text-xs text-paper/65 leading-relaxed">
              Serving commercial brands, designers, publishers, and businesses across
              Narayanguda, YMCA, Himayathnagar, Abids, Koti, Kacheguda, Musheerabad,
              Basheerbagh, Chikkadpally, Secunderabad, and greater Hyderabad.
            </p>
          </aside>
        </div>
      </section>

      {/* Related Print Services */}
      <section className="bg-pure py-12 sm:py-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 space-y-6">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-ink">
            Other Printing &amp; Visual Services in Hyderabad
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedServices.map((rel) => (
              <Link
                key={rel.id}
                href={`/services/${rel.id}`}
                className="group rounded-xs border border-border bg-paper p-5 space-y-2 transition-colors hover:border-ink"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-bold text-ink group-hover:text-print-red transition-colors">
                    {rel.name}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-ink shrink-0" aria-hidden="true" />
                </div>
                <p className="text-xs text-ink-secondary line-clamp-2">{rel.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
