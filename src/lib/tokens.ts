export const CMYK_COLORS = {
  cyan: {
    name: "Cyan",
    shortCode: "C",
    hex: "#009FE3",
    cssVar: "var(--cmyk-cyan)",
  },
  magenta: {
    name: "Magenta",
    shortCode: "M",
    hex: "#D92B7F",
    cssVar: "var(--cmyk-magenta)",
  },
  yellow: {
    name: "Yellow",
    shortCode: "Y",
    hex: "#F4B942",
    cssVar: "var(--cmyk-yellow)",
  },
  key: {
    name: "Key",
    shortCode: "K",
    hex: "#171717",
    cssVar: "var(--cmyk-key)",
  },
} as const;

export type CmykPlateKey = keyof typeof CMYK_COLORS;

export const CMYK_ACCENT_SEQUENCE: readonly CmykPlateKey[] = [
  "cyan",
  "magenta",
  "yellow",
  "key",
] as const;

export const TYPOGRAPHY_ROLES = {
  eyebrow: "eyebrow-label font-serif italic",
  headline: "section-headline font-display font-extrabold tracking-[-0.03em]",
  body: "font-sans text-ink-secondary",
} as const;
