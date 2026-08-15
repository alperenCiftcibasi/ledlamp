import type { MetadataRoute } from "next";

import { services } from "@/lib/services";
import { site } from "@/lib/site.config";

/** Statik sayfalar + 10 hizmet sayfası. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/hizmetler", priority: 0.9, changeFrequency: "monthly" },
    { path: "/galeri", priority: 0.8, changeFrequency: "weekly" },
    { path: "/nasil-calisir", priority: 0.7, changeFrequency: "monthly" },
    { path: "/hakkimizda", priority: 0.6, changeFrequency: "monthly" },
    { path: "/iletisim", priority: 0.7, changeFrequency: "monthly" },
    { path: "/teklif-al", priority: 0.9, changeFrequency: "monthly" },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${site.url}${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...services.map((service) => ({
      url: `${site.url}/hizmetler/${service.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
