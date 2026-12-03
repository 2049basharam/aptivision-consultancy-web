import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { INSIGHT_ARTICLES, getInsightBySlug } from "@/content/insights";
import { siteConfig } from "@/config/site";
import { CtaBanner } from "@/components/marketing/CtaBanner";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return INSIGHT_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};
  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    type: "article",
    publishedTime: article.publishedAt,
  });
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.siteUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: "Insights",
            item: `${siteConfig.siteUrl}/insights`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: `${siteConfig.siteUrl}/insights/${article.slug}`,
          },
        ],
      },
      {
        "@type": "Article",
        headline: article.title,
        description: article.excerpt,
        mainEntityOfPage: `${siteConfig.siteUrl}/insights/${article.slug}`,
        articleSection: article.category,
        datePublished: article.publishedAt,
        dateModified: article.publishedAt,
        image: `${siteConfig.siteUrl}/brand/aptivision-og.png`,
        author: {
          "@type": "Person",
          name: article.authorName,
          jobTitle: article.authorRole,
        },
        publisher: { "@id": `${siteConfig.siteUrl}/#organization` },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="bg-surface border-b border-hairline">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-14 lg:py-20 space-y-8">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-brand hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Insights</span>
          </Link>

          <header className="space-y-4 border-b border-hairline pb-8">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-ink-muted">
              <span className="text-brand font-semibold">{article.category}</span>
              <span>&bull;</span>
              <span>{article.publishedAt}</span>
              <span>&bull;</span>
              <span>{article.readTime}</span>
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[40px] font-semibold text-ink leading-[1.18]">
              {article.title}
            </h1>
            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
              {article.excerpt}
            </p>
            <div className="text-xs text-ink-muted pt-1">
              By <strong className="text-ink">{article.authorName}</strong> &mdash;{" "}
              {article.authorRole}
            </div>
          </header>

          {/* Key Takeaways */}
          <div className="bg-surface-tint border border-hairline rounded-xl p-6 space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.1em] text-brand font-semibold">
              Key Takeaways
            </div>
            <ul className="space-y-2 text-sm text-ink-secondary list-disc pl-5">
              {article.keyTakeaways.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>

          {/* Article Body */}
          <div className="space-y-8">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-editorial text-2xl font-semibold text-ink">{sec.heading}</h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-base text-ink-secondary leading-[1.72]">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Related Internal Links */}
          <div className="pt-8 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href={`/services/${article.relatedService.slug}`}
              className="p-5 rounded-xl border border-hairline bg-canvas hover:border-brand transition-colors flex items-center justify-between"
            >
              <div>
                <div className="font-mono text-[11px] uppercase text-ink-muted">
                  Related Practice
                </div>
                <div className="text-sm font-semibold text-ink mt-1">
                  {article.relatedService.label}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-brand" />
            </Link>

            <Link
              href={`/industries/${article.relatedIndustry.slug}`}
              className="p-5 rounded-xl border border-hairline bg-canvas hover:border-brand transition-colors flex items-center justify-between"
            >
              <div>
                <div className="font-mono text-[11px] uppercase text-ink-muted">
                  Related Sector
                </div>
                <div className="text-sm font-semibold text-ink mt-1">
                  {article.relatedIndustry.label}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-brand" />
            </Link>
          </div>
        </div>
      </article>

      <CtaBanner />
    </>
  );
}
