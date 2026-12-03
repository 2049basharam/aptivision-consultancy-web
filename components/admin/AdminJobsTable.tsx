"use client";

import { ExternalLink, Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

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

const STATUS_TABS: Array<"ALL" | AdminJobRow["status"]> = [
  "ALL",
  "PUBLISHED",
  "DRAFT",
  "UNPUBLISHED",
  "ARCHIVED",
];

export function AdminJobsTable({ jobs }: { jobs: AdminJobRow[] }) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<"ALL" | AdminJobRow["status"]>("ALL");
  const [query, setQuery] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const counts = useMemo(() => {
    const map: Record<string, number> = { ALL: jobs.length };
    for (const j of jobs) {
      map[j.status] = (map[j.status] || 0) + 1;
    }
    return map;
  }, [jobs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      if (statusFilter !== "ALL" && job.status !== statusFilter) return false;
      if (
        q &&
        !job.title.toLowerCase().includes(q) &&
        !job.department.toLowerCase().includes(q) &&
        !job.location.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [jobs, statusFilter, query]);

  async function updateStatus(id: string, status: AdminJobRow["status"]) {
    setBusyId(id);
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/admin/jobs/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        setErrorMsg("Unable to update vacancy status.");
        return;
      }
      router.refresh();
    } catch {
      setErrorMsg("Network error updating vacancy.");
    } finally {
      setBusyId(null);
    }
  }

  if (jobs.length === 0) {
    return (
      <div className="rounded-xl border border-hairline bg-surface p-10 text-center space-y-4">
        <p className="text-sm text-ink-secondary">
          No internal vacancies created yet.
        </p>
        <Link
          href="/admin/careers/new"
          className="inline-block rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover transition"
        >
          Create First Internal Vacancy
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition ${
                statusFilter === tab
                  ? "bg-brand text-white"
                  : "border border-hairline bg-surface text-ink-secondary hover:text-ink"
              }`}
            >
              {tab} ({counts[tab] ?? 0})
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-ink-muted" />
          <input
            type="search"
            aria-label="Search internal vacancies"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role, team, city..."
            className="w-full rounded-lg border border-hairline-strong bg-surface py-2 pl-9 pr-3 text-xs text-ink outline-none focus:border-brand"
          />
        </div>
      </div>

      {errorMsg ? (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-800"
        >
          {errorMsg}
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-hairline bg-surface p-8 text-center text-sm text-ink-secondary">
          No vacancies match your active filter.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-hairline bg-surface">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-hairline bg-canvas text-xs uppercase tracking-wider text-ink-secondary">
                <th className="px-4 py-3">Role Title</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Applications</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline/70">
              {filtered.map((job) => (
                <tr key={job.id} className="hover:bg-canvas/50">
                  <td className="px-4 py-3.5">
                    <div className="font-semibold text-ink">{job.title}</div>
                    <div className="flex items-center gap-2 font-mono text-xs text-ink-muted mt-0.5">
                      <span>/careers/{job.slug}</span>
                      {job.status === "PUBLISHED" ? (
                        <Link
                          href={`/careers/${job.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-brand hover:underline"
                        >
                          <span>Live</span>
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      ) : null}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-ink-secondary">{job.department}</td>
                  <td className="px-4 py-3.5 text-ink-secondary">{job.location}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${STATUS_BADGE[job.status]}`}
                    >
                      {job.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <Link
                      href={`/admin/careers/${job.id}/applications`}
                      className="font-semibold text-brand hover:underline"
                    >
                      {job.applicationCount} received
                    </Link>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="flex flex-wrap justify-end gap-2">
                      <Link
                        href={`/admin/careers/${job.id}/edit`}
                        className="rounded-md border border-hairline-strong px-2.5 py-1 text-xs font-semibold text-ink hover:border-brand"
                      >
                        Edit
                      </Link>
                      {job.status !== "PUBLISHED" ? (
                        <button
                          type="button"
                          disabled={busyId === job.id}
                          onClick={() => void updateStatus(job.id, "PUBLISHED")}
                          className="cursor-pointer rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-50"
                        >
                          Publish
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={busyId === job.id}
                          onClick={() => void updateStatus(job.id, "UNPUBLISHED")}
                          className="cursor-pointer rounded-md border border-hairline-strong px-2.5 py-1 text-xs font-semibold text-ink-secondary hover:bg-canvas disabled:opacity-50"
                        >
                          Unpublish
                        </button>
                      )}
                      {job.status !== "ARCHIVED" ? (
                        <button
                          type="button"
                          disabled={busyId === job.id}
                          onClick={() => void updateStatus(job.id, "ARCHIVED")}
                          className="cursor-pointer rounded-md border border-hairline px-2.5 py-1 text-xs font-medium text-ink-muted hover:text-red-700 disabled:opacity-50"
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
      )}
    </div>
  );
}
