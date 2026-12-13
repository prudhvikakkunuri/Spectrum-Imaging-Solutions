export const BUSINESS_INFO = {
  name: "Spectrum Imaging Solutions",
  shortName: "Spectrum Imaging",
  brandDescriptor: "The Digital Pre-Press House",
  concept: "PRINT MEETS ART",
  tagline: "WE MAKE PRINT COME ALIVE.",
  positioning:
    "A complete printing and visual communication partner, bringing together creative design, pre-press, print production, packaging, signage and finishing.",
  location: {
    building: "Spectrum House",
    streetAddress: "Spectrum House, 3-5-170/A/6, Narayanguda Road",
    locality: "Narayanguda",
    landmark: "YMCA",
    city: "Hyderabad",
    state: "Telangana",
    postalCode: "500029",
    country: "India",
    displayShort: "Narayanguda (near YMCA), Hyderabad",
    displayFull: "Narayanguda, Hyderabad, Telangana 500029",
    verifiedAddress:
      "Spectrum House, 3-5-170/A/6, Narayanguda Road, Narayanguda, Hyderabad, Telangana 500029",
  },
  contact: {
    phone: "040 6610 6655",
    phoneHref: "tel:+914066106655",
    hours: "Monday–Saturday, 10:00 AM – 11:30 PM",
    // TODO: Populate with verified business WhatsApp number when supplied (e.g. "+91 ...")
    whatsapp: null as string | null,
    // TODO: Populate with verified studio email address when supplied
    email: null as string | null,
    // TODO: Only populate social links when real business account URLs are provided
    socials: [] as ReadonlyArray<{ label: string; href: string }>,
  },
  hero: {
    headlineLines: ["WE MAKE", "PRINT", "COME ALIVE."],
    supportingText:
      "From creative design to exceptional print production, we bring your ideas to life with precision, colour and craftsmanship.",
    primaryCta: { label: "EXPLORE OUR WORK", href: "/portfolio" },
    secondaryCta: { label: "GET A QUOTE", href: "/contact" },
    serviceDescriptor: "OFFSET PRINTING / DIGITAL PRINTING / PACKAGING / SIGNAGE",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const VERIFIED_CAPABILITIES = [
  {
    code: "01",
    title: "End-to-End Studio Ownership",
    description:
      "From initial layout design and colour-managed pre-press through print production, structural packaging, and precision binding under one roof.",
  },
  {
    code: "02",
    title: "Colour Precision & Tactile Craft",
    description:
      "Consistent CMYK reproduction across uncoated cotton stocks, coated art papers, rigid boards, and large-format display media.",
  },
  {
    code: "03",
    title: "Offset, Digital & Large-Format Agility",
    description:
      "Right-sized production matched to your run length—whether short-run variable digital editions, commercial offset runs, or architectural signage.",
  },
  {
    code: "04",
    title: "Narayanguda Studio, Hyderabad",
    description:
      "Visit Spectrum House on Narayanguda Road (near YMCA) for physical paper-stock reviews, press proofs, packaging mockups, and dependable project coordination.",
  },
] as const;
