import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { ApplicationsTable } from "@/components/admin/ApplicationsTable";
import { getDb } from "@/db";
import { internalJobs, jobApplications } from "@/db/schema";
import { getSessionAdmin } from "@/lib/auth";

export default async function AdminCareerApplicationsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const admin = await getSessionAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const { id } = await params;
  const db = await getDb();
  const [job] = await db
    .select()
    .from(internalJobs)
    .where(eq(internalJobs.id, id))
    .limit(1);

  if (!job) {
    notFound();
  }

  const rows = await db
    .select()
    .from(jobApplications)
    .where(eq(jobApplications.jobId, id))
    .orderBy(desc(jobApplications.createdAt));

  const serialized = rows.map((row) => ({
    id: row.id,
    fullName: row.fullName,
    email: row.email,
    phone: row.phone,
    city: row.city,
    linkedinUrl: row.linkedinUrl,
    coverNote: row.coverNote,
    resumeFilename: row.resumeFilename,
    status: row.status,
    internalNotes: row.internalNotes,
    consentTalentPool: row.consentTalentPool,
    retentionExpiresAt: new Date(row.retentionExpiresAt).toISOString(),
    anonymizedAt: row.anonymizedAt ? new Date(row.anonymizedAt).toISOString() : null,
    createdAt: new Date(row.createdAt).toISOString(),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand font-semibold">
            Candidate Submissions
          </p>
          <h1 className="mt-1 font-editorial text-3xl font-semibold text-ink">
            {job.title}
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            {job.department} &middot; {job.location} &middot; {serialized.length} application(s)
          </p>
        </div>

        <Link
          href="/admin/careers"
          className="text-sm font-semibold text-ink-secondary hover:text-brand"
        >
          &larr; Back to Vacancies
        </Link>
      </div>

      <ApplicationsTable applications={serialized} />
    </div>
  );
}
