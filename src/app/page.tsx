import React from "react";
import { buildPageMetadata, SITE_TITLE_DEFAULT, SITE_DESCRIPTION_DEFAULT } from "@/lib/seo";
import { HeroSection } from "@/components/hero/HeroSection";
import { SocialProofSection } from "@/components/home/SocialProofSection";
import { ProblemSection } from "@/components/home/ProblemSection";
import { SolutionValidationSection } from "@/components/home/SolutionValidationSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { FaqSection } from "@/components/home/FaqSection";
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
      <SocialProofSection />
      <ProblemSection />
      <SolutionValidationSection />
      <ServicesSection />
      <ProcessSection variant="full" surface="paper" />
      <PortfolioSection />
      <ReviewsSection surface="paper" />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
