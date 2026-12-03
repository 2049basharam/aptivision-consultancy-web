import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import { redirect } from "next/navigation";

import { ApplicationsTable } from "@/components/admin/ApplicationsTable";
import { PurgeExpiredButton } from "@/components/admin/PurgeExpiredButton";
import { getDb } from "@/db";
import { internalJobs, jobApplications } from "@/db/schema";
import { getSessionAdmin } from "@/lib/auth";

export default async function AdminAllApplicationsPage() {
  const admin = await getSessionAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const db = await getDb();
  const rows = await db
    .select({
      app: jobApplications,
      jobTitle: internalJobs.title,
    })
    .from(jobApplications)
    .leftJoin(internalJobs, eq(jobApplications.jobId, internalJobs.id))
    .orderBy(desc(jobApplications.createdAt));

  const nowMs = Date.now();
  const expiredCount = rows.filter(
    ({ app }) =>
      !app.anonymizedAt && new Date(app.retentionExpiresAt).getTime() < nowMs
  ).length;

  const serialized = rows.map(({ app, jobTitle }) => ({
    id: app.id,
    jobTitle: jobTitle || "General Talent Expression",
    fullName: app.fullName,
    email: app.email,
    phone: app.phone,
    city: app.city,
    linkedinUrl: app.linkedinUrl,
    coverNote: app.coverNote,
    resumeFilename: app.resumeFilename,
    status: app.status,
    internalNotes: app.internalNotes,
    consentTalentPool: app.consentTalentPool,
    retentionExpiresAt: new Date(app.retentionExpiresAt).toISOString(),
    anonymizedAt: app.anonymizedAt ? new Date(app.anonymizedAt).toISOString() : null,
    createdAt: new Date(app.createdAt).toISOString(),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand font-semibold">
            Candidate Submissions
          </p>
          <h1 className="mt-1 font-editorial text-3xl font-semibold text-ink">
            All Applications &amp; Talent Expressions
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Includes role-specific internal applications and general expressions
            submitted via /careers.
          </p>
        </div>

        <Link
          href="/admin/careers"
          className="text-sm font-semibold text-brand hover:underline"
        >
          Manage Internal Vacancies &rarr;
        </Link>
      </div>

      <PurgeExpiredButton expiredCount={expiredCount} />

      <ApplicationsTable applications={serialized} showJobTitle />
    </div>
  );
}
