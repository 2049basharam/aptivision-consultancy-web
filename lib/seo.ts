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
  const ogImage = `${siteConfig.siteUrl}/brand/aptivision-og.png`;

  return {
    title: params.absoluteTitle ? { absolute: params.absoluteTitle } : params.title,
    description: params.description,
    alternates: { canonical: params.path },
    openGraph: {
      type: params.type ?? "website",
      locale: "en_IN",
      url: `${siteConfig.siteUrl}${params.path === "/" ? "" : params.path}`,
      siteName: siteConfig.name,
      title: fullTitle,
      description: params.description,
      ...(params.publishedTime ? { publishedTime: params.publishedTime } : {}),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — ${params.title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: params.description,
      images: [ogImage],
    },
  };
}
