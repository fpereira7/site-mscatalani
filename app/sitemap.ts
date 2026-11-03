import type { MetadataRoute } from "next";
import { getServicePath, servicePages } from "@/lib/services";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: site.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${site.url}/servicos`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...servicePages.map((page) => ({
      url: `${site.url}${getServicePath(page.slug)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
