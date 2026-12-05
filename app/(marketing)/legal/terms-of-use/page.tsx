import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Use",
  description:
    "Terms of Use governing access to www.aptivisionconsultancy.com, intellectual property, and non-binding informational disclaimers.",
  path: "/legal/terms-of-use",
});

export default function TermsOfUsePage() {
  return (
    <div className="bg-surface border-b border-hairline">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-14 lg:py-20 space-y-6 text-sm text-ink-secondary leading-relaxed">
        <p className="font-mono text-xs uppercase tracking-[0.1em] text-brand font-semibold">
          Legal &amp; Governance
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-ink">
          Terms of Use
        </h1>
        <p className="font-mono text-xs text-ink-muted">
          Effective Date: December 2, 2026 &bull; {siteConfig.legalEntityName}
        </p>

        <section className="space-y-2 pt-2">
          <h2 className="text-lg font-semibold text-ink">1. Informational Purpose</h2>
          <p>
            Content published on <code>{siteConfig.domain}</code> is provided for general B2B
            informational purposes. Briefings discussing Indian Labour Codes, compensation, or
            data-protection frameworks do not constitute formal legal or tax advice. Commercial
            engagements are governed exclusively by executed Master Service Agreements (MSAs).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-ink">2. Intellectual Property</h2>
          <p>
            The Aptivision Consultancy name, geometric monogram, service frameworks, and written
            insights remain the proprietary property of {siteConfig.legalEntityName}.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-ink">3. Governing Law</h2>
          <p>
            These Terms are governed by the laws of India, with courts in Hyderabad, Telangana
            holding exclusive jurisdiction over disputes arising from website use.
          </p>
        </section>
      </div>
    </div>
  );
}
