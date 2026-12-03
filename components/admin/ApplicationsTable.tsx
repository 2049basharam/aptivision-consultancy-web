"use client";

import { Check, Download, Search, ShieldAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

export interface AdminApplicationRow {
  id: string;
  jobTitle?: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  linkedinUrl: string | null;
  coverNote: string | null;
  resumeFilename: string;
  status: "NEW" | "REVIEWING" | "SHORTLISTED" | "REJECTED" | "HIRED";
  internalNotes: string | null;
  consentTalentPool: boolean;
  retentionExpiresAt: string;
  anonymizedAt: string | null;
  createdAt: string;
}

const APP_STATUS_TABS: Array<"ALL" | AdminApplicationRow["status"]> = [
  "ALL",
  "NEW",
  "REVIEWING",
  "SHORTLISTED",
  "REJECTED",
  "HIRED",
];

export function ApplicationsTable({
  applications,
  showJobTitle = false,
}: {
  applications: AdminApplicationRow[];
  showJobTitle?: boolean;
}) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});
  const [savedNotesId, setSavedNotesId] = useState<string | null>(null);
  const [confirmAnonId, setConfirmAnonId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<
    "ALL" | AdminApplicationRow["status"]
  >("ALL");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map: Record<string, number> = { ALL: applications.length };
    for (const a of applications) {
      map[a.status] = (map[a.status] || 0) + 1;
    }
    return map;
  }, [applications]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return applications.filter((app) => {
      if (statusFilter !== "ALL" && app.status !== statusFilter) return false;
      if (
        q &&
        !app.fullName.toLowerCase().includes(q) &&
        !app.email.toLowerCase().includes(q) &&
        !app.city.toLowerCase().includes(q) &&
        !(app.jobTitle || "").toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [applications, statusFilter, query]);

  async function updateApplication(
    id: string,
    payload: {
      status?: AdminApplicationRow["status"];
      internalNotes?: string;
      action?: "anonymize";
    }
  ) {
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/applications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok && payload.internalNotes !== undefined) {
        setSavedNotesId(id);
        setTimeout(() => setSavedNotesId((prev) => (prev === id ? null : prev)), 2500);
      }
      if (payload.action === "anonymize") {
        setConfirmAnonId(null);
      }
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  if (applications.length === 0) {
    return (
      <div className="rounded-xl border border-hairline bg-surface p-10 text-center text-sm text-ink-secondary">
        No applications have been submitted yet.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {APP_STATUS_TABS.map((tab) => (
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
            aria-label="Search applications"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search candidate, email, city..."
            className="w-full rounded-lg border border-hairline-strong bg-surface py-2 pl-9 pr-3 text-xs text-ink outline-none focus:border-brand"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-hairline bg-surface p-8 text-center text-sm text-ink-secondary">
          No candidate submissions match your current filter.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((app) => {
            const isAnon = Boolean(app.anonymizedAt);
            const currentNotes =
              notesDraft[app.id] !== undefined
                ? notesDraft[app.id]
                : app.internalNotes ?? "";

            return (
              <div
                key={app.id}
                className="rounded-xl border border-hairline bg-surface p-5 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-editorial text-lg font-semibold text-ink">
                        {app.fullName}
                      </h3>
                      {showJobTitle && app.jobTitle ? (
                        <span className="rounded-full bg-surface-tint px-2.5 py-0.5 font-mono text-[11px] font-semibold text-brand">
                          {app.jobTitle}
                        </span>
                      ) : null}
                      {isAnon ? (
                        <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] text-zinc-600">
                          Anonymized (DPDP)
                        </span>
                      ) : null}
                      {app.consentTalentPool && !isAnon ? (
                        <span className="rounded-full border border-hairline bg-canvas px-2.5 py-0.5 text-xs text-brand">
                          365d Talent Pool Consent
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-sm text-ink-secondary">
                      {app.email} &middot; {app.phone} &middot; {app.city}
                    </p>
                    {app.linkedinUrl && !isAnon ? (
                      <a
                        href={app.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-xs font-semibold text-brand hover:underline"
                      >
                        LinkedIn Profile &rarr;
                      </a>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {!isAnon ? (
                      <a
                        href={`/api/admin/applications/${app.id}/download`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-hairline-strong bg-surface px-3 py-1.5 text-xs font-semibold text-ink hover:border-brand"
                      >
                        <Download className="h-3.5 w-3.5 text-brand" />
                        <span>Download CV ({app.resumeFilename})</span>
                      </a>
                    ) : null}

                    <select
                      aria-label={`Status for ${app.fullName}`}
                      disabled={busyId === app.id}
                      value={app.status}
                      onChange={(e) =>
                        void updateApplication(app.id, {
                          status: e.target.value as AdminApplicationRow["status"],
                        })
                      }
                      className="rounded-lg border border-hairline-strong bg-surface px-3 py-1.5 text-xs font-semibold text-ink"
                    >
                      <option value="NEW">NEW</option>
                      <option value="REVIEWING">REVIEWING</option>
                      <option value="SHORTLISTED">SHORTLISTED</option>
                      <option value="REJECTED">REJECTED</option>
                      <option value="HIRED">HIRED</option>
                    </select>

                    {!isAnon ? (
                      confirmAnonId === app.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={busyId === app.id}
                            onClick={() =>
                              void updateApplication(app.id, { action: "anonymize" })
                            }
                            className="cursor-pointer rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                          >
                            Confirm Erase PII
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmAnonId(null)}
                            className="cursor-pointer rounded-lg border border-hairline-strong px-2.5 py-1.5 text-xs font-medium text-ink-secondary"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={busyId === app.id}
                          onClick={() => setConfirmAnonId(app.id)}
                          className="cursor-pointer inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                        >
                          <ShieldAlert className="h-3.5 w-3.5" />
                          <span>Anonymize (DPDP)</span>
                        </button>
                      )
                    ) : null}
                  </div>
                </div>

                {app.coverNote && !isAnon ? (
                  <p className="rounded-lg bg-canvas p-3.5 text-sm text-ink">
                    {app.coverNote}
                  </p>
                ) : null}

                <div className="flex flex-wrap items-end gap-3 border-t border-hairline pt-3">
                  <div className="min-w-[240px] flex-1">
                    <label className="block text-xs font-semibold text-ink-secondary">
                      Internal Reviewer Notes
                    </label>
                    <input
                      type="text"
                      value={currentNotes}
                      onChange={(e) =>
                        setNotesDraft((prev) => ({
                          ...prev,
                          [app.id]: e.target.value,
                        }))
                      }
                      placeholder="Add interview or screening notes..."
                      className="mt-1 w-full rounded-lg border border-hairline-strong bg-canvas px-3 py-1.5 text-sm outline-none focus:border-brand focus:bg-surface"
                    />
                  </div>
                  <button
                    type="button"
                    disabled={busyId === app.id}
                    onClick={() =>
                      void updateApplication(app.id, { internalNotes: currentNotes })
                    }
                    className="cursor-pointer inline-flex items-center gap-1 rounded-lg border border-hairline-strong bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-brand"
                  >
                    {savedNotesId === app.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                        <span className="text-emerald-700">Saved</span>
                      </>
                    ) : (
                      <span>Save Notes</span>
                    )}
                  </button>
                  <span className="text-xs font-mono text-ink-muted">
                    Retention until {app.retentionExpiresAt.slice(0, 10)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
