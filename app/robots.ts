import type { MetadataRoute } from "next";

import { site } from "@/lib/site.config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Form uç noktası ve yönetim paneli taranmasın
      disallow: ["/api/", "/admin"],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
