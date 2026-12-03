import Link from "next/link";
import { redirect } from "next/navigation";

import { JobEditorForm } from "@/components/admin/JobEditorForm";
import { getSessionAdmin } from "@/lib/auth";

export default async function AdminNewCareerPage() {
  const admin = await getSessionAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#4A0FA6]">
            Internal Careers
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#160A2E]">
            Create Internal Vacancy
          </h1>
        </div>
        <Link
          href="/admin/careers"
          className="text-sm font-medium text-[#5A516D] hover:text-[#4A0FA6]"
        >
          &larr; Back to Vacancies
        </Link>
      </div>

      <JobEditorForm mode="create" />
    </div>
  );
}
