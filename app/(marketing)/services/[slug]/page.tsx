import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICE_PILLARS, getServiceBySlug } from "@/content/services";
import { siteConfig } from "@/config/site";
import { CtaBanner } from "@/components/marketing/CtaBanner";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return SERVICE_PILLARS.map((s) => ({ slug: s.slug }));
}

const SERVICE_IMAGES: Record<string, { src: string; alt: string }> = {
  "talent-acquisition": {
    src: "/images/why-aptivision-blueprint.webp",
    alt: "Executive search advisors evaluating structured competency blueprints",
  },
  "rpo-gcc-hiring": {
    src: "/images/gcc-engineering-studio.webp",
    alt: "Global Capability Center software engineering studio collaboration",
  },
  "specialized-staffing": {
    src: "/images/niche-tech-engineering.webp",
    alt: "Specialized cloud, ERP, and AI engineering project team in studio",
  },
  "hr-advisory": {
    src: "/images/consulting-library.webp",
    alt: "Calm HR consulting advisory practice workspace",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.siteUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${siteConfig.siteUrl}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: `${siteConfig.siteUrl}/services/${service.slug}`,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.siteUrl}/services/${service.slug}#service`,
        name: service.title,
        serviceType: service.shortTitle,
        description: service.seoDescription,
        url: `${siteConfig.siteUrl}/services/${service.slug}`,
        provider: { "@id": `${siteConfig.siteUrl}/#organization` },
        areaServed: ["IN", "US", "GB", "AE", "SG"],
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((f) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="border-b border-hairline bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono text-ink-muted">
            <Link href="/services" className="hover:text-brand">
              Services
            </Link>
            <span>/</span>
            <span className="text-brand font-semibold">{service.shortTitle}</span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-ink max-w-4xl leading-[1.14]">
            {service.h1}
          </h1>
          <p className="text-lg text-ink-secondary max-w-3xl leading-relaxed">{service.lead}</p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href={`/contact?intent=${service.intentParam}`}
              className="inline-flex items-center gap-2 rounded-lg bg-brand hover:bg-brand-hover text-white text-sm font-semibold px-6 py-3.5 transition-colors"
            >
              <span>{service.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/approach"
              className="inline-flex items-center rounded-lg border border-hairline-strong bg-surface hover:bg-surface-tint text-ink text-sm font-semibold px-5 py-3.5 transition-colors"
            >
              Review Delivery Methodology
            </Link>
          </div>
        </div>
      </section>

      {/* Split-Rail Content */}
      <section className="border-b border-hairline bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Sticky Summary */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 bg-canvas border border-hairline rounded-xl p-6 space-y-5">
              <div className="font-mono text-xs uppercase tracking-[0.1em] text-brand font-semibold">
                Practice Specifications
              </div>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-xs font-mono text-ink-muted uppercase">Best Suited For</dt>
                  <dd className="font-semibold text-ink mt-1">{service.bestFor}</dd>
                </div>
                <div>
                  <dt className="text-xs font-mono text-ink-muted uppercase">Typical Timeline</dt>
                  <dd className="font-semibold text-ink mt-1">{service.typicalTimeline}</dd>
                </div>
                <div>
                  <dt className="text-xs font-mono text-ink-muted uppercase">Commercial Model</dt>
                  <dd className="font-semibold text-ink mt-1">{service.commercialModel}</dd>
                </div>
                <div>
                  <dt className="text-xs font-mono text-ink-muted uppercase">Compliance &amp; Privacy</dt>
                  <dd className="font-semibold text-ink mt-1">{service.complianceScope}</dd>
                </div>
              </dl>
              <div className="pt-2 border-t border-hairline">
                <div className="text-xs font-mono text-ink-muted uppercase mb-2">
                  Related Sectors
                </div>
                <div className="flex flex-wrap gap-2">
                  {service.relatedIndustries.map((ind) => (
                    <Link
                      key={ind.slug}
                      href={`/industries/${ind.slug}`}
                      className="text-xs font-medium bg-surface border border-hairline px-3 py-1.5 rounded-md hover:border-brand text-ink"
                    >
                      {ind.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Right Execution Workflow & Deliverables */}
          <div className="lg:col-span-8 space-y-12">
            {SERVICE_IMAGES[service.slug] ? (
              <div className="aspect-[16/9] rounded-xl overflow-hidden border border-hairline bg-surface-tint">
                <img
                  src={SERVICE_IMAGES[service.slug].src}
                  alt={SERVICE_IMAGES[service.slug].alt}
                  className="w-full h-full object-cover"
                  fetchPriority="high"
                />
              </div>
            ) : null}

            <div className="space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-ink">
                Core Deliverables
              </h2>
              <div className="grid grid-cols-1 gap-3">
                {service.deliverables.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 p-4 rounded-lg border border-hairline bg-canvas"
                  >
                    <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-ink">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-ink">
                Execution Workflow
              </h2>
              <div className="space-y-4">
                {service.stages.map((st) => (
                  <div
                    key={st.step}
                    className="p-6 rounded-xl border border-hairline bg-canvas space-y-1.5"
                  >
                    <div className="font-mono text-xs font-bold text-brand">STAGE {st.step}</div>
                    <h3 className="text-base font-semibold text-ink">{st.title}</h3>
                    <p className="text-sm text-ink-secondary leading-relaxed">{st.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-editorial text-2xl font-semibold text-ink">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {service.faqs.map((faq) => (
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
        </div>
      </section>

      <CtaBanner
        headline={`Ready to scope ${service.shortTitle}?`}
        primaryHref={`/contact?intent=${service.intentParam}`}
        primaryLabel={service.ctaLabel}
      />
    </>
  );
}
