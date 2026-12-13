export interface ServiceItem {
  id: string;
  name: string;
  summary: string;
  overview: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  applications: string[];
}

export interface ServiceGroup {
  id: string;
  code: string;
  title: string;
  accentColor: "red" | "cyan" | "yellow" | "green";
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  services: ServiceItem[];
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "print-production",
    code: "01",
    title: "PRINT PRODUCTION",
    accentColor: "red",
    tagline: "Commercial volume, rapid digital turnaround & architectural scale.",
    description:
      "Colour-calibrated offset printing, agile digital printing, and crisp large-format output in Hyderabad tailored to every sheet size, substrate, and campaign schedule.",
    image: "/assets/products/prod-print-production-v4.webp",
    imageAlt:
      "Warm-daylight print studio with a four-colour CMYK sheetfed offset press, proof inspection console, wide-format roll-to-roll printer, and coated paper pallets",
    services: [
      {
        id: "offset-printing",
        name: "Offset Printing",
        summary:
          "Consistent colour accuracy, sharp halftones, and economical unit cost for medium-to-high volume commercial print runs.",
        overview:
          "From our Narayanguda print studio near YMCA, Hyderabad, we handle commercial offset print works including corporate stationery, brochures, product catalogues, books, and brand packaging with calibrated CMYK colour consistency.",
        seoTitle:
          "Offset Printing in Hyderabad | Commercial Print Works — Spectrum Imaging",
        seoDescription:
          "Commercial offset printing in Hyderabad at Spectrum House, Narayanguda (near YMCA). Crisp CMYK brochures, catalogues, corporate stationery, books, and bulk print works.",
        seoKeywords: [
          "Offset printing in Hyderabad",
          "Offset printing works Hyderabad",
          "Commercial offset printing Narayanguda",
          "Bulk offset printing near YMCA Hyderabad",
          "Brand printing offset Hyderabad",
        ],
        applications: [
          "Corporate stationery & letterheads",
          "Annual reports & company profiles",
          "High-volume brochures & flyers",
          "Books, journals & product catalogues",
        ],
      },
      {
        id: "digital-printing",
        name: "Digital Printing",
        summary:
          "Fast-turnaround on-demand printing with sharp detail, ideal for short runs, proofs, and personalised brand editions.",
        overview:
          "Ideal for urgent print runs, variable-data mailers, pitch decks, and pre-press colour proofs in Hyderabad—delivering crisp typography and rich colour saturation without plate setup delays.",
        seoTitle:
          "Digital Printing in Hyderabad | Fast Brand & Document Print — Spectrum Imaging",
        seoDescription:
          "High-resolution digital printing in Hyderabad (Narayanguda, near YMCA). Fast turnaround for short-run brochures, pitch decks, lookbooks, flyers, and colour proofs.",
        seoKeywords: [
          "Digital printing in Hyderabad",
          "Urgent digital printing Narayanguda",
          "Short run brochure printing Hyderabad",
          "Colour digital print shop YMCA Hyderabad",
          "Brand collateral printing Hyderabad",
        ],
        applications: [
          "Short-run lookbooks & portfolios",
          "Presentations, pitch decks & reports",
          "Variable data mailers & certificates",
          "Press proofs & sample mockups",
        ],
      },
      {
        id: "large-format-printing",
        name: "Large-Format Printing",
        summary:
          "High-resolution wide-format output engineered for gallery displays, exhibition backdrops, retail posters, and branding murals.",
        overview:
          "Wide-format printing in Hyderabad for events, exhibitions, retail storefronts, and architectural spaces—producing crisp oversized posters, vinyl graphics, canvas prints, and display panels.",
        seoTitle:
          "Large-Format Printing in Hyderabad | Posters & Vinyl Displays — Spectrum Imaging",
        seoDescription:
          "High-resolution large-format printing in Hyderabad for exhibition backdrops, retail posters, vinyl graphics, canvas prints, and brand displays at Narayanguda.",
        seoKeywords: [
          "Large-format printing in Hyderabad",
          "Wide format vinyl printing Hyderabad",
          "Exhibition backdrop printing Hyderabad",
          "Poster printing Narayanguda Hyderabad",
          "Commercial print works Hyderabad",
        ],
        applications: [
          "Exhibition & gallery posters",
          "Trade-show & event backdrops",
          "Retail window vinyl graphics",
          "Architectural & presentation prints",
        ],
      },
    ],
  },
  {
    id: "creative-prepress",
    code: "02",
    title: "CREATIVE & PRE-PRESS",
    accentColor: "cyan",
    tagline: "Editorial design thinking paired with press-ready technical discipline.",
    description:
      "We bridge visual concepting and mechanical pre-press preparation so every bleed, trap, fold, and ink density hits the press accurately.",
    image: "/assets/products/prod-creative-prepress-v2.webp",
    imageAlt:
      "Full-spectrum colour swatch fan deck used for pre-press proofing and CMYK ink calibration",
    services: [
      {
        id: "graphic-design",
        name: "Graphic Design",
        summary:
          "Editorial layout, brand-aligned typography, and visual hierarchy designed specifically for physical ink, paper weight, and print finishes.",
        overview:
          "Purpose-built graphic design for print and brand communication in Hyderabad—translating your brand identity into print-ready brochures, packaging, stationery, banners, and environmental signage.",
        seoTitle:
          "Print Graphic Design & Brand Layout in Hyderabad — Spectrum Imaging",
        seoDescription:
          "Print-focused graphic design in Hyderabad (Narayanguda) for brochures, catalogues, packaging dielines, brand stationery, and signage layouts.",
        seoKeywords: [
          "Graphic design for print Hyderabad",
          "Brand printing design Hyderabad",
          "Brochure layout design Narayanguda",
          "Packaging graphic design Hyderabad",
        ],
        applications: [
          "Publication & catalogue layout",
          "Brochure & mailer design",
          "Packaging dieline graphics",
          "Corporate stationery & signage artwork",
        ],
      },
      {
        id: "pre-press",
        name: "Pre-Press",
        summary:
          "Technical artwork preparation—colour separation, imposition, trapping, bleed calibration, and digital proof verification before press run.",
        overview:
          "As Spectrum Imaging — The Digital Pre-Press House in Narayanguda, Hyderabad, we prepare files for commercial offset and digital presses with accurate CMYK separation, trapping, imposition, and preflight inspection.",
        seoTitle:
          "Digital Pre-Press Services in Hyderabad | Colour Proofing — Spectrum Imaging",
        seoDescription:
          "Expert digital pre-press house in Narayanguda, Hyderabad. CMYK colour calibration, preflight checks, trapping, imposition, and press-ready PDF preparation.",
        seoKeywords: [
          "Digital pre-press house Hyderabad",
          "Pre-press services Narayanguda Hyderabad",
          "CMYK colour separation proofing Hyderabad",
          "Offset plate & imposition prepress Hyderabad",
        ],
        applications: [
          "CMYK & spot colour calibration",
          "Preflight & resolution verification",
          "Bleed, fold & die-line registration",
          "Press-ready PDF & plate imposition",
        ],
      },
    ],
  },
  {
    id: "packaging-publications",
    code: "03",
    title: "PACKAGING & PUBLICATIONS",
    accentColor: "yellow",
    tagline: "Tactile print objects people keep, unbox, and read.",
    description:
      "From multi-panel brochures and spiral-bound catalogues to rigid structural boxes and editorial books built for lasting physical presence.",
    image: "/assets/products/prod-packaging-boxes-v4.webp",
    imageAlt:
      "Warm stone studio tabletop featuring a matte-black rigid magnetic box, sleeved folding carton, kraft carry bag, and open CMYK geometric catalogue",
    services: [
      {
        id: "brochures-catalogues",
        name: "Brochures & Catalogues",
        summary:
          "Bi-fold, tri-fold, gate-fold, and multi-page product catalogues engineered with balanced paper weights and crisp folds.",
        overview:
          "Custom brochure and catalogue printing in Hyderabad for product launches, real-estate, healthcare, education, and corporate brands—available with matte/gloss lamination and precision creasing.",
        seoTitle:
          "Brochure & Catalogue Printing in Hyderabad — Spectrum Imaging Solutions",
        seoDescription:
          "Tri-fold brochures, bi-fold flyers, and multi-page product catalogue printing in Hyderabad (Narayanguda, near YMCA). Crisp colour reproduction and custom paper finishes.",
        seoKeywords: [
          "Brochure printing in Hyderabad",
          "Catalogue printing Hyderabad",
          "Tri-fold flyer printing Narayanguda",
          "Corporate profile printing Hyderabad",
        ],
        applications: [
          "Product lookbooks & price lists",
          "Company profiles & capability decks",
          "Exhibition handouts & tri-folds",
          "Spiral-bound & saddle-stitched catalogues",
        ],
      },
      {
        id: "books-magazines",
        name: "Books & Magazines",
        summary:
          "Editorial publications produced with attention to paper grain direction, spine geometry, readability, and binding durability.",
        overview:
          "Commercial book and magazine printing in Hyderabad with calibrated ink density across uncoated and art-paper stocks, paired with perfect, saddle-stitch, or wire-o binding.",
        seoTitle:
          "Book & Magazine Printing in Hyderabad — Spectrum Imaging Solutions",
        seoDescription:
          "Commercial book, journal, souvenir, and magazine printing in Hyderabad at Narayanguda. Clean editorial reproduction with perfect binding and finishing.",
        seoKeywords: [
          "Book printing in Hyderabad",
          "Magazine printing Hyderabad",
          "Journal & souvenir printing Narayanguda",
          "Commercial book binding Hyderabad",
        ],
        applications: [
          "Brand monographs & annual editions",
          "Periodicals, journals & magazines",
          "Coffee-table & commemorative books",
          "Training manuals & workbooks",
        ],
      },
      {
        id: "packaging-box-printing",
        name: "Packaging & Box Printing",
        summary:
          "Custom folding cartons, rigid presentation boxes, printed sleeves, and mailer packaging built around your product dimensions.",
        overview:
          "Custom brand packaging and box printing in Hyderabad for retail, food, gifting, cosmetics, and e-commerce—combining structural dielines, crisp offset printing, and protective lamination.",
        seoTitle:
          "Packaging & Custom Box Printing in Hyderabad — Spectrum Imaging Solutions",
        seoDescription:
          "Custom printed packaging boxes, folding cartons, corrugated mailers, and belly bands in Hyderabad (Narayanguda). End-to-end packaging print works.",
        seoKeywords: [
          "Packaging printing in Hyderabad",
          "Custom box printing Hyderabad",
          "Product packaging cartons Narayanguda",
          "Brand packaging printing Hyderabad",
        ],
        applications: [
          "Rigid gift & retail presentation boxes",
          "Corrugated e-commerce mailer boxes",
          "Printed belly bands & product sleeves",
          "Custom folding cartons & labels",
        ],
      },
    ],
  },
  {
    id: "visual-branding",
    code: "04",
    title: "VISUAL BRANDING",
    accentColor: "green",
    tagline: "Environmental presence, signage systems & precision finishing.",
    description:
      "Extend your brand identity from the desktop into flex banners, indoor/outdoor signage works, retail environments, and precision print finishing.",
    image: "/assets/products/prod-visual-signage-v4.webp",
    imageAlt:
      "Spectrum studio signage showcase featuring a roll-up exhibition standee, acrylic, ACP and foam board signs, and vinyl flex banner",
    services: [
      {
        id: "flex-banner-printing",
        name: "Flex & Banner Printing",
        summary:
          "Durable promotional banners, roll-up standees, and event flex displays with vibrant outdoor-ready ink saturation.",
        overview:
          "Fast, weather-resistant flex printing and banner printing works in Hyderabad—ideal for retail promotions, conferences, outdoor hoardings, and roll-up standee displays.",
        seoTitle:
          "Flex & Banner Printing in Hyderabad | Standees & Hoardings — Spectrum Imaging",
        seoDescription:
          "High-impact flex printing and banner printing in Hyderabad (Narayanguda, near YMCA). Star flex, vinyl banners, event backdrops, and roll-up standees.",
        seoKeywords: [
          "Flex printing in Hyderabad",
          "Banner printing works Hyderabad",
          "Star flex printing Narayanguda",
          "Roll-up standee printing Hyderabad",
          "Event flex backdrop YMCA Hyderabad",
        ],
        applications: [
          "Event & conference flex banners",
          "Roll-up & X-banner standees",
          "Outdoor hoardings & promotional flex",
          "Retail storefront campaign backdrops",
        ],
      },
      {
        id: "indoor-outdoor-signage",
        name: "Indoor & Outdoor Signage",
        summary:
          "Clean architectural wayfinding, reception plaques, storefront boards, and directional signage crafted for legibility and finish.",
        overview:
          "Complete indoor and outdoor signage printing works in Hyderabad—covering backlit boards, acrylic & ACP reception signs, vinyl wayfinding graphics, and commercial storefront signage.",
        seoTitle:
          "Signage Printing Works in Hyderabad | Indoor & Outdoor Signs — Spectrum Imaging",
        seoDescription:
          "Commercial signage printing works in Hyderabad at Narayanguda. Backlit storefront boards, acrylic & ACP office signs, vinyl graphics, and wayfinding displays.",
        seoKeywords: [
          "Signage printing works in Hyderabad",
          "Indoor outdoor signage Hyderabad",
          "Office reception signage Narayanguda",
          "Storefront backlit signboard Hyderabad",
          "Brand signage works Hyderabad",
        ],
        applications: [
          "Office reception & brand wall signage",
          "Acrylic, ACP & brushed metal plaques",
          "Corporate wayfinding & directional signs",
          "Storefront fascia & backlit signboards",
        ],
      },
      {
        id: "finishing-binding",
        name: "Finishing & Binding",
        summary:
          "Precision post-press craftsmanship including lamination, scoring, die-cutting, saddle-stitching, spiral wire-o, and perfect binding.",
        overview:
          "Professional print finishing and binding works in Hyderabad—giving printed publications, brochures, packaging, and business cards crisp trims, durable bindings, and tactile protective coatings.",
        seoTitle:
          "Print Finishing & Binding Works in Hyderabad — Spectrum Imaging Solutions",
        seoDescription:
          "Complete print finishing and binding in Narayanguda, Hyderabad: matte/gloss lamination, die-cutting, creasing, wire-o spiral, saddle-stitch, and perfect binding.",
        seoKeywords: [
          "Print finishing and binding Hyderabad",
          "Bookbinding Narayanguda Hyderabad",
          "Lamination and die cutting Hyderabad",
          "Wire-o spiral catalogue binding Hyderabad",
        ],
        applications: [
          "Matte, gloss & soft-touch lamination",
          "Perfect, saddle-stitch & wire-o binding",
          "Custom die-cutting, scoring & creasing",
          "Embossing & precision guillotining",
        ],
      },
    ],
  },
];

export const ALL_TEN_SERVICES = [
  "Offset printing",
  "Digital printing",
  "Large-format printing",
  "Flex and banner printing",
  "Indoor and outdoor signage",
  "Brochures and catalogues",
  "Books and magazines",
  "Packaging and box printing",
  "Pre-press and graphic design",
  "Finishing and binding",
] as const;

export function getAllServicesWithGroup() {
  return SERVICE_GROUPS.flatMap((group) =>
    group.services.map((service) => ({ service, group }))
  );
}

export function getServiceBySlug(slug: string) {
  for (const group of SERVICE_GROUPS) {
    const found = group.services.find((s) => s.id === slug);
    if (found) return { service: found, group };
  }
  return null;
}
