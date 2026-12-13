export type PortfolioCategoryId =
  | "all"
  | "brochures-catalogues"
  | "books-magazines"
  | "packaging"
  | "business-printing"
  | "large-format"
  | "signage";

export interface PortfolioCategory {
  id: PortfolioCategoryId;
  label: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategoryId, "all">;
  categoryLabel: string;
  isMockup: true;
  badgeText: string;
  description: string;
  printSpecs: string[];
  image: string;
  imageAlt: string;
  aspectClass: string;
  featuredOnHome?: boolean;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  { id: "all", label: "All Work" },
  { id: "brochures-catalogues", label: "Brochures and catalogues" },
  { id: "books-magazines", label: "Books and magazines" },
  { id: "packaging", label: "Packaging" },
  { id: "business-printing", label: "Business printing" },
  { id: "large-format", label: "Large-format printing" },
  { id: "signage", label: "Signage" },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "demo-brochures-01",
    title: "Multi-Page Corporate Brochure & Infographic Booklet",
    category: "brochures-catalogues",
    categoryLabel: "Brochures and catalogues",
    isMockup: true,
    badgeText: "Demonstration Mockup",
    description:
      "Clean multi-page brochure and booklet layout showcasing sharp typography, colour infographic charts, and saddle-stitched or perfect-bound presentation.",
    printSpecs: [
      "Format: Multi-page corporate brochures & catalogues",
      "Stock: Matte & silk coated commercial paper stocks",
      "Process: 4-colour CMYK offset or short-run digital",
    ],
    image: "/assets/portfolio/portfolio-brochures-v3.webp",
    imageAlt:
      "Spectrum editorial brochure spread, folded menu leaflet, corporate stationery, open catalogue, and coordinated packaging pieces",
    aspectClass: "aspect-[4/3]",
    featuredOnHome: true,
  },
  {
    id: "demo-books-01",
    title: "Full-Bleed Editorial Magazine & Lookbook Spreads",
    category: "books-magazines",
    categoryLabel: "Books and magazines",
    isMockup: true,
    badgeText: "Demonstration Mockup",
    description:
      "Glossy and matte editorial publication spreads printed with accurate skin tones, deep ink blacks, and durable spine binding.",
    printSpecs: [
      "Format: Magazines, lookbooks & annual editions",
      "Binding: Perfect bound, thread-sewn, or wire-o",
      "Finish: Matte, gloss, or soft-touch cover lamination",
    ],
    image: "/assets/portfolio/portfolio-books-v2.webp",
    imageAlt:
      "Hands flipping through full-bleed photography spreads inside a printed magazine",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "demo-packaging-01",
    title: "Custom Corrugated & Die-Cut Mailer Packaging",
    category: "packaging",
    categoryLabel: "Packaging",
    isMockup: true,
    badgeText: "Demonstration Mockup",
    description:
      "Clean matte-white and natural kraft corrugated cartons engineered for e-commerce shipping, retail unboxing, and custom brand sleeves.",
    printSpecs: [
      "Structure: Die-cut corrugated mailers & folding cartons",
      "Options: Custom outer/inner print & protective lamination",
      "Application: Retail, gifting & product launches",
    ],
    image: "/assets/portfolio/portfolio-packaging-v2.webp",
    imageAlt:
      "Open matte-white corrugated packaging box with natural kraft interior flaps",
    aspectClass: "aspect-square",
  },
  {
    id: "demo-business-01",
    title: "CMYK Visiting Cards & Embossed Corporate Stationery",
    category: "business-printing",
    categoryLabel: "Business printing",
    isMockup: true,
    badgeText: "Demonstration Mockup",
    description:
      "Full-colour geometric visiting cards paired with embossed letterheads, envelopes, stitched notebooks, and metallic finish swatch options.",
    printSpecs: [
      "Items: Visiting cards, letterheads & corporate envelopes",
      "Detailing: Blind embossing, scoring & metallic foil finishes",
      "Stock: Heavyweight matte, art card & textured cotton stocks",
    ],
    image: "/assets/portfolio/portfolio-business-v4.webp",
    imageAlt:
      "Spectrum full-colour CMYK geometric visiting cards alongside debossed cotton letterhead, envelopes, stitched notebook, and metallic foil swatch fan",
    aspectClass: "aspect-[5/4]",
    featuredOnHome: true,
  },
  {
    id: "demo-large-format-01",
    title: "Wide-Format Vinyl Banner & Exhibition Printing",
    category: "large-format",
    categoryLabel: "Large-format printing",
    isMockup: true,
    badgeText: "Demonstration Mockup",
    description:
      "Roll-to-roll wide-format output engineered for vibrant event banners, trade-show backdrops, retail posters, and promotional flex prints.",
    printSpecs: [
      "Output: High-resolution wide-format CMYK printing",
      "Media: Star flex, vinyl, backlit film & poster stock",
      "Application: Exhibitions, events & retail campaigns",
    ],
    image: "/assets/portfolio/portfolio-large-format-v3.webp",
    imageAlt:
      "Wide-format roll-to-roll commercial printer producing full-colour vinyl banners and flex graphics in the print workshop",
    aspectClass: "aspect-[16/9]",
    featuredOnHome: true,
  },
  {
    id: "demo-signage-01",
    title: "Outdoor Hoardings, Facade Boards & Display Signage",
    category: "signage",
    categoryLabel: "Signage",
    isMockup: true,
    badgeText: "Demonstration Mockup",
    description:
      "High-visibility outdoor hoardings, storefront signboards, and indoor acrylic/ACP directional signage built for crisp daylight legibility.",
    printSpecs: [
      "Formats: Outdoor hoardings, backlit boards & ACP signs",
      "Substrates: Vinyl-mounted board, acrylic & weatherproof flex",
      "Scope: Commercial storefronts, receptions & wayfinding",
    ],
    image: "/assets/portfolio/portfolio-signage-v2.webp",
    imageAlt:
      "Double-sided rectangular outdoor commercial billboard display mounted on a steel pylon",
    aspectClass: "aspect-[4/3]",
  },
];
