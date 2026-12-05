import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import { SkillMethodologySection } from "@/components/marketing/SkillMethodologySection";
import { CtaBanner } from "@/components/marketing/CtaBanner";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Approach & Hiring Methodology",
  description:
    "How Aptivision Consultancy delivers calibrated shortlists, structured competency validation, and DPDP-compliant workforce operations.",
  path: "/approach",
});

const OPERATING_PRINCIPLES = [
  {
    code: "01",
    title: "Calibration Before Sourcing",
    desc: "We align with hiring managers on actual scope, engineering bar, and realistic market compensation before contacting a single candidate.",
  },
  {
    code: "02",
    title: "Evidence Over Keywords",
    desc: "Every shortlist submission includes a 1-page calibrated dossier evaluating domain ownership and joining likelihood rather than keyword matches.",
  },
  {
    code: "03",
    title: "Transparent Candidate Experience",
    desc: "Prompt feedback loops, honest role framing, and strict zero-fee integrity protect your employer brand in competitive talent markets.",
  },
  {
    code: "04",
    title: "Privacy & Statutory Discipline",
    desc: "Unbundled DPDP candidate consent, defined retention boundaries, and 2026 Indian Labour Code alignment across every mandate.",
  },
];

export default function ApproachPage() {
  return (
    <>
      <section className="border-b border-hairline bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand font-semibold">
              Our Approach
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-ink leading-[1.14]">
              A Disciplined, Transparent Standard for Talent and Workforce Decisions
            </h1>
            <p className="text-lg text-ink-secondary leading-relaxed">
              Hiring failures rarely stem from a lack of resumes; they stem from unclear role
              calibration, unstructured interviews, and overlooked compliance risks. Our methodology
              brings consulting rigor to every stage of talent delivery.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-brand hover:bg-brand-hover text-white text-sm font-semibold px-6 py-3.5 transition-colors"
              >
                <span>Work With Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-hairline bg-surface-tint">
              <img
                src="/images/approach-calibration-hero.webp"
                alt="Principal hiring leaders discussing technical role calibration beside glass partitions"
                className="w-full h-full object-cover"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 space-y-10">
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-ink">
            Four Core Operating Principles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {OPERATING_PRINCIPLES.map((p) => (
              <div key={p.code} className="p-7 rounded-xl border border-hairline bg-canvas space-y-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
                  Core Standard
                </span>
                <h3 className="text-lg font-semibold text-ink">{p.title}</h3>
                <p className="text-sm text-ink-secondary leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-7 rounded-xl border border-hairline bg-surface-tint space-y-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-brand" />
              <h2 className="text-lg font-semibold text-ink">
                Candidate-Side Integrity &amp; Zero-Fee Commitment
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-ink-secondary">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>Aptivision Consultancy never charges candidates any placement, interview, or onboarding fee.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>Explicit DPDP Section 5/6 consent is captured before any third-party employer submission.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>Human accountability governs every candidate shortlist and advisory recommendation.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SkillMethodologySection
        eyebrow="Delivery Architecture"
        heading="How Skill Mapping, Evidence Assessment & Bridge Learning Work Together"
        showApproachLink={false}
        sectionId="skill-methodology"
        imageSrc="/images/approach-skill-audit.webp"
        imageAlt="Senior technical leads evaluating architecture trade-offs across studio table"
      />

      <CtaBanner />
    </>
  );
}
