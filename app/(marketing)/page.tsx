import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  Cpu,
  Eye,
  Factory,
  HeartPulse,
  Landmark,
  Layers,
  Radio,
  ShieldCheck,
  ShoppingBag,
  Target,
  Truck,
  Users,
  Zap,
} from "lucide-react";
import { SERVICE_PILLARS } from "@/content/services";
import { getHomepageIndustries } from "@/content/industries";
import {
  COMPETE_ON_PILLARS,
  LIFE_AT_APTIVISION_HIGHLIGHTS,
  OUR_VALUES,
  WHY_APTIVISION_PILLARS,
} from "@/content/homepage";
import { SkillMethodologySection } from "@/components/marketing/SkillMethodologySection";
import { NicheTechShowcase } from "@/components/marketing/NicheTechShowcase";
import { CtaBanner } from "@/components/marketing/CtaBanner";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { buildPageMetadata } from "@/lib/seo";

const PILLAR_ICONS = [Target, Award, Zap, Eye, Users];

const VALUE_ICONS = [Compass, Eye, Target, Zap, BookOpen, ShieldCheck];

const INDUSTRY_ICONS = {
  "technology-saas": Cpu,
  "bfsi-fintech": Landmark,
  "ecommerce-digital-retail": ShoppingBag,
  "telecom-connectivity": Radio,
  "scm-logistics": Truck,
  "infrastructure-projects": Building2,
  "healthcare-life-sciences": HeartPulse,
  "engineering-manufacturing": Factory,
} as const;

export const metadata: Metadata = buildPageMetadata({
  title: "Aptivision Consultancy",
  absoluteTitle: "Aptivision Consultancy | Talent Acquisition, RPO & Niche Tech Staffing",
  description:
    "Focused talent acquisition, executive search, Project RPO, GCC hiring, specialized contract staffing, and niche IT recruitment across SAP, Oracle, Salesforce, ServiceNow, ADP, AI/ML, IVR, and Cloud.",
  path: "/",
});

export default function HomePage() {
  const industries = getHomepageIndustries();

  return (
    <>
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
          className="absolute inset-0 bg-gradient-to-r from-[#160A2E]/95 via-[#160A2E]/78 to-[#160A2E]/25"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-14 pb-10 lg:pt-20 lg:pb-12 space-y-10">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-white leading-[1.09]">
              Focused Talent Acquisition, RPO &amp; Niche Tech Staffing
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              An agile, accountable recruitment partner competing on niche expertise, candidate
              quality, delivery speed, transparency, and enduring client relationships.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-accent hover:bg-purple-300 text-plum-ink text-sm font-semibold px-6 py-3 transition-colors"
              >
                <span>Request Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/5 hover:bg-white/15 text-white text-sm font-semibold px-6 py-3 transition-colors backdrop-blur-sm"
              >
                Explore Services &amp; IT Stacks
              </a>
            </div>
          </div>

          <div className="pt-6 border-t border-white/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 text-xs">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-brand-accent font-semibold">
                Niche IT Desks
              </div>
              <div className="mt-1 text-slate-100 font-medium leading-snug">
                SAP, Oracle, Salesforce, ServiceNow, ADP, AI/ML, IVR &amp; Cloud
              </div>
            </div>
            <div className="lg:border-l lg:border-white/15 lg:pl-6">
              <div className="font-mono text-[10px] uppercase tracking-wider text-brand-accent font-semibold">
                Core Practices
              </div>
              <div className="mt-1 text-slate-100 font-medium leading-snug">
                Executive Search, RPO &amp; GCC Hiring &amp; Contract Staffing
              </div>
            </div>
            <div className="lg:border-l lg:border-white/15 lg:pl-6">
              <div className="font-mono text-[10px] uppercase tracking-wider text-brand-accent font-semibold">
                Methodology
              </div>
              <div className="mt-1 text-slate-100 font-medium leading-snug">
                Technical Skill Mapping &amp; Bridge-Learning Readiness
              </div>
            </div>
            <div className="lg:border-l lg:border-white/15 lg:pl-6">
              <div className="font-mono text-[10px] uppercase tracking-wider text-brand-accent font-semibold">
                Governance
              </div>
              <div className="mt-1 text-slate-100 font-medium leading-snug">
                DPDP Section 5/6 Consent &amp; 1-Day Practice Response
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Are */}
      <section id="who-we-are" className="scroll-mt-20 border-b border-hairline bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-10">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3.5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand font-semibold">
                  01 / Who We Are
                </p>
                <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-ink tracking-tight leading-[1.15]">
                  A Focused, Agile, and Accountable Recruitment Partner
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  Headquartered in Hyderabad with cross-border overlap across the US, UK, Europe,
                  UAE, and Singapore, Aptivision Consultancy is an independent executive search,
                  RPO, and specialized staffing firm led directly by domain practitioners—never
                  outsourced call desks.
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="group rounded-xl border border-hairline bg-canvas overflow-hidden">
                  <div className="aspect-[16/9] w-full bg-surface-tint overflow-hidden">
                    <img
                      src="/images/executive-advisory.webp"
                      alt="Senior executive advisors reviewing talent strategy in boardroom"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />
                  </div>
                  <div className="px-4 py-2.5 border-t border-hairline flex items-center justify-between text-[11px] font-mono text-ink-secondary">
                    <span>Principal-Led Delivery</span>
                    <span className="text-brand font-semibold">Independent HR Practice</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-2">
              {COMPETE_ON_PILLARS.map((item, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <div
                    key={item.label}
                    className="bg-surface-tint/65 border border-brand/20 rounded-xl p-5 flex flex-col justify-between space-y-3 hover:bg-surface hover:border-brand hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand">
                          {item.label}
                        </span>
                        <span className="w-7 h-7 rounded-lg bg-surface border border-brand/20 text-brand flex items-center justify-center shrink-0 group-hover:bg-brand group-hover:text-white transition-colors">
                          <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                      <h3 className="text-[15px] font-semibold text-ink leading-snug">
                        {item.headline}
                      </h3>
                      <p className="text-[13.5px] text-ink-secondary leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. What We Do & How We Do It — Skill-Based Training & Learning */}
      <SkillMethodologySection variant="compact" />

      {/* 4. Our Services + Specialized & Niche IT Technologies */}
      <section id="services" className="scroll-mt-20 border-b border-hairline bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-10">
          <ScrollReveal>
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="max-w-2xl space-y-1">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand font-semibold">
                    03 / Our Services
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-ink tracking-tight">
                    Talent Acquisition, RPO &amp; GCC Hiring &amp; Contract Staffing
                  </h2>
                </div>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                >
                  <span>View Full Deliverables &amp; Matrix</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {SERVICE_PILLARS.map((service) => (
                  <div
                    key={service.slug}
                    className="bg-surface border border-hairline-strong/70 border-t-[3px] border-t-brand rounded-xl p-5 flex flex-col justify-between space-y-4 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-white bg-plum-ink px-2.5 py-0.5 rounded-md tracking-wide">
                          {service.index}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-brand bg-surface-tint px-2.5 py-0.5 rounded-full whitespace-nowrap">
                          {service.timelineShort}
                        </span>
                      </div>
                      <h3 className="text-[17px] font-semibold text-ink leading-snug group-hover:text-brand transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-[13.5px] text-ink-secondary leading-relaxed">
                        {service.cardBlurb}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-hairline flex items-center justify-between text-[13px]">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline"
                      >
                        <span>Explore</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </Link>
                      <Link
                        href={`/contact?intent=${service.intentParam}`}
                        className="text-ink font-semibold hover:text-brand transition-colors"
                      >
                        Scope &rarr;
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <NicheTechShowcase showRoles={false} />
          </ScrollReveal>
        </div>
      </section>

      {/* 5. Industries We Serve (Dual Editorial Preview + Clean Hairline Matrix) */}
      <section id="industries" className="scroll-mt-20 border-b border-hairline bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="space-y-1.5">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand font-semibold">
                    04 / Industries We Serve
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-ink tracking-tight">
                    Eight Core Sectors &amp; Capability Hubs
                  </h2>
                  <p className="text-sm text-ink-secondary leading-relaxed max-w-xl">
                    Cross-industry talent pipelines connecting engineering hubs, regulated
                    institutions, supply networks, and infrastructure programs.
                  </p>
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

              <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                <div className="group rounded-xl border border-hairline bg-surface overflow-hidden">
                  <div className="aspect-[16/10] w-full bg-surface-tint overflow-hidden">
                    <img
                      src="/images/infrastructure-telecom.webp"
                      alt="Telecom, supply chain, and enterprise infrastructure operations campus"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="px-3 py-1.5 font-mono text-[10px] text-ink-secondary border-t border-hairline truncate">
                    Infra, Telecom &amp; SCM
                  </div>
                </div>
                <div className="group rounded-xl border border-hairline bg-surface overflow-hidden">
                  <div className="aspect-[16/10] w-full bg-surface-tint overflow-hidden">
                    <img
                      src="/images/healthcare-enterprise.webp"
                      alt="Healthcare, life sciences, and BFSI leadership corridor"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="px-3 py-1.5 font-mono text-[10px] text-ink-secondary border-t border-hairline truncate">
                    Healthcare &amp; Enterprise
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {industries.map((ind, idx) => {
                const Icon =
                  INDUSTRY_ICONS[ind.slug as keyof typeof INDUSTRY_ICONS] ?? Cpu;
                return (
                  <Link
                    key={ind.slug}
                    href={`/industries/${ind.slug}`}
                    className="bg-surface border border-hairline-strong/70 rounded-xl p-5 flex flex-col justify-between space-y-4 shadow-xs hover:shadow-lg hover:border-brand hover:-translate-y-1 transition-all duration-300 group"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="w-9 h-9 rounded-lg bg-surface-tint text-brand flex items-center justify-center shrink-0 group-hover:bg-brand group-hover:text-white transition-colors">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[10px] font-semibold text-ink-muted tracking-wider">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-ink group-hover:text-brand transition-colors leading-snug">
                        {ind.name}
                      </h3>
                      <p className="text-[13.5px] text-ink-secondary leading-relaxed">
                        {ind.cardBlurb}
                      </p>
                    </div>
                    <span className="pt-2 border-t border-hairline inline-flex items-center gap-1.5 text-xs font-semibold text-brand">
                      <span>View Practice</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. Our Values (Editorial Dark Operating Principles) */}
      <section
        id="values"
        className="scroll-mt-20 relative overflow-hidden bg-plum-ink text-white border-b border-white/10"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(173,117,255,0.16),_transparent_65%)]"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-8">
          <ScrollReveal>
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand-accent font-semibold">
                05 / Our Values
              </p>
              <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-white tracking-tight">
                Principles That Govern Every Search &amp; Partnership
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {OUR_VALUES.map((val, idx) => {
                const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
                return (
                  <div
                    key={val.code}
                    className="bg-white/[0.045] border border-white/12 border-t-2 border-t-brand-accent/65 rounded-xl p-6 flex flex-col justify-between space-y-4 hover:bg-white/[0.08] hover:border-brand-accent/60 hover:-translate-y-1 transition-all duration-300 group"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-brand-accent bg-brand/35 border border-brand-accent/35 px-2.5 py-0.5 rounded-md">
                          {val.code}
                        </span>
                        <span className="w-9 h-9 rounded-lg bg-brand-accent/15 border border-brand-accent/30 text-brand-accent flex items-center justify-center shrink-0 group-hover:bg-brand-accent group-hover:text-plum-ink transition-colors">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-editorial text-xl font-semibold text-white group-hover:text-brand-accent transition-colors">
                          {val.title}
                        </h3>
                        <p className="text-xs font-medium text-brand-accent/95">
                          {val.tagline}
                        </p>
                      </div>
                      <p className="text-sm text-slate-200 leading-relaxed">
                        {val.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 7. Why Aptivision Consultancy (Sticky Strategy Visual + Numbered Capability Ledger) */}
      <section id="why-aptivision" className="scroll-mt-20 border-b border-hairline bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <ScrollReveal className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
              <div className="space-y-1.5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand font-semibold">
                  06 / Why Aptivision Consultancy
                </p>
                <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-ink tracking-tight leading-[1.15]">
                  Six Structural Advantages for High-Stakes Hiring
                </h2>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  Built to replace high-volume resume forwarding with domain depth, speed, and
                  transparent competency mapping.
                </p>
              </div>

              <div className="group rounded-xl border border-hairline bg-canvas overflow-hidden">
                <div className="aspect-[16/10] w-full bg-surface-tint overflow-hidden">
                  <img
                    src="/images/why-aptivision-blueprint.webp"
                    alt="Executive advisors evaluating structured competency blueprints and organizational talent charts"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                </div>
                <div className="px-4 py-2.5 border-t border-hairline flex items-center justify-between text-[11px] font-mono text-ink-secondary">
                  <span>Competency Blueprints</span>
                  <Link href="/contact" className="text-brand font-semibold hover:underline">
                    Schedule Briefing &rarr;
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-7 border-t border-hairline">
              {WHY_APTIVISION_PILLARS.map((item, idx) => {
                const Icons = [Cpu, Target, Award, Layers, Compass, Zap];
                const Icon = Icons[idx % Icons.length];
                return (
                  <ScrollReveal key={item.title} delayMs={idx * 45}>
                    <div className="py-5 border-b border-hairline flex items-start gap-4 hover:bg-canvas/70 px-2 -mx-2 rounded-lg transition-colors">
                      <div className="w-9 h-9 rounded-lg bg-surface-tint text-brand flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-base font-semibold text-ink">
                            <span className="font-mono text-xs text-brand mr-2">{item.index}</span>
                            {item.title}
                          </h3>
                          <span className="font-mono text-[10px] uppercase tracking-wider font-semibold text-brand bg-surface-tint px-2 py-0.5 rounded">
                            {item.metric}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Life at Aptivision Consultancy */}
      <section id="life-at-aptivision" className="scroll-mt-20 bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="space-y-2">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand font-semibold">
                    07 / Life at Aptivision Consultancy
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-ink tracking-tight leading-[1.15]">
                    Built for Mastery Over Boiler-Room Quotas
                  </h2>
                  <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                    Collaborative Hyderabad practice desk with hybrid flexibility across India—where
                    advisors deepen domain fluency and own outcomes directly.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 border-t border-hairline">
                  {LIFE_AT_APTIVISION_HIGHLIGHTS.map((item) => (
                    <div key={item.title} className="pt-3 space-y-1">
                      <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                        <CheckCircle2 className="w-4 h-4 text-brand shrink-0" />
                        <span>{item.title}</span>
                      </div>
                      <p className="text-xs text-ink-secondary leading-relaxed pl-6">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <Link
                    href="/careers"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand hover:bg-brand-hover text-white text-sm font-semibold px-5 py-2.5 transition-colors"
                  >
                    <Users className="w-4 h-4" />
                    <span>Explore Internal Careers</span>
                  </Link>
                  <Link
                    href="/insights"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
                  >
                    <span>Read Market Insights</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="group rounded-xl border border-hairline bg-surface overflow-hidden">
                  <div className="aspect-[16/9] w-full bg-surface-tint overflow-hidden">
                    <img
                      src="/images/consulting-library.webp"
                      alt="Aptivision Consultancy executive study lounge and collaborative advisory space"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />
                  </div>
                  <div className="px-4 py-2.5 border-t border-hairline flex items-center justify-between text-[11px] font-mono text-ink-secondary">
                    <span>Hyderabad Desk &bull; Hybrid Pods</span>
                    <span className="text-brand font-semibold">DPDP Zero-Fee Candidate Ethos</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 9. Contact Us Banner */}
      <CtaBanner />
    </>
  );
}
