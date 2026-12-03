"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export interface AdminJobRow {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  status: "DRAFT" | "PUBLISHED" | "UNPUBLISHED" | "ARCHIVED";
  applicationCount: number;
  updatedAt: string;
}

const STATUS_BADGE: Record<AdminJobRow["status"], string> = {
  PUBLISHED: "bg-emerald-50 text-emerald-800 border-emerald-200",
  DRAFT: "bg-amber-50 text-amber-800 border-amber-200",
  UNPUBLISHED: "bg-slate-100 text-slate-700 border-slate-200",
  ARCHIVED: "bg-zinc-100 text-zinc-600 border-zinc-200",
};

export function AdminJobsTable({ jobs }: { jobs: AdminJobRow[] }) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);

  async function updateStatus(id: string, status: AdminJobRow["status"]) {
    setBusyId(id);
    try {
      await fetch(`/api/admin/jobs/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  if (jobs.length === 0) {
    return (
      <div className="rounded-xl border border-[#E7E2F0] bg-white p-10 text-center">
        <p className="text-sm text-[#5A516D]">
          No internal vacancies created yet.
        </p>
        <Link
          href="/admin/careers/new"
          className="mt-4 inline-block rounded-lg bg-[#160A2E] px-4 py-2 text-sm font-medium text-white hover:bg-[#4A0FA6]"
        >
          Create First Internal Vacancy
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-[#E7E2F0] bg-white">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-[#EFEBF5] bg-[#FAF9FC] text-xs uppercase tracking-wider text-[#5A516D]">
            <th className="px-4 py-3">Role Title</th>
            <th className="px-4 py-3">Department</th>
            <th className="px-4 py-3">Location</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Applications</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F4F1F8]">
          {jobs.map((job) => (
            <tr key={job.id}>
              <td className="px-4 py-3.5">
                <div className="font-medium text-[#160A2E]">{job.title}</div>
                <div className="font-mono text-xs text-[#736A86]">/careers/{job.slug}</div>
              </td>
              <td className="px-4 py-3.5 text-[#5A516D]">{job.department}</td>
              <td className="px-4 py-3.5 text-[#5A516D]">{job.location}</td>
              <td className="px-4 py-3.5">
                <span
                  className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_BADGE[job.status]}`}
                >
                  {job.status}
                </span>
              </td>
              <td className="px-4 py-3.5">
                <Link
                  href={`/admin/careers/${job.id}/applications`}
                  className="font-medium text-[#4A0FA6] hover:underline"
                >
                  {job.applicationCount} received
                </Link>
              </td>
              <td className="px-4 py-3.5 text-right">
                <div className="flex flex-wrap justify-end gap-2">
                  <Link
                    href={`/admin/careers/${job.id}/edit`}
                    className="rounded border border-[#D8D0E5] px-2.5 py-1 text-xs font-medium text-[#160A2E] hover:border-[#4A0FA6]"
                  >
                    Edit
                  </Link>
                  {job.status !== "PUBLISHED" ? (
                    <button
                      type="button"
                      disabled={busyId === job.id}
                      onClick={() => void updateStatus(job.id, "PUBLISHED")}
                      className="rounded border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 hover:bg-emerald-100 disabled:opacity-50"
                    >
                      Publish
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={busyId === job.id}
                      onClick={() => void updateStatus(job.id, "UNPUBLISHED")}
                      className="rounded border border-[#D8D0E5] px-2.5 py-1 text-xs font-medium text-[#5A516D] hover:bg-[#FAF9FC] disabled:opacity-50"
                    >
                      Unpublish
                    </button>
                  )}
                  {job.status !== "ARCHIVED" ? (
                    <button
                      type="button"
                      disabled={busyId === job.id}
                      onClick={() => void updateStatus(job.id, "ARCHIVED")}
                      className="rounded border border-[#E7E2F0] px-2.5 py-1 text-xs font-medium text-[#736A86] hover:text-red-700 disabled:opacity-50"
                    >
                      Archive
                    </button>
                  ) : null}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
