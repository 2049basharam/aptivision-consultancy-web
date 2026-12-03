import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Building2, Clock } from "lucide-react";
import { SERVICE_PILLARS } from "@/content/services";
import { INDUSTRY_VERTICALS } from "@/content/industries";
import { INSIGHT_ARTICLES } from "@/content/insights";
import { CtaBanner } from "@/components/marketing/CtaBanner";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Aptivision Consultancy",
  absoluteTitle: "Aptivision Consultancy | HR Advisory & Talent Acquisition",
  description:
    "Integrated HR consulting, specialist recruitment, RPO, and compliant contract staffing for Indian enterprises and Global Capability Centers.",
  path: "/",
});

const HOME_FAQS = [
  {
    q: "What HR consulting and recruitment services does Aptivision Consultancy provide?",
    a: "Aptivision Consultancy focuses on four high-impact B2B pillars: Talent Acquisition & Executive Search, Project RPO & India GCC Hiring Solutions, Specialized Contract Staffing, and Workforce & HR Operations Advisory.",
  },
  {
    q: "Which geographies and cities do you cover for enterprise and GCC hiring?",
    a: "Headquartered in Hyderabad, we recruit across Bengaluru, Pune, Chennai, Mumbai, Delhi NCR, and Tier-2 Indian talent hubs while partnering with international teams across the US, UK, Europe, UAE, and Singapore.",
  },
  {
    q: "How does Aptivision differ from high-volume contingent staffing vendors?",
    a: "Every mandate begins with hiring-bar calibration and compensation realism before outreach, yielding 3–5 competency-verified shortlists with 1-page evidence dossiers instead of unvetted resume forwarding.",
  },
  {
    q: "How do you handle Indian Labour Code readiness and DPDP data protection?",
    a: "Our workflows incorporate unbundled DPDP candidate consent notices, defined data retention schedules, and statutory alignment under India's 2026 Labour Codes.",
  },
  {
    q: "How is Aptivision Consultancy distinct from Aptivision Technologies?",
    a: "While founded by Rakshith Patalay, Aptivision Consultancy is established as an independent HR consulting, talent acquisition, RPO, and contract staffing firm (www.aptivisionconsultancy.com, +91-8143206723), separate from SaaS, VMS, or software product ventures.",
  },
  {
    q: "Does Aptivision Consultancy charge job seekers any placement or interview fee?",
    a: "No. Aptivision Consultancy never charges candidates any registration, interview, training, or placement fee. Candidates can verify any outreach under our Anti-Recruitment-Fraud Advisory.",
  },
];

const DELIVERY_STEPS = [
  {
    step: "01",
    title: "Role & Workforce Calibration",
    desc: "Align on real technical depth, compensation realism, and hiring-bar scorecards before market outreach begins.",
  },
  {
    step: "02",
    title: "Structured Market Mapping",
    desc: "Map target product firms, GCC hubs, and functional leadership across Hyderabad, Bengaluru, Pune, NCR, and Tier-2 corridors.",
  },
  {
    step: "03",
    title: "Competency-Verified Shortlists",
    desc: "Deliver 3–5 calibrated 1-page candidate dossiers per mandate—eliminating unvetted resume noise.",
  },
  {
    step: "04",
    title: "Compliant Onboarding & Retention",
    desc: "Manage notice-period engagement, partner-backed verification readiness, and 2026 Indian Labour Code alignment.",
  },
];

export default function HomePage() {
  const homeFaqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
      />
      {/* 1. Asymmetric Executive Hero */}
      <section className="border-b border-hairline bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                India &amp; Global Workforce Advisory
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[52px] font-semibold tracking-tight text-ink leading-[1.12]">
                Precision Talent Acquisition and HR Advisory for Growth-Focused Enterprises
              </h1>
              <p className="text-lg text-ink-secondary leading-relaxed max-w-2xl">
                Aptivision Consultancy partners with Indian enterprises, Global Capability Centers,
                and international employers to hire specialized talent, scale flexible engineering
                teams, and strengthen human resource operations.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand hover:bg-brand-hover text-white text-sm font-semibold px-6 py-3.5 transition-colors"
                >
                  <span>Request Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-lg border border-hairline-strong bg-surface hover:bg-surface-tint text-ink text-sm font-semibold px-6 py-3.5 transition-colors"
                >
                  Explore Our Services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-surface border border-hairline rounded-xl overflow-hidden">
                <div className="aspect-[16/9] w-full bg-surface-tint border-b border-hairline">
                  <img
                    src="/images/campus-hyderabad.webp"
                    alt="Modern glass corporate courtyard in Hyderabad Financial District"
                    className="w-full h-full object-cover"
                    fetchPriority="high"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 border-b border-hairline pb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.1em] text-ink-muted font-semibold">
                      Operating Standard
                    </span>
                    <span className="font-mono text-xs font-semibold text-brand">
                      Hyderabad &bull; Pan-India &bull; Global
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Building2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-semibold text-ink">
                          Built for Enterprises &amp; India GCCs
                        </div>
                        <p className="text-sm text-ink-secondary mt-0.5">
                          Dedicated search, Project RPO pods, and advisory tailored for R&amp;D and
                          product hubs.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <ShieldCheck className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-semibold text-ink">
                          2026 Labour Codes &amp; DPDP Alignment
                        </div>
                        <p className="text-sm text-ink-secondary mt-0.5">
                          Explicit candidate consent hygiene and statutory readiness baked into every
                          mandate.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-semibold text-ink">
                          1-Business-Day Practice-Lead Response
                        </div>
                        <p className="text-sm text-ink-secondary mt-0.5">
                          Direct principal accountability across IST, UK/EU, and US time-zone
                          overlaps.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The Talent Challenge Band */}
      <section className="border-b border-hairline bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <span className="font-mono text-xs text-brand font-semibold">01 / BOTTLENECK</span>
              <h2 className="text-lg font-semibold text-ink">
                Slow Specialist Hiring Cycles
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Industry benchmarks show over 58% of Indian GCCs face 45+ day delays on critical
                engineering and product roles when relying on transactional agencies.
              </p>
            </div>
            <div className="space-y-2">
              <span className="font-mono text-xs text-brand font-semibold">02 / SIGNAL LOSS</span>
              <h2 className="text-lg font-semibold text-ink">
                Unvetted Resume Volume
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Volume-driven CV forwarding burns senior engineering interview hours without
                verifying architectural depth, notice-period risk, or compensation fit.
              </p>
            </div>
            <div className="space-y-2">
              <span className="font-mono text-xs text-brand font-semibold">03 / GOVERNANCE</span>
              <h2 className="text-lg font-semibold text-ink">
                Evolving Statutory Complexity
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                India&rsquo;s Labour Codes (50% Wage Rule, OSH accountability) and DPDP Act
                candidate consent rules require disciplined workforce operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Service Pillars Grid (2x2 Editorial) */}
      <section className="border-b border-hairline bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand font-semibold">
                Core Practices
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
                Four Focused Workforce &amp; Advisory Pillars
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
            >
              <span>Compare Engagement Models</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICE_PILLARS.map((service) => (
              <div
                key={service.slug}
                className="bg-surface border border-hairline rounded-xl p-7 flex flex-col justify-between space-y-6 hover:border-hairline-strong transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-brand bg-surface-tint px-2.5 py-1 rounded">
                      {service.index}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      {service.typicalTimeline}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-ink">{service.title}</h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">{service.lead}</p>
                  <ul className="space-y-2 pt-1">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-ink-secondary"
                      >
                        <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-2">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-brand hover:underline"
                  >
                    <span>Explore Practice</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/contact?intent=${service.intentParam}`}
                    className="inline-flex items-center py-2 px-1 text-xs font-medium text-ink-muted hover:text-ink"
                  >
                    Scope Mandate &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Priority Industries Strip */}
      <section className="border-b border-hairline bg-surface-tint/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand font-semibold">
                Sector Focus
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-ink">
                Industries &amp; Capability Hubs We Serve
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
            >
              <span>All Industries</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRY_VERTICALS.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="bg-surface border border-hairline rounded-xl p-6 space-y-3 hover:border-brand/50 transition-colors group"
              >
                <h3 className="text-base font-semibold text-ink group-hover:text-brand transition-colors">
                  {ind.name}
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed line-clamp-3">
                  {ind.summary}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand pt-1">
                  <span>View Sector Practice</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. How We Work */}
      <section className="border-b border-hairline bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand font-semibold">
                Delivery Methodology
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-ink">
                How Aptivision Delivers Calibrated Talent Decisions
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-2xl">
                Every engagement starts with technical scope alignment, compensation benchmarking, and
                1-page calibrated candidate dossiers before formal interviewing begins.
              </p>
              <Link
                href="/approach"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline pt-1"
              >
                <span>Explore Our Approach</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[16/9] rounded-xl overflow-hidden border border-hairline bg-surface-tint">
                <img
                  src="/images/executive-advisory.webp"
                  alt="Senior executive advisors reviewing talent strategy in boardroom"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DELIVERY_STEPS.map((item) => (
              <div
                key={item.step}
                className="border border-hairline rounded-xl p-6 bg-canvas space-y-3"
              >
                <span className="font-mono text-sm font-bold text-brand">{item.step}</span>
                <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                <p className="text-sm text-ink-secondary leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Market Insights Preview */}
      <section className="bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand font-semibold">
                Workforce Intelligence
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-ink">
                Featured Briefings &amp; Market Guides
              </h2>
            </div>
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
            >
              <span>Read All Insights</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSIGHT_ARTICLES.slice(0, 3).map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="bg-surface border border-hairline rounded-xl p-6 flex flex-col justify-between space-y-4 hover:border-hairline-strong transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono text-brand font-semibold">
                    <span>{article.category}</span>
                    <span className="text-ink-muted font-normal">{article.readTime}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-ink leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand pt-2">
                  <span>Read Briefing</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Answer-Engine FAQ Section (AEO) */}
      <section className="border-t border-hairline bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-3 lg:sticky lg:top-24">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand font-semibold">
                Common Executive Questions
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-ink">
                Engagement Scope, Geography &amp; Governance
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Direct answers on our core B2B practices, entity separation, compliance standards,
                and candidate-protection rules.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline pt-1"
              >
                <span>Speak With an Advisor</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {HOME_FAQS.map((faq) => (
                <details
                  key={faq.q}
                  className="group border border-hairline rounded-xl bg-canvas p-5"
                >
                  <summary className="font-semibold text-sm text-ink cursor-pointer list-none flex items-start justify-between gap-4">
                    <span>{faq.q}</span>
                    <span className="faq-plus font-mono text-brand text-base leading-none shrink-0">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-ink-secondary leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
