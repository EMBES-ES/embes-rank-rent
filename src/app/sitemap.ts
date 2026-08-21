import type { MetadataRoute } from "next";
import { locations, services } from "@/lib/data";

const BASE_URL = "https://embes.es";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/servicios`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/localidades`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/aviso-legal`, changeFrequency: "yearly", priority: 0.2 },
    {
      url: `${BASE_URL}/politica-privacidad`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/politica-cookies`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];

  const locationPages: MetadataRoute.Sitemap = locations.map((location) => ({
    url: `${BASE_URL}/${location.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const serviceLocationPages: MetadataRoute.Sitemap = services.flatMap(
    (service) =>
      locations.map((location) => ({
        url: `${BASE_URL}/${service.slug}/${location.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.9,
      }))
  );

  return [...staticPages, ...locationPages, ...serviceLocationPages];
}
