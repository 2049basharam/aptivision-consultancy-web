"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Briefcase } from "lucide-react";
import { CareerApplyForm } from "@/components/forms/CareerApplyForm";

export interface PublicJobCard {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  workMode: "ONSITE" | "HYBRID" | "REMOTE";
  employmentType: "FULL_TIME" | "CONTRACT" | "INTERNSHIP";
  summary: string;
}

const MODE_LABELS: Record<PublicJobCard["workMode"], string> = {
  ONSITE: "On-site",
  HYBRID: "Hybrid",
  REMOTE: "Remote",
};

const TYPE_LABELS: Record<PublicJobCard["employmentType"], string> = {
  FULL_TIME: "Full-Time",
  CONTRACT: "Contract",
  INTERNSHIP: "Internship",
};

export function CareersListClient({ jobs }: { jobs: PublicJobCard[] }) {
  const [deptFilter, setDeptFilter] = useState("ALL");
  const [modeFilter, setModeFilter] = useState("ALL");

  const departments = useMemo(
    () => ["ALL", ...Array.from(new Set(jobs.map((j) => j.department)))],
    [jobs]
  );

  const filtered = useMemo(() => {
    return jobs.filter((j) => {
      if (deptFilter !== "ALL" && j.department !== deptFilter) return false;
      if (modeFilter !== "ALL" && j.workMode !== modeFilter) return false;
      return true;
    });
  }, [jobs, deptFilter, modeFilter]);

  if (jobs.length === 0) {
    return (
      <div className="space-y-8">
        <div className="p-6 sm:p-7 rounded-xl border border-hairline bg-canvas space-y-5">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand font-semibold">
              Specialist Practice Bench &bull; Always Open
            </p>
            <h2 className="font-editorial text-2xl font-semibold text-ink">
              Join Our Core Search, Niche Sourcing &amp; RPO Network
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed max-w-2xl">
              While we keep public requisitions selective to maintain candidate evaluation quality,
              we continuously evaluate practitioners across three internal growth tracks in
              Hyderabad and hybrid locations. Submit your CV directly below for confidential
              consideration.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
            <div className="rounded-lg border border-hairline bg-surface p-3.5 space-y-1">
              <div className="font-semibold text-ink">Executive Search &amp; Client Partners</div>
              <p className="text-ink-secondary">
                Account-owning advisors driving calibration, client reporting &amp; CXO/VP hiring.
              </p>
            </div>
            <div className="rounded-lg border border-hairline bg-surface p-3.5 space-y-1">
              <div className="font-semibold text-ink">Niche IT &amp; Domain Sourcers</div>
              <p className="text-ink-secondary">
                Specialists fluent in SAP, Oracle, Salesforce, ServiceNow, ADP, AI/ML, IVR &amp; Cloud.
              </p>
            </div>
            <div className="rounded-lg border border-hairline bg-surface p-3.5 space-y-1">
              <div className="font-semibold text-ink">RPO Delivery &amp; Candidate Operations</div>
              <p className="text-ink-secondary">
                Embedded hiring-pod leads, coordination specialists &amp; DPDP-compliant staffing ops.
              </p>
            </div>
          </div>
        </div>
        <CareerApplyForm jobId={null} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {jobs.length >= 4 && (
        <div className="flex flex-wrap gap-3 items-center pb-2 border-b border-hairline">
          <select
            aria-label="Filter by department"
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="rounded-lg border border-hairline-strong bg-surface px-3 py-2 text-xs font-medium text-ink"
          >
            {departments.map((d) => (
              <option key={d} value={d}>
                {d === "ALL" ? "All Departments" : d}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by work mode"
            value={modeFilter}
            onChange={(e) => setModeFilter(e.target.value)}
            className="rounded-lg border border-hairline-strong bg-surface px-3 py-2 text-xs font-medium text-ink"
          >
            <option value="ALL">All Work Modes</option>
            <option value="HYBRID">Hybrid</option>
            <option value="ONSITE">On-site</option>
            <option value="REMOTE">Remote</option>
          </select>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {filtered.map((job) => (
          <div
            key={job.id}
            className="bg-canvas border border-hairline rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 hover:border-brand/50 transition-colors"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="bg-surface-tint text-brand font-semibold px-2.5 py-0.5 rounded">
                  {job.department}
                </span>
                <span className="inline-flex items-center gap-1 text-ink-muted">
                  <MapPin className="w-3.5 h-3.5" />
                  {job.location} &bull; {MODE_LABELS[job.workMode]}
                </span>
                <span className="inline-flex items-center gap-1 text-ink-muted">
                  <Briefcase className="w-3.5 h-3.5" />
                  {TYPE_LABELS[job.employmentType]}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-ink">{job.title}</h3>
              <p className="text-sm text-ink-secondary leading-relaxed">{job.summary}</p>
            </div>

            <Link
              href={`/careers/${job.slug}`}
              className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-brand hover:bg-brand-hover text-white text-sm font-semibold px-5 py-2.5 transition-colors"
            >
              <span>View Role</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
