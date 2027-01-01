export interface TrustHighlight {
  value: string;
  label: string;
  detail: string;
  accent: "cyan" | "magenta" | "yellow" | "green";
  href?: string;
}

export interface PrintProblem {
  code: string;
  title: string;
  description: string;
  impact: string;
  icon: "palette" | "layers" | "clock" | "eyeOff";
}

export interface SolutionComparison {
  code: string;
  problemLabel: string;
  solutionTitle: string;
  solutionDescription: string;
  validationCue: string;
  accent: "cyan" | "red" | "yellow" | "green";
}

export const TRUST_HIGHLIGHTS: TrustHighlight[] = [
  {
    value: "4.8 / 5.0",
    label: "Google Maps Rating",
    detail: "Across 17 verified public reviews",
    accent: "yellow",
    href: "https://www.google.com/maps/search/Spectrum+Imaging+Narayanguda+Hyderabad",
  },
  {
    value: "11 Services",
    label: "Under One Roof",
    detail: "Design, pre-press, print, packaging & signage",
    accent: "cyan",
    href: "/services",
  },
  {
    value: "Mon–Sat",
    label: "10:00 AM – 11:30 PM",
    detail: "Extended studio hours at Spectrum House",
    accent: "magenta",
    href: "/contact",
  },
  {
    value: "Narayanguda",
    label: "Near YMCA, Hyderabad",
    detail: "Serving Abids, Koti, Himayathnagar & Secunderabad",
    accent: "green",
    href: "https://www.google.com/maps/search/Spectrum+Imaging+Narayanguda+Hyderabad",
  },
];

export const PRINT_PROBLEMS: PrintProblem[] = [
  {
    code: "01",
    title: "Colour Drift Between Screen & Paper",
    description:
      "Artwork exported straight from RGB design tools hits the press without proper CMYK separation, trapping, or proofing—leaving brand colours muted or shifted.",
    impact: "Off-brand brochures, packaging & signage",
    icon: "palette",
  },
  {
    code: "02",
    title: "Juggling Separate Print Vendors",
    description:
      "Coordinating one studio for graphic layout, another for offset runs, a third for rigid packaging, and a separate binder multiplies handoffs and file errors.",
    impact: "Extra coordination time & inconsistent quality",
    icon: "layers",
  },
  {
    code: "03",
    title: "Missed Event & Launch Deadlines",
    description:
      "Late-stage preflight rejections, bleed mistakes, and unscheduled press queues derail exhibitions, product launches, and corporate rollouts.",
    impact: "Costly reprints & rushed presentations",
    icon: "clock",
  },
  {
    code: "04",
    title: "Blind Ordering Without Proofing",
    description:
      "Approving bulk print runs from a phone screen makes it impossible to judge paper grain, GSM weight, lamination texture, or folding tolerances.",
    impact: "Unexpected finish once cartons arrive",
    icon: "eyeOff",
  },
];

export const SOLUTION_COMPARISONS: SolutionComparison[] = [
  {
    code: "01",
    problemLabel: "Colour drift & file errors",
    solutionTitle: "Digital Pre-Press House Discipline",
    solutionDescription:
      "Dedicated preflight inspection, CMYK & spot-colour separation, bleed/trim calibration, and imposition before a single sheet goes to press.",
    validationCue: "Verified across uncoated, coated & wide-format stocks",
    accent: "cyan",
  },
  {
    code: "02",
    problemLabel: "Fragmented multi-vendor handoffs",
    solutionTitle: "End-to-End Studio Ownership",
    solutionDescription:
      "Graphic design, commercial offset, agile digital, large-format flex, custom packaging, indoor/outdoor signage, and binding handled together.",
    validationCue: "“One stop destination for all large format & offset printing and signage solutions” — Nagender Singh",
    accent: "red",
  },
  {
    code: "03",
    problemLabel: "Tight schedules & launch risk",
    solutionTitle: "Right-Sized Production & Extended Hours",
    solutionDescription:
      "Match short runs to digital and bulk volumes to offset with open Mon–Sat studio access until 11:30 PM at Spectrum House, Narayanguda.",
    validationCue: "“Quality service with in time deliveries....” — Rajarajeshwari Construction Co",
    accent: "yellow",
  },
  {
    code: "04",
    problemLabel: "Approving prints blind",
    solutionTitle: "In-Person Stock & Proof Reviews",
    solutionDescription:
      "Visit Spectrum House near YMCA to inspect paper weights, swatch fans, colour proofs, packaging dielines, and binding finishes before production.",
    validationCue: "“Quick service and best price” — Anil Sarvaria",
    accent: "green",
  },
];
