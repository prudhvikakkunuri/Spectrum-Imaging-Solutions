export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  linkLabel?: string;
  linkHref?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-files-prepress",
    question: "What file formats should I send, and what if my artwork isn't print-ready?",
    answer:
      "Press-ready PDF files with embedded fonts, CMYK colour mode, and bleed margins are ideal. If your artwork is still in concept stage or needs bleed, trapping, imposition, or colour separation adjustments, our digital pre-press and graphic design team can inspect and prepare it before production.",
    linkLabel: "Explore Pre-Press & Design",
    linkHref: "/services/pre-press",
  },
  {
    id: "faq-offset-vs-digital",
    question: "Should I choose offset printing or digital printing for my project?",
    answer:
      "Offset printing offers the best unit economics and crisp colour consistency for medium-to-high volume commercial runs like brochures, catalogues, stationery, and books. Digital printing is ideal for short runs, urgent editions, variable-data mailers, pitch decks, and pre-press proofs without plate setup delays.",
    linkLabel: "Compare Print Production Services",
    linkHref: "/services#print-production",
  },
  {
    id: "faq-in-person-proofing",
    question: "Can I review paper stocks, colour proofs, and packaging mockups in person?",
    answer:
      "Yes. You can visit Spectrum House on Narayanguda Road (near YMCA), Hyderabad to inspect physical paper weights, lamination finishes, swatch fans, press proofs, and structural packaging samples before approving bulk production.",
    linkLabel: "Plan a Studio Visit",
    linkHref: "/contact",
  },
  {
    id: "faq-services-scope",
    question: "What printing, packaging, and signage services are handled in-house?",
    answer:
      "We cover 11 connected services across four studio groups: offset, digital, and large-format printing; graphic design and digital pre-press; brochures & catalogues, books & magazines, and packaging/box printing; plus flex banners, indoor/outdoor signage, and finishing & binding.",
    linkLabel: "View All Services",
    linkHref: "/services",
  },
  {
    id: "faq-finishing-binding",
    question: "What finishing and binding options do you offer?",
    answer:
      "Post-press finishing includes matte, gloss, and soft-touch lamination, precision guillotining, scoring, creasing, custom die-cutting, embossing, saddle-stitching, wire-o spiral binding, and perfect binding for durable publications and presentation packaging.",
    linkLabel: "Explore Finishing & Binding",
    linkHref: "/services/finishing-binding",
  },
  {
    id: "faq-location-hours",
    question: "Where are you located, which Hyderabad areas do you serve, and what are your hours?",
    answer:
      "Spectrum House is at 3-5-170/A/6, Narayanguda Road, Narayanguda (near YMCA), Hyderabad, Telangana 500029. We serve clients across Narayanguda, Abids, Koti, Himayathnagar, Kacheguda, Musheerabad, Basheerbagh, Chikkadpally, King Koti, Nampally, and Secunderabad. Studio hours are Monday–Saturday, 10:00 AM – 11:30 PM. Call 040 6610 6655.",
    linkLabel: "Open on Google Maps",
    linkHref: "https://www.google.com/maps/search/Spectrum+Imaging+Narayanguda+Hyderabad",
  },
  {
    id: "faq-get-quote",
    question: "What details should I share to get an accurate print quote?",
    answer:
      "Share your print format or product type, approximate quantity, finished dimensions, preferred paper stock or finish (if known), and whether your artwork is ready or needs pre-press/design support. Our team responds through your quote request or by phone at 040 6610 6655.",
    linkLabel: "Request a Quote",
    linkHref: "/contact",
  },
];
