import React from "react";
import { buildPageMetadata, SITE_TITLE_DEFAULT, SITE_DESCRIPTION_DEFAULT } from "@/lib/seo";
import { HeroSection } from "@/components/hero/HeroSection";
import { IntroSection } from "@/components/home/IntroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { PortfolioPreviewSection } from "@/components/home/PortfolioPreviewSection";
import { WhySpectrumSection } from "@/components/home/WhySpectrumSection";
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
      <ProcessSection />
      <PortfolioPreviewSection />
      <WhySpectrumSection />
      <ReviewsSection />
      <FinalCtaSection />
    </>
  );
}
