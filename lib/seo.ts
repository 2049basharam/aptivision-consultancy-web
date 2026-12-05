import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export function buildPageMetadata(params: {
  title: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const fullTitle =
    params.absoluteTitle || `${params.title} | ${siteConfig.name}`;
  const ogAlt =
    params.title === siteConfig.name
      ? `${siteConfig.name} — Talent Acquisition, RPO & Niche Tech Staffing`
      : `${siteConfig.name} — ${params.title}`;

  return {
    title: params.absoluteTitle ? { absolute: params.absoluteTitle } : params.title,
    description: params.description,
    alternates: { canonical: params.path },
    openGraph: {
      type: params.type ?? "website",
      locale: "en_IN",
      url: params.path,
      siteName: siteConfig.name,
      title: fullTitle,
      description: params.description,
      ...(params.publishedTime ? { publishedTime: params.publishedTime } : {}),
      images: [
        {
          url: "/brand/aptivision-og.png",
          type: "image/png",
          width: 1200,
          height: 630,
          alt: ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: params.description,
      images: ["/brand/aptivision-og.png"],
    },
  };
}
