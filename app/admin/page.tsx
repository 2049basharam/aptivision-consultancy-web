import { desc, eq, sql } from "drizzle-orm";
import {
  ArrowRight,
  Briefcase,
  FileText,
  Inbox,
  ShieldCheck,
  Users,
} from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { getDb } from "@/db";
import {
  adminAuditLogs,
  businessEnquiries,
  internalJobs,
  jobApplications,
} from "@/db/schema";
import { getSessionAdmin } from "@/lib/auth";

function formatAuditDetails(action: string, metadataJson: string | null): string {
  if (!metadataJson) return "-";
  try {
    const parsed = JSON.parse(metadataJson) as Record<string, string | number | null>;
    if (action === "ADMIN_LOGIN" && parsed.email) {
      return `Signed in as ${parsed.email}`;
    }
    if (parsed.previousStatus && parsed.nextStatus) {
      return `${parsed.previousStatus} -> ${parsed.nextStatus}`;
    }
    if (parsed.slug && parsed.status) {
      return `/${parsed.slug} (${parsed.status})`;
    }
    if (parsed.filename) {
      return `Downloaded ${parsed.filename}`;
    }
    if (parsed.serviceIntent) {
      return `${parsed.serviceIntent} (${parsed.emailMode || "email"})`;
    }
    return Object.entries(parsed)
      .map(([k, v]) => `${k}: ${v}`)
      .join(" · ");
  } catch {
    return metadataJson;
  }
}

export default async function AdminDashboardPage() {
  const admin = await getSessionAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const db = await getDb();

  const [jobCounts] = await db
    .select({
      total: sql<number>`count(*)`,
      published: sql<number>`sum(case when ${internalJobs.status} = 'PUBLISHED' then 1 else 0 end)`,
      drafts: sql<number>`sum(case when ${internalJobs.status} = 'DRAFT' then 1 else 0 end)`,
    })
    .from(internalJobs);

  const [appCounts] = await db
    .select({
      total: sql<number>`count(*)`,
      newApps: sql<number>`sum(case when ${jobApplications.status} = 'NEW' then 1 else 0 end)`,
    })
    .from(jobApplications);

  const [enquiryCounts] = await db
    .select({
      total: sql<number>`count(*)`,
      newEnquiries: sql<number>`sum(case when ${businessEnquiries.status} = 'NEW' then 1 else 0 end)`,
    })
    .from(businessEnquiries);

  const recentEnquiries = await db
    .select()
    .from(businessEnquiries)
    .orderBy(desc(businessEnquiries.createdAt))
    .limit(4);

  const recentApps = await db
    .select({
      id: jobApplications.id,
      fullName: jobApplications.fullName,
      email: jobApplications.email,
      status: jobApplications.status,
      createdAt: jobApplications.createdAt,
      jobTitle: internalJobs.title,
    })
    .from(jobApplications)
    .leftJoin(internalJobs, eq(jobApplications.jobId, internalJobs.id))
    .orderBy(desc(jobApplications.createdAt))
    .limit(4);

  const recentLogs = await db
    .select()
    .from(adminAuditLogs)
    .orderBy(desc(adminAuditLogs.createdAt))
    .limit(10);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand font-semibold">
            Executive Operations
          </p>
          <h1 className="mt-1 font-editorial text-3xl font-semibold text-ink">
            Admin Overview
          </h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/careers/new"
            className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-hover"
          >
            + New Internal Vacancy
          </Link>
          <Link
            href="/admin/enquiries"
            className="rounded-lg border border-hairline-strong bg-surface px-4 py-2 text-sm font-semibold text-ink transition hover:border-brand"
          >
            Review Client Enquiries
          </Link>
        </div>
      </div>

      {/* Clickable Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link
          href="/admin/careers"
          className="group rounded-xl border border-hairline bg-surface p-5 transition hover:border-brand"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              Published Vacancies
            </p>
            <Briefcase className="h-4 w-4 text-brand" />
          </div>
          <p className="mt-2 font-editorial text-3xl font-semibold text-ink">
            {Number(jobCounts?.published ?? 0)}
          </p>
          <p className="mt-1 flex items-center justify-between text-xs text-ink-muted">
            <span>
              {Number(jobCounts?.drafts ?? 0)} drafts &middot;{" "}
              {Number(jobCounts?.total ?? 0)} total
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-brand opacity-0 transition group-hover:opacity-100" />
          </p>
        </Link>

        <Link
          href="/admin/applications"
          className="group rounded-xl border border-hairline bg-surface p-5 transition hover:border-brand"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              Candidate Applications
            </p>
            <Users className="h-4 w-4 text-brand" />
          </div>
          <p className="mt-2 font-editorial text-3xl font-semibold text-ink">
            {Number(appCounts?.total ?? 0)}
          </p>
          <p className="mt-1 flex items-center justify-between text-xs text-ink-muted">
            <span>{Number(appCounts?.newApps ?? 0)} awaiting review</span>
            <ArrowRight className="h-3.5 w-3.5 text-brand opacity-0 transition group-hover:opacity-100" />
          </p>
        </Link>

        <Link
          href="/admin/enquiries"
          className="group rounded-xl border border-hairline bg-surface p-5 transition hover:border-brand"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              B2B Enquiries
            </p>
            <Inbox className="h-4 w-4 text-brand" />
          </div>
          <p className="mt-2 font-editorial text-3xl font-semibold text-ink">
            {Number(enquiryCounts?.total ?? 0)}
          </p>
          <p className="mt-1 flex items-center justify-between text-xs text-ink-muted">
            <span>{Number(enquiryCounts?.newEnquiries ?? 0)} new leads</span>
            <ArrowRight className="h-3.5 w-3.5 text-brand opacity-0 transition group-hover:opacity-100" />
          </p>
        </Link>

        <Link
          href="/careers"
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-xl border border-hairline bg-surface p-5 transition hover:border-brand"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              Public Careers Page
            </p>
            <ShieldCheck className="h-4 w-4 text-emerald-700" />
          </div>
          <p className="mt-2 text-sm font-semibold text-ink">
            Active &amp; DPDP Compliant
          </p>
          <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand group-hover:underline">
            <span>Open /careers</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </p>
        </Link>
      </div>

      {/* Live Action Panels */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-hairline bg-surface p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-lg font-semibold text-ink">
              Latest Client Enquiries
            </h2>
            <Link
              href="/admin/enquiries"
              className="text-xs font-semibold text-brand hover:underline"
            >
              View All &rarr;
            </Link>
          </div>
          {recentEnquiries.length === 0 ? (
            <p className="rounded-lg bg-canvas p-4 text-sm text-ink-secondary">
              No client consultation enquiries received yet.
            </p>
          ) : (
            <div className="divide-y divide-hairline">
              {recentEnquiries.map((item) => (
                <div key={item.id} className="py-3 flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold text-sm text-ink">
                      {item.companyName}
                    </div>
                    <div className="text-xs text-ink-secondary">
                      {item.fullName} &middot; {item.serviceIntent} &middot; {item.geography}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-surface-tint px-2.5 py-0.5 font-mono text-[11px] font-semibold text-brand">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-xl border border-hairline bg-surface p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-lg font-semibold text-ink">
              Latest Candidate Applications
            </h2>
            <Link
              href="/admin/applications"
              className="text-xs font-semibold text-brand hover:underline"
            >
              View All &rarr;
            </Link>
          </div>
          {recentApps.length === 0 ? (
            <p className="rounded-lg bg-canvas p-4 text-sm text-ink-secondary">
              No candidate applications or general expressions received yet.
            </p>
          ) : (
            <div className="divide-y divide-hairline">
              {recentApps.map((app) => (
                <div key={app.id} className="py-3 flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold text-sm text-ink">{app.fullName}</div>
                    <div className="text-xs text-ink-secondary">
                      {app.jobTitle || "General Talent Expression"} &middot; {app.email}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-surface-tint px-2.5 py-0.5 font-mono text-[11px] font-semibold text-brand">
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Audit Log */}
      <section className="rounded-xl border border-hairline bg-surface p-6">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-brand" />
          <h2 className="font-editorial text-lg font-semibold text-ink">
            Recent Audit Activity
          </h2>
        </div>
        {recentLogs.length === 0 ? (
          <p className="mt-3 text-sm text-ink-secondary">
            No audit events recorded yet.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-hairline text-xs uppercase tracking-wider text-ink-secondary">
                  <th className="py-2.5 pr-4">Action</th>
                  <th className="py-2.5 pr-4">Target</th>
                  <th className="py-2.5 pr-4">Summary</th>
                  <th className="py-2.5">UTC Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline/70">
                {recentLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-canvas/70">
                    <td className="py-2.5 pr-4">
                      <span className="inline-block rounded bg-surface-tint px-2 py-0.5 font-mono text-[11px] font-semibold text-brand">
                        {log.action}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4 text-xs text-ink">
                      {log.targetType} ({log.targetId.slice(0, 8)})
                    </td>
                    <td className="py-2.5 pr-4 text-xs text-ink-secondary">
                      {formatAuditDetails(log.action, log.metadataJson)}
                    </td>
                    <td className="py-2.5 font-mono text-xs text-ink-muted">
                      {new Date(log.createdAt).toISOString().replace("T", " ").slice(0, 19)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
