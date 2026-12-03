import type { MetadataRoute } from "next";
import { eq } from "drizzle-orm";
import { siteConfig } from "@/config/site";
import { SERVICE_PILLARS } from "@/content/services";
import { INDUSTRY_VERTICALS } from "@/content/industries";
import { INSIGHT_ARTICLES } from "@/content/insights";
import { getDb } from "@/db";
import { internalJobs } from "@/db/schema";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/services",
    "/industries",
    "/approach",
    "/insights",
    "/about",
    "/careers",
    "/contact",
    "/legal/privacy-policy",
    "/legal/terms-of-use",
    "/legal/data-protection-dpdp",
    "/legal/recruitment-fraud-alert",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.siteUrl}${route || "/"}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  for (const s of SERVICE_PILLARS) {
    entries.push({
      url: `${siteConfig.siteUrl}/services/${s.slug}`,
      changeFrequency: "monthly",
      priority: 0.9,
    });
  }

  for (const ind of INDUSTRY_VERTICALS) {
    entries.push({
      url: `${siteConfig.siteUrl}/industries/${ind.slug}`,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  for (const art of INSIGHT_ARTICLES) {
    entries.push({
      url: `${siteConfig.siteUrl}/insights/${art.slug}`,
      lastModified: new Date(art.publishedAt),
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  try {
    const db = await getDb();
    const publishedJobs = await db
      .select({ slug: internalJobs.slug, updatedAt: internalJobs.updatedAt })
      .from(internalJobs)
      .where(eq(internalJobs.status, "PUBLISHED"));

    for (const job of publishedJobs) {
      entries.push({
        url: `${siteConfig.siteUrl}/careers/${job.slug}`,
        lastModified: job.updatedAt,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  } catch {
    // Graceful fallback if DB is unavailable at static build time
  }

  return entries;
}
