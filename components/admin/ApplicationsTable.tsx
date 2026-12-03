"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export interface AdminApplicationRow {
  id: string;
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

export function ApplicationsTable({
  applications,
}: {
  applications: AdminApplicationRow[];
}) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});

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
      await fetch(`/api/admin/applications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  if (applications.length === 0) {
    return (
      <div className="rounded-xl border border-[#E7E2F0] bg-white p-10 text-center text-sm text-[#5A516D]">
        No applications have been submitted for this vacancy yet.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {applications.map((app) => {
        const isAnon = Boolean(app.anonymizedAt);
        const currentNotes =
          notesDraft[app.id] !== undefined
            ? notesDraft[app.id]
            : app.internalNotes ?? "";

        return (
          <div
            key={app.id}
            className="rounded-xl border border-[#E7E2F0] bg-white p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-lg font-semibold text-[#160A2E]">
                    {app.fullName}
                  </h3>
                  {isAnon ? (
                    <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-600">
                      Anonymized (DPDP)
                    </span>
                  ) : null}
                  {app.consentTalentPool && !isAnon ? (
                    <span className="rounded-full bg-[#F4F1F8] px-2.5 py-0.5 text-xs text-[#4A0FA6]">
                      365d Talent Pool Consent
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-sm text-[#5A516D]">
                  {app.email} · {app.phone} · {app.city}
                </p>
                {app.linkedinUrl && !isAnon ? (
                  <a
                    href={app.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-xs font-medium text-[#4A0FA6] hover:underline"
                  >
                    LinkedIn Profile &rarr;
                  </a>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {!isAnon ? (
                  <a
                    href={`/api/admin/applications/${app.id}/download`}
                    className="rounded-lg border border-[#D8D0E5] bg-white px-3 py-1.5 text-xs font-medium text-[#160A2E] hover:border-[#4A0FA6]"
                  >
                    Download CV ({app.resumeFilename})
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
                  className="rounded-lg border border-[#D8D0E5] bg-white px-3 py-1.5 text-xs font-medium text-[#160A2E]"
                >
                  <option value="NEW">NEW</option>
                  <option value="REVIEWING">REVIEWING</option>
                  <option value="SHORTLISTED">SHORTLISTED</option>
                  <option value="REJECTED">REJECTED</option>
                  <option value="HIRED">HIRED</option>
                </select>

                {!isAnon ? (
                  <button
                    type="button"
                    disabled={busyId === app.id}
                    onClick={() =>
                      void updateApplication(app.id, { action: "anonymize" })
                    }
                    className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100 disabled:opacity-50"
                  >
                    Anonymize (DPDP)
                  </button>
                ) : null}
              </div>
            </div>

            {app.coverNote && !isAnon ? (
              <p className="mt-3 rounded-lg bg-[#FAF9FC] p-3 text-sm text-[#140B24]">
                {app.coverNote}
              </p>
            ) : null}

            <div className="mt-4 flex flex-wrap items-end gap-3 border-t border-[#F4F1F8] pt-3">
              <div className="min-w-[240px] flex-1">
                <label className="block text-xs font-medium text-[#5A516D]">
                  Internal Reviewer Notes
                </label>
                <input
                  type="text"
                  value={currentNotes}
                  onChange={(e) =>
                    setNotesDraft((prev) => ({ ...prev, [app.id]: e.target.value }))
                  }
                  placeholder="Add interview or screening notes..."
                  className="mt-1 w-full rounded-lg border border-[#D8D0E5] px-3 py-1.5 text-sm outline-none focus:border-[#4A0FA6]"
                />
              </div>
              <button
                type="button"
                disabled={busyId === app.id}
                onClick={() =>
                  void updateApplication(app.id, { internalNotes: currentNotes })
                }
                className="rounded-lg border border-[#D8D0E5] bg-white px-3.5 py-1.5 text-xs font-medium text-[#160A2E] hover:border-[#4A0FA6]"
              >
                Save Notes
              </button>
              <span className="text-xs text-[#736A86]">
                Retention until {app.retentionExpiresAt.slice(0, 10)}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
