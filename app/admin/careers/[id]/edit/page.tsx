import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { JobEditorForm } from "@/components/admin/JobEditorForm";
import { getDb } from "@/db";
import { internalJobs } from "@/db/schema";
import { getSessionAdmin } from "@/lib/auth";

export default async function AdminEditCareerPage({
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand font-semibold">
            Edit Internal Vacancy
          </p>
          <h1 className="mt-1 font-editorial text-3xl font-semibold text-ink">
            {job.title}
          </h1>
        </div>
        <Link
          href="/admin/careers"
          className="text-sm font-semibold text-ink-secondary hover:text-brand"
        >
          &larr; Back to Vacancies
        </Link>
      </div>

      <JobEditorForm
        mode="edit"
        initial={{
          id: job.id,
          title: job.title,
          slug: job.slug,
          department: job.department,
          location: job.location,
          workMode: job.workMode,
          employmentType: job.employmentType,
          compensationBand: job.compensationBand ?? "",
          summary: job.summary,
          descriptionMd: job.descriptionMd,
          requirementsMd: job.requirementsMd,
          status: job.status,
        }}
      />
    </div>
  );
}
