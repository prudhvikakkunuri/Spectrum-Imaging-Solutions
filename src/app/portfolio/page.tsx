import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { PortfolioGallery } from "@/components/portfolio/PortfolioGallery";
import { Button } from "@/components/ui/button";

export const metadata = buildPageMetadata({
  title: "Portfolio | Print, Packaging, Flex & Signage Showcase — Hyderabad",
  description:
    "Browse Spectrum Imaging Solutions demonstration mockups across brochures and catalogues, books and magazines, packaging, business brand printing, large-format flex printing, and signage works in Hyderabad.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Portfolio", path: "/portfolio" },
  ]);

  return (
    <div className="bg-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="bg-pure border-b border-border py-12 sm:py-16 md:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 space-y-6">
          <SectionHeading
            kicker="Portfolio Showcase"
            headline="CURATED PRINT &amp; PACKAGING DEMONSTRATIONS."
            description="Filter by print discipline to inspect Spectrum demonstration mockups across paper finishes, binding structures, packaging sleeves, and spatial signage."
            headlineClassName="text-[2rem] sm:text-5xl md:text-6xl"
          />
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-24 border-b border-border">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14">
          <PortfolioGallery variant="full" />
        </div>
      </section>

      <section className="bg-pure py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-ink">
              Want Physical Paper &amp; Print Samples?
            </h2>
            <p className="text-sm md:text-base text-ink-secondary">
              Connect with our studio near YMCA, Hyderabad to discuss stock weights, proofs, and
              custom mockups for your upcoming print run.
            </p>
          </div>
          <Button asChild size="lg" className="w-full sm:w-auto shrink-0">
            <Link href="/contact">
              Start Your Project <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
