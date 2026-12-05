import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Cpu,
  Factory,
  HeartPulse,
  Landmark,
  Radio,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { INDUSTRY_VERTICALS, getIndustryBySlug } from "@/content/industries";
import { siteConfig } from "@/config/site";
import { CtaBanner } from "@/components/marketing/CtaBanner";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return INDUSTRY_VERTICALS.map((i) => ({ slug: i.slug }));
}

const INDUSTRY_IMAGES: Record<string, { src: string; alt: string }> = {
  "global-capability-centers": {
    src: "/images/industry-gcc.webp",
    alt: "Global Capability Center engineering collaboration floor in modern India campus",
  },
  "technology-saas": {
    src: "/images/industry-saas.webp",
    alt: "Product engineering architects walking inside sunlit SaaS campus atrium",
  },
};

const INDUSTRY_ICONS = {
  "global-capability-centers": Cpu,
  "technology-saas": Cpu,
  "bfsi-fintech": Landmark,
  "ecommerce-digital-retail": ShoppingBag,
  "telecom-connectivity": Radio,
  "scm-logistics": Truck,
  "infrastructure-projects": Building2,
  "healthcare-life-sciences": HeartPulse,
  "engineering-manufacturing": Factory,
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};
  return buildPageMetadata({
    title: industry.seoTitle,
    description: industry.seoDescription,
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.siteUrl },
          { "@type": "ListItem", position: 2, name: "Industries", item: `${siteConfig.siteUrl}/industries` },
          {
            "@type": "ListItem",
            position: 3,
            name: industry.name,
            item: `${siteConfig.siteUrl}/industries/${industry.slug}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: industry.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-hairline bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono text-ink-muted">
              <Link href="/industries" className="hover:text-brand">
                Industries
              </Link>
              <span>/</span>
              <span className="text-brand font-semibold">{industry.shortName}</span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-ink leading-[1.14]">
              {industry.h1}
            </h1>
            <p className="text-lg text-ink-secondary leading-relaxed">
              {industry.summary}
            </p>

            <div className="pt-2">
              <Link
                href={`/contact?industry=${industry.slug}`}
                className="inline-flex items-center gap-2 rounded-lg bg-brand hover:bg-brand-hover text-white text-sm font-semibold px-6 py-3.5 transition-colors"
              >
                <span>Discuss {industry.shortName} Hiring</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {INDUSTRY_IMAGES[industry.slug] ? (
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-hairline bg-surface-tint">
                <img
                  src={INDUSTRY_IMAGES[industry.slug].src}
                  alt={INDUSTRY_IMAGES[industry.slug].alt}
                  className="w-full h-full object-cover"
                  fetchPriority="high"
                />
              </div>
            </div>
          ) : (
            (() => {
              const SectorIcon =
                INDUSTRY_ICONS[industry.slug as keyof typeof INDUSTRY_ICONS] ?? Cpu;
              return (
                <div className="lg:col-span-5">
                  <div className="relative overflow-hidden rounded-xl border border-brand-accent/35 bg-plum-ink text-white p-6 sm:p-7 space-y-5 shadow-md">
                    <div
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(173,117,255,0.2),_transparent_65%)]"
                      aria-hidden="true"
                    />
                    <div className="relative flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
                        {industry.shortName} Practice
                      </span>
                      <span className="w-10 h-10 rounded-lg bg-brand-accent/15 border border-brand-accent/35 text-brand-accent flex items-center justify-center shrink-0">
                        <SectorIcon className="w-5 h-5" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="relative space-y-2.5">
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-300">
                        Priority Mandate Coverage
                      </p>
                      <ul className="space-y-2 text-sm text-slate-100">
                        {industry.rolesWeSupport.slice(0, 4).map((role) => (
                          <li key={role} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                            <span>{role}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="relative pt-4 border-t border-white/15 flex items-center justify-between text-xs font-mono text-slate-300">
                      <span>3–5 Dossier Shortlists</span>
                      <span className="text-brand-accent font-semibold">DPDP Verified</span>
                    </div>
                  </div>
                </div>
              );
            })()
          )}
        </div>
      </section>

      <section className="border-b border-hairline bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 space-y-12">
          <div className="space-y-6">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-ink">
              Sector Talent Bottlenecks We Solve
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {industry.challenges.map((ch) => (
                <div key={ch.title} className="p-6 rounded-xl border border-hairline bg-canvas space-y-2">
                  <h3 className="text-base font-semibold text-ink">{ch.title}</h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">{ch.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-editorial text-2xl font-semibold text-ink">
                Key Roles &amp; Functions Supported
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {industry.rolesWeSupport.map((role) => (
                  <div
                    key={role}
                    className="flex items-start gap-2.5 p-3.5 rounded-lg border border-hairline bg-canvas text-sm text-ink"
                  >
                    <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                    <span>{role}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-editorial text-2xl font-semibold text-ink">
                Applicable Practice Pillars
              </h2>
              <div className="space-y-3">
                {industry.applicableServices.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="flex items-center justify-between p-4 rounded-lg border border-hairline bg-canvas hover:border-brand transition-colors"
                  >
                    <span className="text-sm font-semibold text-ink">{s.label}</span>
                    <ArrowRight className="w-4 h-4 text-brand" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-hairline">
            <h2 className="font-editorial text-2xl font-semibold text-ink">
              Sector Hiring Questions &amp; Answers
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              {industry.faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group border border-hairline rounded-lg bg-canvas p-5"
                >
                  <summary className="font-semibold text-sm text-ink cursor-pointer list-none flex items-center justify-between gap-4">
                    <span>{faq.q}</span>
                    <span className="faq-plus font-mono text-brand text-base leading-none">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-ink-secondary leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        headline={`Scaling a ${industry.shortName} team?`}
        primaryHref={`/contact?industry=${industry.slug}`}
        primaryLabel={`Discuss ${industry.shortName} Hiring`}
      />
    </>
  );
}
