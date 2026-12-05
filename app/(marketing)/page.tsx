import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Compass,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { SERVICE_PILLARS } from "@/content/services";
import { getHomepageIndustries } from "@/content/industries";
import { INSIGHT_ARTICLES } from "@/content/insights";
import {
  COMPETE_ON_PILLARS,
  LIFE_AT_APTIVISION_HIGHLIGHTS,
  OUR_VALUES,
  WHY_APTIVISION_PILLARS,
} from "@/content/homepage";
import { SkillMethodologySection } from "@/components/marketing/SkillMethodologySection";
import { NicheTechShowcase } from "@/components/marketing/NicheTechShowcase";
import { CtaBanner } from "@/components/marketing/CtaBanner";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Aptivision Consultancy",
  absoluteTitle: "Aptivision Consultancy | HR Advisory & Talent Acquisition",
  description:
    "Focused talent acquisition, executive search, Project RPO, GCC hiring, specialized contract staffing, and niche IT recruitment across SAP, Oracle, Salesforce, ServiceNow, ADP, AI/ML, IVR, and Cloud.",
  path: "/",
});

const HOME_FAQS = [
  {
    q: "What HR consulting and recruitment services does Aptivision Consultancy provide?",
    a: "Aptivision Consultancy delivers four core practices—Talent Acquisition & Executive Search, RPO Solutions & GCC Hiring, Specialized Contract Staffing, and Workforce & HR Operations Advisory—alongside dedicated niche IT practices across SAP, Oracle, Salesforce, ServiceNow, ADP, AI/ML, Contact Centre & IVR, and Cloud Technologies.",
  },
  {
    q: "How does your skill-based evaluation and learning model differ from standard agencies?",
    a: "Instead of keyword-matching resumes, we perform upfront technical skill mapping and scenario-based verification to deliver 3–5 calibrated candidate dossiers per mandate, paired with bridge-learning readiness sprints where high-aptitude talent needs targeted stack upskilling.",
  },
  {
    q: "Which industries and geographies does Aptivision Consultancy cover?",
    a: "We serve Technology, BFSI, E-Commerce, Telecom, Supply Chain & Logistics (SCM), Infrastructure, Healthcare, and Industrial & Manufacturing across Hyderabad, Bengaluru, Pune, Chennai, Mumbai, Delhi NCR, Tier-2 hubs, and global corridors (US, UK, Europe, UAE, Singapore).",
  },
  {
    q: "How do you handle Indian Labour Code readiness and DPDP data protection?",
    a: "Our workflows incorporate unbundled DPDP candidate consent notices, defined data retention boundaries, automated PII purge controls, and statutory alignment under India's 2026 Labour Codes.",
  },
  {
    q: "How is Aptivision Consultancy distinct from Aptivision Technologies?",
    a: "Founded by Rakshith Patalay, Aptivision Consultancy operates independently as a specialized B2B recruitment, executive search, RPO, and HR advisory firm (www.aptivisionconsultancy.com, +91-8143206723), distinct from software, SaaS, and technology product entities.",
  },
  {
    q: "Does Aptivision Consultancy charge job seekers any placement or interview fee?",
    a: "No. Aptivision Consultancy never charges candidates any registration, interview, training, or placement fee. Job seekers can verify any outreach on our Anti-Recruitment-Fraud Advisory page.",
  },
];

export default function HomePage() {
  const industries = getHomepageIndustries();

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

      {/* 1. Architectural Cover Hero + Title */}
      <section className="relative overflow-hidden border-b border-white/10 bg-plum-ink text-white">
        <img
          src="/images/campus-hyderabad.webp"
          alt="Modern enterprise corporate campus in Hyderabad Financial District"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#160A2E]/95 via-[#160A2E]/80 to-[#160A2E]/30"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-14 pb-10 lg:pt-20 lg:pb-14 space-y-10">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
              <span>Aptivision Consultancy</span>
              <span aria-hidden="true">&bull;</span>
              <span>Hyderabad &bull; Pan-India &bull; Global</span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-white leading-[1.1]">
              Focused Talent Acquisition, Niche Tech Staffing &amp; HR Advisory
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              An agile, accountable recruitment partner built for mission-critical mandates—competing
              on niche expertise, candidate quality, delivery speed, radical transparency, and
              enduring client relationships.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-accent hover:bg-purple-300 text-plum-ink text-sm font-semibold px-6 py-3.5 transition-colors"
              >
                <span>Request Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/5 hover:bg-white/15 text-white text-sm font-semibold px-6 py-3.5 transition-colors backdrop-blur-sm"
              >
                Explore Services &amp; IT Stacks
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-6 border-t border-white/15">
            <div className="rounded-lg bg-white/[0.06] backdrop-blur-sm border border-white/10 px-4 py-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-brand-accent font-semibold">
                Niche IT Depth
              </div>
              <div className="mt-1 text-xs sm:text-sm font-medium text-white">
                SAP, Oracle, Salesforce, ServiceNow, ADP, AI/ML, IVR &amp; Cloud
              </div>
            </div>
            <div className="rounded-lg bg-white/[0.06] backdrop-blur-sm border border-white/10 px-4 py-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-brand-accent font-semibold">
                Delivery Model
              </div>
              <div className="mt-1 text-xs sm:text-sm font-medium text-white">
                Executive Search, RPO Pods, GCCs &amp; Specialist Contract
              </div>
            </div>
            <div className="rounded-lg bg-white/[0.06] backdrop-blur-sm border border-white/10 px-4 py-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-brand-accent font-semibold">
                Methodology
              </div>
              <div className="mt-1 text-xs sm:text-sm font-medium text-white">
                Skill Mapping, Scenario Vetting &amp; Bridge-Learning Readiness
              </div>
            </div>
            <div className="rounded-lg bg-white/[0.06] backdrop-blur-sm border border-white/10 px-4 py-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-brand-accent font-semibold">
                Governance &amp; SLA
              </div>
              <div className="mt-1 text-xs sm:text-sm font-medium text-white">
                DPDP Consent, 2026 Labour Codes &amp; 1-Business-Day SLA
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Are */}
      <section id="who-we-are" className="scroll-mt-20 border-b border-hairline bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand font-semibold">
                01 / Who We Are
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-ink tracking-tight leading-[1.16]">
                A Focused, Agile, and Accountable Recruitment Partner
              </h2>
              <p className="text-base text-ink-secondary leading-relaxed">
                Headquartered in Hyderabad with cross-border overlap across the US, UK, Europe,
                UAE, and Singapore, Aptivision Consultancy operates independently as a specialist B2B
                recruitment, RPO, and HR advisory partner. Rather than routing hiring briefs to
                uncalibrated call desks, principal practitioners own every mandate directly—competing
                on five non-negotiable standards.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-hairline bg-canvas overflow-hidden">
                <div className="aspect-[16/9] w-full bg-surface-tint">
                  <img
                    src="/images/executive-advisory.webp"
                    alt="Senior executive advisors reviewing talent strategy in boardroom"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="px-5 py-3 border-t border-hairline flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink-secondary">
                  <span>Principal-Led Mandate Delivery</span>
                  <span className="text-brand font-semibold">Independent HR Practice</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {COMPETE_ON_PILLARS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-hairline bg-canvas p-4 space-y-2 hover:border-brand/40 transition-colors"
              >
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand">
                  {item.label}
                </div>
                <h3 className="text-sm font-semibold text-ink leading-snug">
                  {item.headline}
                </h3>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do & How We Do It — Skill-Based Training & Learning */}
      <SkillMethodologySection />

      {/* 4. Our Services + Specialized & Niche IT Technologies */}
      <section id="services" className="scroll-mt-20 border-b border-hairline bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-12">
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-1.5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand font-semibold">
                  03 / Our Services
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
                  Talent Acquisition, RPO &amp; GCC, Contract Staffing &amp; HR Advisory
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {SERVICE_PILLARS.map((service) => (
                <div
                  key={service.slug}
                  className="bg-canvas border border-hairline rounded-xl p-6 flex flex-col justify-between space-y-5 hover:border-hairline-strong transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-brand bg-surface px-2.5 py-1 rounded border border-hairline">
                        {service.index}
                      </span>
                      <span className="font-mono text-xs text-ink-muted">
                        {service.typicalTimeline}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-ink">{service.title}</h3>
                    <p className="text-sm text-ink-secondary leading-relaxed">{service.lead}</p>
                    <ul className="space-y-1.5 pt-1">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-ink-secondary"
                        >
                          <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                    >
                      <span>Explore Practice</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href={`/contact?intent=${service.intentParam}`}
                      className="inline-flex items-center text-xs font-medium text-ink-muted hover:text-ink"
                    >
                      Scope Mandate &rarr;
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <NicheTechShowcase />
        </div>
      </section>

      {/* 5. Industries We Serve (All 8 Core Sectors + GCC Hub Link) */}
      <section id="industries" className="scroll-mt-20 border-b border-hairline bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand font-semibold">
                04 / Industries We Serve
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
                Eight Core Growth Sectors &amp; Global Capability Hubs
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/industries/global-capability-centers"
                className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-surface px-3 py-1.5 text-xs font-semibold text-ink hover:border-brand/50 transition-colors"
              >
                <Building2 className="w-3.5 h-3.5 text-brand" />
                <span>GCC Hub Practice</span>
              </Link>
              <Link
                href="/industries"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
              >
                <span>All Industries</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {industries.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="bg-surface border border-hairline rounded-xl p-5 flex flex-col justify-between space-y-3 hover:border-brand/50 transition-colors group"
              >
                <div className="space-y-2">
                  <h3 className="text-base font-semibold text-ink group-hover:text-brand transition-colors">
                    {ind.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed line-clamp-3">
                    {ind.summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand pt-2 border-t border-hairline">
                  <span>Explore Sector</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our Values (Dark Architectural Feature Band) */}
      <section id="values" className="scroll-mt-20 bg-plum-ink text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand-accent font-semibold">
              05 / Our Values
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-white tracking-tight">
              Principles That Govern Every Search &amp; Client Partnership
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {OUR_VALUES.map((val) => (
              <div
                key={val.code}
                className="rounded-xl border border-white/15 bg-white/[0.04] p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-brand-accent">
                    VALUE {val.code}
                  </span>
                  <ShieldCheck className="w-4 h-4 text-brand-accent shrink-0" />
                </div>
                <h3 className="font-editorial text-lg font-semibold text-white">{val.title}</h3>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-purple-200">
                  {val.tagline}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{val.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why Aptivision Consultancy (6 Differentiators) */}
      <section id="why-aptivision" className="scroll-mt-20 border-b border-hairline bg-surface-tint/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand font-semibold">
                06 / Why Aptivision Consultancy
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
                Six Capabilities Engineered for Measurable Hiring Outcomes
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
            >
              <span>Schedule Capability Briefing</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_APTIVISION_PILLARS.map((item, idx) => {
              const Icons = [Cpu, Target, Award, Layers, Compass, Zap];
              const Icon = Icons[idx % Icons.length];
              return (
                <div
                  key={item.title}
                  className="bg-surface border border-hairline rounded-xl p-5 space-y-3 hover:border-brand/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-9 h-9 rounded-lg bg-surface-tint text-brand flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="rounded-full border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[11px] font-semibold text-brand">
                      {item.metric}
                    </span>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] text-ink-muted">{item.index}</div>
                    <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Life at Aptivision Consultancy */}
      <section id="life-at-aptivision" className="scroll-mt-20 border-b border-hairline bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-2.5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand font-semibold">
                  07 / Life at Aptivision Consultancy
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-ink tracking-tight leading-[1.16]">
                  Built for Practitioners Who Value Mastery Over Boiler-Room Quotas
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  We run a collaborative, high-trust practice desk in Hyderabad with hybrid flexibility
                  across India—where specialists sharpen domain depth every week and own critical
                  hires end to end.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {LIFE_AT_APTIVISION_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-hairline bg-canvas p-4 space-y-1"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                      <Sparkles className="w-4 h-4 text-brand shrink-0" />
                      <span>{item.title}</span>
                    </div>
                    <p className="text-xs text-ink-secondary leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/careers"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand hover:bg-brand-hover text-white text-sm font-semibold px-5 py-3 transition-colors"
                >
                  <Users className="w-4 h-4" />
                  <span>Explore Careers at Aptivision</span>
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                >
                  <span>About Our Firm</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-hairline bg-canvas overflow-hidden">
                <div className="aspect-[16/10] w-full bg-surface-tint">
                  <img
                    src="/images/consulting-library.webp"
                    alt="Aptivision Consultancy executive study lounge and collaborative advisory space"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="px-5 py-3.5 border-t border-hairline flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink-secondary">
                  <span>Hyderabad Desk &bull; Hybrid Collaboration</span>
                  <span className="text-brand font-semibold">DPDP Zero-Fee Candidate Ethos</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Market Insights Preview */}
      <section className="bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand font-semibold">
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {INSIGHT_ARTICLES.slice(0, 3).map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="bg-surface border border-hairline rounded-xl p-5 flex flex-col justify-between space-y-3 hover:border-hairline-strong transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-brand font-semibold">
                    <span>{article.category}</span>
                    <span className="text-ink-muted font-normal">{article.readTime}</span>
                  </div>
                  <h3 className="text-base font-semibold text-ink leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand pt-1">
                  <span>Read Briefing</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Executive FAQ (AEO) */}
      <section className="border-t border-hairline bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3 lg:sticky lg:top-24">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand font-semibold">
                Common Executive Questions
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-ink">
                Engagement Scope, Tech Depth &amp; Governance
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Direct answers on our specialist IT desks, skill-based vetting, industry reach, and
                candidate-protection standards.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline pt-1"
              >
                <span>Speak With an Advisor</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-8 space-y-2.5">
              {HOME_FAQS.map((faq) => (
                <details
                  key={faq.q}
                  className="group border border-hairline rounded-xl bg-canvas p-4 sm:p-5"
                >
                  <summary className="font-semibold text-sm text-ink cursor-pointer list-none flex items-start justify-between gap-4">
                    <span>{faq.q}</span>
                    <span className="faq-plus font-mono text-brand text-base leading-none shrink-0">
                      +
                    </span>
                  </summary>
                  <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. Contact Us Banner */}
      <CtaBanner />
    </>
  );
}
