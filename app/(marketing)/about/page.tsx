import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, MapPin, Mail, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { CtaBanner } from "@/components/marketing/CtaBanner";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us | Leadership & Governance",
  description:
    "Learn about Aptivision Consultancy, our Hyderabad headquarters, leadership, and commitment to ethical Indian and international talent consulting.",
  path: "/about",
});

export default function AboutPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${siteConfig.siteUrl}/about#page`,
        url: `${siteConfig.siteUrl}/about`,
        name: "About Aptivision Consultancy",
        about: { "@id": `${siteConfig.siteUrl}/#organization` },
      },
      {
        "@type": "Person",
        name: siteConfig.contact.founderName,
        jobTitle: siteConfig.contact.founderTitle,
        worksFor: { "@id": `${siteConfig.siteUrl}/#organization` },
        email: siteConfig.contact.email,
        sameAs: [siteConfig.contact.founderLinkedIn],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <section className="border-b border-hairline bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand font-semibold">
              About Aptivision Consultancy
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-ink leading-[1.14]">
              Built on Engineering Precision. Focused on Human Capital Excellence.
            </h1>
            <p className="text-lg text-ink-secondary leading-relaxed">
              Headquartered in Hyderabad, Telangana, Aptivision Consultancy is an independent
              executive search, Project RPO, and specialized staffing practice helping
              organizations across India and global markets build resilient, high-performing teams.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-brand hover:bg-brand-hover text-white text-sm font-semibold px-6 py-3.5 transition-colors"
              >
                <span>Connect With Our Leadership</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/careers"
                className="inline-flex items-center rounded-lg border border-hairline-strong bg-surface hover:bg-surface-tint text-ink text-sm font-semibold px-5 py-3.5 transition-colors"
              >
                Explore Internal Careers
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="bg-surface border border-hairline rounded-2xl p-8 flex flex-col items-center text-center space-y-3 w-full max-w-xs">
              <BrandLogo variant="stacked" />
              <div className="text-xs font-mono text-ink-muted pt-2 border-t border-hairline w-full">
                {siteConfig.registeredAddress}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Corporate Governance */}
      <section className="border-b border-hairline bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="border border-hairline rounded-xl p-7 bg-canvas space-y-5">
              <div className="font-mono text-xs uppercase tracking-[0.1em] text-brand font-semibold">
                Executive Leadership
              </div>
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-ink">
                  {siteConfig.contact.founderName}
                </h2>
                <p className="text-sm text-ink-secondary mt-0.5">
                  {siteConfig.contact.founderTitle}
                </p>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Leading Aptivision&rsquo;s strategic advisory, enterprise client partnerships, and
                cross-border GCC talent operations from Hyderabad, Telangana.
              </p>
              <div className="space-y-2.5 pt-2 border-t border-hairline text-sm">
                <a
                  href={siteConfig.contact.founderLinkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-brand font-semibold hover:underline"
                >
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2 text-ink-secondary hover:text-ink"
                >
                  <Mail className="w-4 h-4 text-brand" />
                  <span>{siteConfig.contact.email}</span>
                </a>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-center gap-2 text-ink-secondary hover:text-ink"
                >
                  <Phone className="w-4 h-4 text-brand" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="aspect-[16/9] rounded-xl overflow-hidden border border-hairline bg-surface-tint">
              <img
                src="/images/consulting-library.webp"
                alt="Aptivision Consultancy practice lounge and advisory space"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-3">
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-ink">
                  Governance &amp; Independent Practice Charter
                </h2>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  <strong className="text-ink">{siteConfig.name}</strong> operates as an
                  independent B2B executive search, Project RPO, and specialized staffing practice
                  founded by{" "}
                  <strong className="text-ink">{siteConfig.contact.founderName}</strong>, separate
                  from software and SaaS technology ventures.
                </p>
              <p className="text-sm text-ink-secondary leading-relaxed">
                From Hyderabad, we serve enterprise product firms and Global Capability Centers across
                Bengaluru, Pune, Chennai, and NCR, while supporting international stakeholders
                across US, UK, European, UAE, and Singapore time zones.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl border border-hairline bg-canvas space-y-2">
                <MapPin className="w-5 h-5 text-brand" />
                <h3 className="text-sm font-semibold text-ink">India &amp; Global Corridors</h3>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Hyderabad headquarters supporting pan-India metro &amp; Tier-2 hubs with dedicated
                  IST/US/UK advisory overlap.
                </p>
              </div>
              <div className="p-5 rounded-xl border border-hairline bg-canvas space-y-2">
                <ShieldCheck className="w-5 h-5 text-brand" />
                <h3 className="text-sm font-semibold text-ink">Statutory &amp; Anti-Fraud Rigor</h3>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  DPDP Act Section 5/6 consent hygiene, 2026 Labour Code readiness, and zero
                  candidate placement fees.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
