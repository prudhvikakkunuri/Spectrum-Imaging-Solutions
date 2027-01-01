import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/business";
import { ALL_TEN_SERVICES } from "@/data/services";
import { GOOGLE_REVIEWS, GOOGLE_REVIEWS_SUMMARY } from "@/data/reviews";

export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined) ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined) ||
    "http://localhost:3000";

  return raw.replace(/\/+$/, "");
}

export const SITE_TITLE_DEFAULT =
  "Spectrum Imaging Solutions | Offset, Brand, Flex & Signage Printing in Hyderabad";

export const SITE_DESCRIPTION_DEFAULT =
  "Spectrum Imaging Solutions (Spectrum House, Narayanguda, near YMCA, Hyderabad) — commercial offset printing, brand printing, digital printing, flex & banner printing, packaging, and signage works serving Narayanguda, Abids, Koti, Himayathnagar, Kacheguda, Musheerabad, Secunderabad, and Hyderabad.";

export const VERIFIED_FAQS = [
  {
    question: "Where is Spectrum Imaging Solutions located in Hyderabad?",
    answer:
      "We are located at Spectrum House, 3-5-170/A/6, Narayanguda Road, Narayanguda (near YMCA), Hyderabad, Telangana 500029—serving clients across Abids, Koti, Himayathnagar, Kacheguda, Musheerabad, Basheerbagh, Chikkadpally, and Secunderabad.",
  },
  {
    question: "What printing and signage services do you offer in Hyderabad?",
    answer:
      "We provide offset printing, digital printing, large-format printing, flex and banner printing, indoor and outdoor signage, brochures and catalogues, books and magazines, packaging and box printing, pre-press and graphic design, and finishing and binding.",
  },
  {
    question: "What are your studio working hours and phone number?",
    answer:
      "Spectrum Imaging Solutions is open Monday through Saturday from 10:00 AM to 11:30 PM. You can call us on 040 6610 6655.",
  },
  {
    question: "Do you handle graphic design and pre-press before printing?",
    answer:
      "Yes. Our digital pre-press house handles layout design, CMYK colour management, bleed and trim preparation, and proof verification before offset, digital, or wide-format production.",
  },
] as const;

export function buildPageMetadata({
  title,
  description,
  path = "/",
  extraKeywords = [],
}: {
  title: string;
  description: string;
  path?: string;
  extraKeywords?: string[];
}): Metadata {
  return {
    title,
    description,
    applicationName: BUSINESS_INFO.name,
    category: "Printing and Visual Communication",
    keywords: [
      "Offset printing in Hyderabad",
      "Brand printing in Hyderabad",
      "Flex printing in Hyderabad",
      "Signage printing works in Hyderabad",
      "Hyderabad print works",
      "Digital printing in Hyderabad",
      "Brochure printing in Hyderabad",
      "Packaging printing in Hyderabad",
      "Large-format printing in Hyderabad",
      "Commercial printing press Hyderabad",
      "Spectrum Imaging Solutions",
      "Spectrum Imaging Narayanguda",
      "The Digital Pre-Press House Hyderabad",
      "Printing in Narayanguda Hyderabad",
      "Printing near YMCA Hyderabad",
      "Printing services in Abids Koti Himayathnagar",
      "Offset and flex printing Kacheguda Musheerabad",
      "Printing press in Secunderabad Hyderabad",
      "Basheerbagh Chikkadpally print works",
      "Banner printing in Hyderabad",
      "Book and magazine printing Hyderabad",
      ...extraKeywords,
    ],
    alternates: {
      canonical: path,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: "en_IN",
      siteName: BUSINESS_INFO.name,
      url: path,
      images: [
        {
          url: "/assets/hero/hero-fallback.webp",
          width: 1600,
          height: 1200,
          alt: "Spectrum Imaging Solutions floating printed products studio composition",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/assets/hero/hero-fallback.webp"],
    },
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  const baseUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${baseUrl}/`,
      },
      ...items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 2,
        name: item.name,
        item: `${baseUrl}${item.path}`,
      })),
    ],
  };
}

export function buildFaqJsonLd(
  items: ReadonlyArray<{ question: string; answer: string }> = VERIFIED_FAQS
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Verified LocalBusiness + WebSite structured data using confirmed facts only.
 */
export function buildVerifiedLocalBusinessJsonLd() {
  const baseUrl = getSiteUrl();

  return [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${baseUrl}/#organization`,
      name: BUSINESS_INFO.name,
      alternateName: `${BUSINESS_INFO.shortName} - ${BUSINESS_INFO.brandDescriptor}`,
      url: baseUrl,
      image: `${baseUrl}/assets/hero/hero-fallback.webp`,
      logo: `${baseUrl}/assets/branding/spectrum-logo.svg`,
      description: BUSINESS_INFO.positioning,
      slogan: BUSINESS_INFO.tagline,
      telephone: "+91-40-6610-6655",
      hasMap: GOOGLE_REVIEWS_SUMMARY.mapsSearchUrl,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "10:00",
          closes: "23:30",
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: BUSINESS_INFO.location.streetAddress,
        addressLocality: `${BUSINESS_INFO.location.locality}, ${BUSINESS_INFO.location.city}`,
        addressRegion: BUSINESS_INFO.location.state,
        postalCode: BUSINESS_INFO.location.postalCode,
        addressCountry: "IN",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: GOOGLE_REVIEWS_SUMMARY.ratingValue,
        reviewCount: GOOGLE_REVIEWS_SUMMARY.reviewCount,
        bestRating: "5",
      },
      review: GOOGLE_REVIEWS.map((r) => ({
        "@type": "Review",
        author: {
          "@type": "Person",
          name: r.author,
        },
        reviewRating: {
          "@type": "Rating",
          ratingValue: String(r.rating),
          bestRating: "5",
        },
        reviewBody: r.quote,
      })),
      knowsAbout: [
        "Offset printing in Hyderabad",
        "Digital printing in Hyderabad",
        "Brand printing",
        "Flex and banner printing",
        "Indoor and outdoor signage printing",
        "Packaging and box printing",
        "Brochure and catalogue printing",
        "Pre-press and graphic design",
      ],
      areaServed: [
        { "@type": "City", name: "Hyderabad" },
        { "@type": "City", name: "Secunderabad" },
        { "@type": "Place", name: "Narayanguda, Hyderabad" },
        { "@type": "Place", name: "YMCA Narayanguda, Hyderabad" },
        { "@type": "Place", name: "Himayathnagar, Hyderabad" },
        { "@type": "Place", name: "Abids, Hyderabad" },
        { "@type": "Place", name: "Koti, Hyderabad" },
        { "@type": "Place", name: "Kacheguda, Hyderabad" },
        { "@type": "Place", name: "Musheerabad, Hyderabad" },
        { "@type": "Place", name: "Basheerbagh, Hyderabad" },
        { "@type": "Place", name: "Chikkadpally, Hyderabad" },
        { "@type": "Place", name: "King Koti, Hyderabad" },
        { "@type": "Place", name: "Nampally, Hyderabad" },
        { "@type": "AdministrativeArea", name: "Telangana" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Printing & Visual Communication Services",
        itemListElement: ALL_TEN_SERVICES.map((serviceName) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: serviceName,
          },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      name: BUSINESS_INFO.name,
      url: baseUrl,
      inLanguage: "en-IN",
    },
  ];
}
