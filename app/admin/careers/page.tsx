import { desc, sql } from "drizzle-orm";
import Link from "next/link";
import { redirect } from "next/navigation";

import { AdminJobsTable } from "@/components/admin/AdminJobsTable";
import { getDb } from "@/db";
import { internalJobs, jobApplications } from "@/db/schema";
import { getSessionAdmin } from "@/lib/auth";

export default async function AdminCareersPage() {
  const admin = await getSessionAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const db = await getDb();
  const jobs = await db
    .select()
    .from(internalJobs)
    .orderBy(desc(internalJobs.updatedAt));

  const counts = await db
    .select({
      jobId: jobApplications.jobId,
      count: sql<number>`count(*)`,
    })
    .from(jobApplications)
    .groupBy(jobApplications.jobId);

  const countMap = new Map<string, number>();
  for (const c of counts) {
    if (c.jobId) countMap.set(c.jobId, Number(c.count));
  }

  const serialized = jobs.map((job) => ({
    id: job.id,
    slug: job.slug,
    title: job.title,
    department: job.department,
    location: job.location,
    status: job.status,
    applicationCount: countMap.get(job.id) ?? 0,
    updatedAt: new Date(job.updatedAt).toISOString(),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand font-semibold">
            Internal Hiring Only
          </p>
          <h1 className="mt-1 font-editorial text-3xl font-semibold text-ink">
            Internal Vacancies
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Publish, unpublish, edit, or archive roles for Aptivision
            Consultancy&apos;s own team.
          </p>
        </div>

        <Link
          href="/admin/careers/new"
          className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-hover"
        >
          + Create Vacancy
        </Link>
      </div>

      <AdminJobsTable jobs={serialized} />
    </div>
  );
}
