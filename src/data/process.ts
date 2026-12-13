export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  accent: string;
}

export const PRODUCTION_PROCESS: ProcessStep[] = [
  {
    step: "01",
    title: "CREATIVE",
    subtitle: "Design and artwork preparation.",
    description:
      "Visual hierarchy, editorial typography, structural dielines, and paper stock selection aligned to how the finished piece feels in hand.",
    accent: "#2479C7",
  },
  {
    step: "02",
    title: "PRE-PRESS",
    subtitle: "Artwork preparation for production.",
    description:
      "Rigorous preflight inspection, CMYK colour management, bleed & trim calibration, imposition, and press-proof verification.",
    accent: "#C93326",
  },
  {
    step: "03",
    title: "PRINT",
    subtitle: "Offset, digital and large-format printing.",
    description:
      "Controlled ink density and sharp registration across sheet-fed offset runs, agile digital presses, and wide-format media.",
    accent: "#F4B942",
  },
  {
    step: "04",
    title: "FINISH",
    subtitle: "Binding, finishing and final presentation.",
    description:
      "Precision guillotining, creasing, die-cutting, lamination, wire-o, saddle-stitch, or perfect binding ready for presentation.",
    accent: "#1B7E5C",
  },
];
