import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { HOW_WE_DO_MODULES, MODEL_COMPARISON_ROWS } from "@/content/homepage";

export function SkillMethodologySection({
  eyebrow = "02 / What We Do & How We Do It",
  heading = "Skill-Based Intelligence, Capability Mapping & Continuous Learning",
  showApproachLink = true,
  sectionId = "what-we-do",
}: {
  eyebrow?: string;
  heading?: string;
  showApproachLink?: boolean;
  sectionId?: string;
}) {
  return (
    <section
      id={sectionId}
      className="scroll-mt-20 border-b border-hairline bg-canvas"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="rounded-xl border border-hairline bg-surface overflow-hidden">
              <div className="aspect-[16/10] w-full bg-surface-tint">
                <img
                  src="/images/gcc-engineering-studio.webp"
                  alt="Engineering and advisory specialists mapping technical capabilities on whiteboard"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="px-5 py-3.5 border-t border-hairline flex items-center justify-between text-xs font-mono">
                <span className="text-ink-secondary">
                  Assess &rarr; Map &rarr; Upskill &rarr; Retain
                </span>
                <span className="text-brand font-semibold">
                  Skill-First Architecture
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand font-semibold">
              {eyebrow}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-ink tracking-tight leading-[1.16]">
              {heading}
            </h2>
            <p className="text-base text-ink-secondary leading-relaxed">
              Legacy staffing agencies match brittle titles and stale resumes—rejecting
              high-aptitude builders while flooding interview panels with keyword noise.
              We anchor hiring in{" "}
              <strong className="font-semibold text-ink">
                technical skill mapping, scenario vetting, and targeted skill-based
                training and learning sprints
              </strong>{" "}
              so specialists ramp faster and stay longer.
            </p>
            {showApproachLink ? (
              <div className="pt-1">
                <Link
                  href="/approach"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                >
                  <span>Inspect Full Methodology</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOW_WE_DO_MODULES.map((mod) => (
            <div
              key={mod.step}
              className="rounded-xl border border-hairline bg-surface p-5 flex flex-col justify-between space-y-3.5"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-brand">
                    {mod.step} / {mod.tag}
                  </span>
                  <BookOpen className="w-4 h-4 text-brand shrink-0" />
                </div>
                <h3 className="text-base font-semibold text-ink leading-snug">
                  {mod.title}
                </h3>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {mod.summary}
                </p>
              </div>
              <div className="pt-2.5 border-t border-hairline text-xs font-medium text-ink">
                <span className="text-brand font-semibold">Outcome:</span> {mod.outcome}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-hairline bg-surface overflow-hidden">
          <div className="px-6 py-3.5 border-b border-hairline bg-surface-tint/70 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-editorial text-lg font-semibold text-ink">
              How Aptivision Breaks the Transactional Agency Mold
            </h3>
            <span className="font-mono text-xs text-brand font-semibold">
              Skill-First Standard
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-hairline bg-canvas text-xs font-mono uppercase tracking-wider text-ink-muted">
                  <th className="py-2.5 px-6">Dimension</th>
                  <th className="py-2.5 px-6">Legacy Staffing Agencies</th>
                  <th className="py-2.5 px-6 text-brand">Aptivision Consultancy Model</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {MODEL_COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension}>
                    <td className="py-3 px-6 font-semibold text-ink">{row.dimension}</td>
                    <td className="py-3 px-6 text-ink-secondary">{row.traditional}</td>
                    <td className="py-3 px-6 font-medium text-ink bg-surface-tint/40">
                      {row.aptivision}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
