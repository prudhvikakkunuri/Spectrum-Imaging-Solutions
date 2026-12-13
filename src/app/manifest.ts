import type { MetadataRoute } from "next";
import { BUSINESS_INFO } from "@/data/business";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BUSINESS_INFO.name,
    short_name: BUSINESS_INFO.shortName,
    description: BUSINESS_INFO.positioning,
    start_url: "/",
    display: "standalone",
    background_color: "#F4F2ED",
    theme_color: "#171717",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
