import type { MetadataRoute } from "next";
import { getAllServicesWithGroup } from "@/data/services";
import { getSiteUrl } from "@/lib/seo";

const LAST_UPDATED = new Date("2026-12-13T00:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  const serviceRoutes: MetadataRoute.Sitemap = getAllServicesWithGroup().map(
    ({ service, group }) => ({
      url: `${baseUrl}/services/${service.id}`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [`${baseUrl}${group.image}`],
    })
  );

  return [
    {
      url: `${baseUrl}/`,
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${baseUrl}/assets/hero/hero-fallback.webp`,
        `${baseUrl}/assets/machinery/studio-print-craft-v2.webp`,
        `${baseUrl}/assets/machinery/studio-finishing-press-v3.webp`,
      ],
    },
    {
      url: `${baseUrl}/about`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [`${baseUrl}/assets/branding/spectrum-house-signage.webp`],
    },
    {
      url: `${baseUrl}/services`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [
        `${baseUrl}/assets/products/prod-print-production-v4.webp`,
        `${baseUrl}/assets/products/prod-creative-prepress-v2.webp`,
        `${baseUrl}/assets/products/prod-packaging-boxes-v4.webp`,
        `${baseUrl}/assets/products/prod-visual-signage-v4.webp`,
      ],
    },
    ...serviceRoutes,
    {
      url: `${baseUrl}/portfolio`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [
        `${baseUrl}/assets/portfolio/portfolio-brochures-v4.webp`,
        `${baseUrl}/assets/portfolio/portfolio-books-v3.webp`,
        `${baseUrl}/assets/portfolio/portfolio-packaging-v3.webp`,
        `${baseUrl}/assets/portfolio/portfolio-business-v5.webp`,
        `${baseUrl}/assets/portfolio/portfolio-large-format-v4.webp`,
        `${baseUrl}/assets/portfolio/portfolio-signage-v3.webp`,
      ],
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];
}
