"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Cpu } from "lucide-react";
import { NICHE_IT_PRACTICES } from "@/content/homepage";

const TECH_GROUPS = [
  { id: "ALL", label: "All (8)" },
  { id: "ENTERPRISE", label: "ERP & CRM" },
  { id: "WORKFLOW", label: "Workflow & Payroll" },
  { id: "AI_CLOUD_VOICE", label: "AI, Cloud & Voice" },
] as const;

type TechGroupId = (typeof TECH_GROUPS)[number]["id"];

function getTechGroup(id: string): TechGroupId {
  if (id === "sap" || id === "oracle" || id === "salesforce") return "ENTERPRISE";
  if (id === "servicenow" || id === "adp") return "WORKFLOW";
  return "AI_CLOUD_VOICE";
}

export function NicheTechShowcase({
  heading = "Specialized & Niche IT Technologies",
  subcopy = "Certified implementation talent, permanent architects, and delivery pods across eight high-demand enterprise stacks.",
  showRoles = true,
}: {
  heading?: string;
  subcopy?: string;
  showRoles?: boolean;
}) {
  const [activeGroup, setActiveGroup] = useState<TechGroupId>("ALL");

  const visiblePractices = useMemo(() => {
    if (activeGroup === "ALL") return NICHE_IT_PRACTICES;
    return NICHE_IT_PRACTICES.filter((t) => getTechGroup(t.id) === activeGroup);
  }, [activeGroup]);

  return (
    <div className="rounded-2xl border border-hairline bg-surface-tint/50 p-5 sm:p-7 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-brand font-semibold">
              <Cpu className="w-4 h-4" />
              <span>Specialized &amp; Niche IT Technologies</span>
            </div>
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-ink">
              {heading}
            </h3>
            <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed max-w-2xl">
              {subcopy}
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-hairline bg-surface p-1"
            role="tablist"
            aria-label="Filter IT practices"
          >
            {TECH_GROUPS.map((grp) => {
              const active = activeGroup === grp.id;
              return (
                <button
                  key={grp.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveGroup(grp.id)}
                  className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-brand text-white shadow-xs"
                      : "text-ink-secondary hover:text-ink hover:bg-canvas"
                  }`}
                >
                  {grp.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="group rounded-xl border border-hairline bg-surface overflow-hidden">
            <div className="aspect-[16/9] w-full bg-surface-tint overflow-hidden">
              <img
                src="/images/niche-tech-engineering.webp"
                alt="Enterprise software, ERP, cloud, and AI architects collaborating"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
            </div>
            <div className="px-3.5 py-2 border-t border-hairline flex items-center justify-between text-[11px] font-mono text-ink-secondary">
              <span>Dedicated Niche IT Delivery Desks</span>
              <span className="text-brand font-semibold">Permanent &amp; Contract</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-hairline rounded-xl overflow-hidden bg-surface divide-y sm:divide-y-0 sm:grid-flow-row">
        {visiblePractices.map((tech, idx) => (
          <div
            key={tech.id}
            className={`p-5 flex flex-col justify-between space-y-3.5 transition-colors hover:bg-surface-tint/35 border-hairline ${
              idx % 4 !== 3 ? "lg:border-r" : ""
            } ${idx % 2 === 0 ? "sm:border-r lg:border-r-0" : ""} ${
              idx < visiblePractices.length - (visiblePractices.length % 4 || 4)
                ? "lg:border-b"
                : ""
            } ${idx < visiblePractices.length - 2 ? "sm:border-b lg:border-b-0" : ""}`}
          >
            <div className="space-y-2">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand">
                {tech.category}
              </div>
              <h4 className="font-editorial text-lg font-semibold text-ink">
                {tech.name}
              </h4>
              <p className="text-xs text-ink-secondary leading-relaxed">
                {tech.summary}
              </p>
              <div className="flex flex-wrap gap-1 pt-0.5">
                {tech.stacks.slice(0, 3).map((stack) => (
                  <span
                    key={stack}
                    className="rounded border border-hairline bg-canvas px-1.5 py-0.5 font-mono text-[10px] text-ink-secondary"
                  >
                    {stack}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2.5 border-t border-hairline/70 space-y-1.5">
              {showRoles ? (
                <div className="text-[11px] text-ink-muted leading-snug">
                  <strong className="text-ink font-medium">Roles:</strong> {tech.roles}
                </div>
              ) : null}
              <Link
                href={`/contact?intent=TALENT_ACQUISITION&tech=${encodeURIComponent(tech.name)}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
              >
                <span>Source {tech.name} Talent</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
