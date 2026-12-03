import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/services",
          "/services/",
          "/industries",
          "/industries/",
          "/approach",
          "/insights",
          "/insights/",
          "/about",
          "/careers",
          "/careers/",
          "/contact",
          "/legal/",
        ],
        disallow: ["/admin/", "/api/"],
      },
    ],
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
  };
}
