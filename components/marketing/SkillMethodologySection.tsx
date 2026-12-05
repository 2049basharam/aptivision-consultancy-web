import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Compass, GraduationCap, Target } from "lucide-react";
import { HOW_WE_DO_MODULES, MODEL_COMPARISON_ROWS } from "@/content/homepage";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const MODULE_ICONS = [Target, CheckCircle2, GraduationCap, BookOpen];

export function SkillMethodologySection({
  eyebrow = "02 / What We Do & How We Do It",
  heading = "Skill-Based Intelligence, Training & Continuous Learning",
  showApproachLink = true,
  sectionId = "what-we-do",
  variant = "full",
}: {
  eyebrow?: string;
  heading?: string;
  showApproachLink?: boolean;
  sectionId?: string;
  variant?: "compact" | "full";
}) {
  return (
    <section
      id={sectionId}
      className="scroll-mt-20 border-b border-hairline bg-canvas"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="group rounded-xl border border-hairline-strong/70 bg-surface overflow-hidden shadow-sm">
                <div className="aspect-[16/9] w-full bg-surface-tint overflow-hidden">
                  <img
                    src="/images/gcc-engineering-studio.webp"
                    alt="Engineering and advisory specialists mapping technical capabilities on whiteboard"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                </div>
                <div className="px-4 py-2.5 border-t border-hairline flex items-center justify-between text-[11px] font-mono">
                  <span className="text-ink-secondary font-medium">
                    Assess &rarr; Map &rarr; Upskill &rarr; Retain
                  </span>
                  <span className="text-brand font-semibold">
                    Skill-First Architecture
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-3.5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand font-semibold">
                {eyebrow}
              </p>
              <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-ink tracking-tight leading-[1.15]">
                {heading}
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Legacy agencies match outdated job titles and discard adaptable builders. We anchor
                delivery in{" "}
                <strong className="font-semibold text-ink">
                  technical skill mapping, scenario vetting, and targeted skill-based training and
                  learning sprints
                </strong>{" "}
                so teams ramp faster and retain longer.
              </p>
              {showApproachLink ? (
                <div>
                  <Link
                    href="/approach"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                  >
                    <span>Compare Our Skill Model vs. Agencies</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : null}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HOW_WE_DO_MODULES.map((mod, idx) => {
              const Icon = MODULE_ICONS[idx % MODULE_ICONS.length] ?? Compass;
              const isHighlighted = mod.step === "03";
              return (
                <div
                  key={mod.step}
                  className={`group rounded-xl p-5 flex flex-col justify-between space-y-3 transition-all duration-300 hover:-translate-y-1 ${
                    isHighlighted
                      ? "bg-plum-ink text-white border border-brand-accent/40 shadow-md hover:shadow-xl"
                      : "bg-surface border border-hairline-strong/70 shadow-xs hover:shadow-lg hover:border-brand/60"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider ${
                          isHighlighted
                            ? "bg-brand-accent text-plum-ink"
                            : "bg-surface-tint text-brand"
                        }`}
                      >
                        <span>{mod.step}</span>
                        <span>/</span>
                        <span>{mod.tag}</span>
                      </span>
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isHighlighted
                            ? "bg-white/10 text-brand-accent"
                            : "bg-surface-tint text-brand group-hover:bg-brand group-hover:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h3
                      className={`text-base font-semibold leading-snug ${
                        isHighlighted ? "text-white" : "text-ink"
                      }`}
                    >
                      {mod.title}
                    </h3>

                    <p
                      className={`text-[13.5px] leading-relaxed ${
                        isHighlighted ? "text-slate-200" : "text-ink-secondary"
                      }`}
                    >
                      {mod.summary}
                    </p>
                  </div>

                  {variant === "full" ? (
                    <div
                      className={`pt-3 border-t text-xs font-medium ${
                        isHighlighted
                          ? "border-white/15 text-slate-200"
                          : "border-hairline text-ink"
                      }`}
                    >
                      <span
                        className={`font-semibold ${
                          isHighlighted ? "text-brand-accent" : "text-brand"
                        }`}
                      >
                        Outcome:
                      </span>{" "}
                      {mod.outcome}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        {variant === "full" ? (
          <ScrollReveal delayMs={120}>
            <div className="rounded-xl border border-hairline-strong/70 bg-surface overflow-hidden shadow-xs">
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
          </ScrollReveal>
        ) : null}
      </div>
    </section>
  );
}
