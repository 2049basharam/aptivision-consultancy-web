import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INDUSTRY_VERTICALS } from "@/content/industries";
import { CtaBanner } from "@/components/marketing/CtaBanner";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Industries Served",
  description:
    "Sector-specific executive search, Project RPO, and specialized contract staffing across GCCs, Technology, BFSI, and Engineering.",
  path: "/industries",
});

export default function IndustriesOverviewPage() {
  return (
    <>
      <section className="border-b border-hairline bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand font-semibold">
              Industries Served
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-ink leading-[1.14]">
              Domain-Focused Workforce Expertise Across Core Growth Sectors
            </h1>
            <p className="text-lg text-ink-secondary leading-relaxed">
              Different industries face distinct regulatory, technical, and leadership bottlenecks.
              Our vertical practices align domain knowledge with structured talent mapping.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-hairline bg-surface-tint">
              <img
                src="/images/industries-overview-hero.webp"
                alt="Panoramic glass corporate atrium connecting multi-sector enterprise towers"
                className="w-full h-full object-cover"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {INDUSTRY_VERTICALS.map((ind) => (
            <div
              key={ind.slug}
              className="bg-canvas border border-hairline rounded-xl p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <h2 className="font-editorial text-2xl font-semibold text-ink">{ind.name}</h2>
                <p className="text-sm text-ink-secondary leading-relaxed">{ind.summary}</p>
                <div className="pt-2">
                  <div className="font-mono text-xs uppercase text-ink-muted mb-2">
                    Representative Roles
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {ind.rolesWeSupport.slice(0, 4).map((role) => (
                      <span
                        key={role}
                        className="text-xs bg-surface border border-hairline px-2.5 py-1 rounded text-ink-secondary"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-hairline flex items-center justify-between">
                <Link
                  href={`/industries/${ind.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                >
                  <span>Explore Sector Practice</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={`/contact?industry=${ind.slug}`}
                  className="text-xs font-medium text-ink-muted hover:text-ink"
                >
                  Discuss Sector Hiring &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
