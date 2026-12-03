import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { siteConfig } from "@/config/site";

export const dynamic = "force-dynamic";

const PUBLIC_ALLOW = [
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
  "/llms.txt",
  "/llms-full.txt",
];

const PRIVATE_DISALLOW = ["/admin/", "/api/"];

export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = ((await headers()).get("host") || "").toLowerCase();
  const isStagingOrLocal =
    host.endsWith(".workers.dev") ||
    host.startsWith("localhost") ||
    host.startsWith("127.0.0.1");

  if (isStagingOrLocal) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: PUBLIC_ALLOW,
        disallow: PRIVATE_DISALLOW,
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "PerplexityBot",
          "Google-Extended",
        ],
        allow: PUBLIC_ALLOW,
        disallow: PRIVATE_DISALLOW,
      },
    ],
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
    host: siteConfig.siteUrl,
  };
}
