import React from "react";
import { buildPageMetadata, SITE_TITLE_DEFAULT, SITE_DESCRIPTION_DEFAULT } from "@/lib/seo";
import { HeroSection } from "@/components/hero/HeroSection";
import { IntroSection } from "@/components/home/IntroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { WhySpectrumSection } from "@/components/sections/WhySpectrumSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata = buildPageMetadata({
  title: SITE_TITLE_DEFAULT,
  description: SITE_DESCRIPTION_DEFAULT,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <ServicesSection />
      <ProcessSection variant="teaser" surface="paper" />
      <PortfolioSection />
      <WhySpectrumSection variant="teaser" surface="paper" />
      <ReviewsSection />
      <FinalCtaSection />
    </>
  );
}
