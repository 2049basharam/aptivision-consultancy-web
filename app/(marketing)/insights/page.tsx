import React from "react";
import type { Metadata } from "next";
import { INSIGHT_ARTICLES } from "@/content/insights";
import { InsightsClientGrid } from "@/components/marketing/InsightsClientGrid";
import { CtaBanner } from "@/components/marketing/CtaBanner";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "HR & Workforce Insights",
  description:
    "Read Aptivision Consultancy briefings on India GCC recruitment, Labour Code compliance, compensation trends, and structured hiring methodologies.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <section className="border-b border-hairline bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20 space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand font-semibold">
            Insights &amp; Briefings
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-ink max-w-4xl leading-[1.14]">
            Workforce Intelligence, Market Guides, and Hiring Perspectives
          </h1>
          <p className="text-lg text-ink-secondary max-w-3xl leading-relaxed">
            Practical briefings on India&rsquo;s Global Capability Center landscape, specialist
            compensation dynamics, structured hiring practices, and evolving labour compliance.
          </p>
        </div>
      </section>

      <section className="bg-surface border-b border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14">
          <InsightsClientGrid articles={INSIGHT_ARTICLES} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
