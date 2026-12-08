import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://ceylontable.co.uk",
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
