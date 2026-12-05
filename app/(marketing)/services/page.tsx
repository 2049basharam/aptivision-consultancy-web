import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { SERVICE_PILLARS } from "@/content/services";
import { NicheTechShowcase } from "@/components/marketing/NicheTechShowcase";
import { CtaBanner } from "@/components/marketing/CtaBanner";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Recruitment & Staffing Services",
  description:
    "Explore Aptivision Consultancy services: specialist talent acquisition, project RPO, GCC hiring, and specialized IT contract staffing.",
  path: "/services",
});

export default function ServicesOverviewPage() {
  return (
    <>
      <section className="border-b border-hairline bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand font-semibold">
              Services Portfolio
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-ink leading-[1.14]">
              Workforce Solutions Engineered for Accountability and Speed
            </h1>
            <p className="text-lg text-ink-secondary leading-relaxed">
              Whether you are filling a single strategic leadership mandate, scaling a new Global
              Capability Center, or deploying vetted contract specialists for urgent delivery
              programs, our engagements are structured around clear deliverables and measurable
              outcomes.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-brand hover:bg-brand-hover text-white text-sm font-semibold px-6 py-3.5 transition-colors"
              >
                <span>Discuss Your Requirements</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-hairline bg-surface-tint">
              <img
                src="/images/services-overview-hero.webp"
                alt="Senior recruitment principals reviewing calibrated talent dossiers"
                className="w-full h-full object-cover"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Comparison Matrix */}
      <section className="border-b border-hairline bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 space-y-6">
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-ink">
            Engagement Model Comparison
          </h2>
          <div className="overflow-x-auto border border-hairline rounded-xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-plum-ink text-white">
                  <th className="py-3.5 px-4 font-semibold">Practice Pillar</th>
                  <th className="py-3.5 px-4 font-semibold">Best For</th>
                  <th className="py-3.5 px-4 font-semibold">Engagement Format</th>
                  <th className="py-3.5 px-4 font-semibold">Commercial Model</th>
                  <th className="py-3.5 px-4 font-semibold">Compliance Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {SERVICE_PILLARS.map((s) => (
                  <tr key={s.slug} className="hover:bg-canvas/70">
                    <td className="py-3.5 px-4 font-semibold text-ink">
                      <Link href={`/services/${s.slug}`} className="text-brand hover:underline">
                        {s.title}
                      </Link>
                    </td>
                    <td className="py-3.5 px-4 text-ink-secondary">{s.bestFor}</td>
                    <td className="py-3.5 px-4 text-ink-secondary">{s.typicalTimeline}</td>
                    <td className="py-3.5 px-4 text-ink-secondary">{s.commercialModel}</td>
                    <td className="py-3.5 px-4 text-ink-secondary">{s.complianceScope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="border-b border-hairline bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SERVICE_PILLARS.map((service) => (
              <div
                key={service.slug}
                className="bg-surface border border-hairline rounded-xl p-7 space-y-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-brand bg-surface-tint px-2.5 py-1 rounded">
                    {service.timelineShort}
                  </span>
                  <span className="text-xs font-mono text-ink-muted">
                    {service.commercialModel}
                  </span>
                </div>
                <h2 className="text-xl font-semibold text-ink">{service.title}</h2>
                <p className="text-sm text-ink-secondary leading-relaxed">{service.lead}</p>
                <ul className="space-y-2">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-sm text-ink-secondary">
                      <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2 flex items-center gap-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                  >
                    <span>View Practice Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/contact?intent=${service.intentParam}`}
                    className="text-sm font-medium text-ink-secondary hover:text-ink"
                  >
                    {service.ctaLabel} &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Niche & Specialized IT Practices */}
          <NicheTechShowcase
            imageSrc="/images/services-it-stacks.webp"
            imageAlt="Enterprise cloud, ERP, and AI practice specialists collaborating in sunlit office"
          />

          {/* Embedded Quality & Verification Layer */}
          <div className="bg-surface-tint border border-hairline rounded-xl p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-3xl">
              <ShieldCheck className="w-6 h-6 text-brand shrink-0 mt-1" />
              <div className="space-y-1.5">
                <h3 className="text-base font-semibold text-ink">
                  Embedded Quality Assurance: Competency Evaluation &amp; Partner-Backed Verification Readiness
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  Rather than operating unverified standalone bureaus, Aptivision integrates
                  structured role evaluation and DPDP-compliant pre-employment verification
                  readiness (via accredited BGV partners) directly into our search, RPO, and
                  staffing workflows.
                </p>
              </div>
            </div>
            <Link
              href="/approach"
              className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-hairline-strong bg-surface px-4 py-2.5 text-sm font-semibold text-ink hover:bg-canvas transition-colors"
            >
              <span>See Evaluation Standards</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
