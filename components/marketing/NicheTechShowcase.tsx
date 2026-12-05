"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Cloud,
  Cpu,
  Database,
  Headphones,
  Layers,
  Users,
  Workflow,
} from "lucide-react";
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

function getTechIcon(id: string) {
  switch (id) {
    case "sap":
      return Layers;
    case "oracle":
      return Database;
    case "salesforce":
      return Cloud;
    case "servicenow":
      return Workflow;
    case "adp":
      return Users;
    case "ai-ml":
      return Bot;
    case "contact-centre-ivr":
      return Headphones;
    default:
      return Cpu;
  }
}

export function NicheTechShowcase({
  heading = "Specialized & Niche IT Technologies",
  subcopy = "Certified implementation talent, permanent architects, and delivery pods across eight high-demand enterprise stacks.",
  showRoles = true,
  imageSrc = "/images/niche-tech-engineering.webp",
  imageAlt = "Enterprise software, ERP, cloud, and AI architects collaborating",
}: {
  heading?: string;
  subcopy?: string;
  showRoles?: boolean;
  imageSrc?: string;
  imageAlt?: string;
}) {
  const [activeGroup, setActiveGroup] = useState<TechGroupId>("ALL");

  const visiblePractices = useMemo(() => {
    if (activeGroup === "ALL") return NICHE_IT_PRACTICES;
    return NICHE_IT_PRACTICES.filter((t) => getTechGroup(t.id) === activeGroup);
  }, [activeGroup]);

  return (
    <div className="rounded-2xl border border-hairline-strong/70 bg-gradient-to-b from-surface-tint/80 to-surface p-5 sm:p-8 space-y-6 shadow-xs">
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
            <p className="text-sm text-ink-secondary leading-relaxed max-w-2xl">
              {subcopy}
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-hairline-strong/70 bg-surface p-1 shadow-xs"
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
                  className={`cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-brand text-white shadow-sm"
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
          <div className="group rounded-xl border border-hairline-strong/70 bg-surface overflow-hidden shadow-sm">
            <div className="aspect-[16/9] w-full bg-surface-tint overflow-hidden">
              <img
                src={imageSrc}
                alt={imageAlt}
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {visiblePractices.map((tech) => {
          const Icon = getTechIcon(tech.id);
          return (
            <div
              key={tech.id}
              className="group bg-surface border border-hairline-strong/70 rounded-xl p-5 flex flex-col justify-between space-y-4 shadow-xs hover:shadow-lg hover:border-brand hover:-translate-y-1 transition-all duration-300"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-md bg-surface-tint px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand">
                    {tech.category}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-plum-ink text-brand-accent flex items-center justify-center shrink-0 group-hover:bg-brand group-hover:text-white transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <h4 className="font-editorial text-xl font-semibold text-ink group-hover:text-brand transition-colors">
                  {tech.name}
                </h4>

                <p className="text-[13.5px] text-ink-secondary leading-relaxed">
                  {tech.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {tech.stacks.slice(0, 3).map((stack) => (
                    <span
                      key={stack}
                      className="rounded-md border border-brand/15 bg-surface-tint/80 px-2 py-0.5 font-mono text-[10.5px] font-medium text-ink"
                    >
                      {stack}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-hairline space-y-2">
                {showRoles ? (
                  <div className="text-[11px] text-ink-muted leading-snug">
                    <strong className="text-ink font-medium">Roles:</strong> {tech.roles}
                  </div>
                ) : null}
                <Link
                  href={`/contact?intent=TALENT_ACQUISITION&tech=${encodeURIComponent(tech.name)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
                >
                  <span>Source {tech.name} Talent</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
