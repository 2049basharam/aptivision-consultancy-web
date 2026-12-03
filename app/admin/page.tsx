import { desc, sql } from "drizzle-orm";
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

  const recentLogs = await db
    .select()
    .from(adminAuditLogs)
    .orderBy(desc(adminAuditLogs.createdAt))
    .limit(10);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#4A0FA6]">
            Executive Operations
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#160A2E]">
            Admin Overview
          </h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/careers/new"
            className="rounded-lg bg-[#160A2E] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#4A0FA6]"
          >
            + New Internal Vacancy
          </Link>
          <Link
            href="/admin/enquiries"
            className="rounded-lg border border-[#D8D0E5] bg-white px-4 py-2 text-sm font-medium text-[#160A2E] transition hover:border-[#4A0FA6]"
          >
            Review Client Enquiries
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#E7E2F0] bg-white p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-[#5A516D]">
            Published Vacancies
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-[#160A2E]">
            {Number(jobCounts?.published ?? 0)}
          </p>
          <p className="mt-1 text-xs text-[#736A86]">
            {Number(jobCounts?.drafts ?? 0)} drafts · {Number(jobCounts?.total ?? 0)} total
          </p>
        </div>

        <div className="rounded-xl border border-[#E7E2F0] bg-white p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-[#5A516D]">
            Candidate Applications
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-[#160A2E]">
            {Number(appCounts?.total ?? 0)}
          </p>
          <p className="mt-1 text-xs text-[#736A86]">
            {Number(appCounts?.newApps ?? 0)} awaiting review
          </p>
        </div>

        <div className="rounded-xl border border-[#E7E2F0] bg-white p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-[#5A516D]">
            B2B Enquiries
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-[#160A2E]">
            {Number(enquiryCounts?.total ?? 0)}
          </p>
          <p className="mt-1 text-xs text-[#736A86]">
            {Number(enquiryCounts?.newEnquiries ?? 0)} new leads
          </p>
        </div>

        <div className="rounded-xl border border-[#E7E2F0] bg-white p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-[#5A516D]">
            Public Careers Page
          </p>
          <p className="mt-2 text-sm font-medium text-[#160A2E]">
            Active & DPDP Compliant
          </p>
          <Link
            href="/careers"
            className="mt-2 inline-block text-xs font-medium text-[#4A0FA6] hover:underline"
          >
            View /careers &rarr;
          </Link>
        </div>
      </div>

      <section className="rounded-xl border border-[#E7E2F0] bg-white p-6">
        <h2 className="font-serif text-lg font-semibold text-[#160A2E]">
          Recent Audit Activity
        </h2>
        {recentLogs.length === 0 ? (
          <p className="mt-3 text-sm text-[#5A516D]">No audit events recorded yet.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#EFEBF5] text-xs uppercase tracking-wider text-[#5A516D]">
                  <th className="py-2 pr-4">Action</th>
                  <th className="py-2 pr-4">Target</th>
                  <th className="py-2 pr-4">Details</th>
                  <th className="py-2">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F4F1F8]">
                {recentLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="py-2.5 pr-4 font-mono text-xs font-medium text-[#4A0FA6]">
                      {log.action}
                    </td>
                    <td className="py-2.5 pr-4 text-xs text-[#140B24]">
                      {log.targetType} ({log.targetId.slice(0, 8)})
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-xs text-[#5A516D]">
                      {log.metadataJson || "-"}
                    </td>
                    <td className="py-2.5 text-xs text-[#736A86]">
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
