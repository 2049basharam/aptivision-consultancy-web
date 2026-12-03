"use client";

import { Check, Copy, Download, FileSpreadsheet, MailCheck, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

export interface AdminEnquiryRow {
  id: string;
  serviceIntent: string;
  geography: string;
  fullName: string;
  workEmail: string;
  isCorporateEmail: boolean;
  companyName: string;
  jobTitle: string | null;
  phone: string | null;
  projectScope: string;
  hasAttachment: boolean;
  attachmentFilename: string | null;
  emailDispatchedAt: string | null;
  status: "NEW" | "QUALIFIED" | "CONTACTED" | "ARCHIVED";
  createdAt: string;
}

const ENQUIRY_TABS: Array<"ALL" | AdminEnquiryRow["status"]> = [
  "ALL",
  "NEW",
  "QUALIFIED",
  "CONTACTED",
  "ARCHIVED",
];

function escapeCsvCell(value: string | null | undefined): string {
  const raw = String(value ?? "");
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replaceAll('"', '""')}"`;
}

export function EnquiriesTable({ enquiries }: { enquiries: AdminEnquiryRow[] }) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<"ALL" | AdminEnquiryRow["status"]>(
    "ALL"
  );
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map: Record<string, number> = { ALL: enquiries.length };
    for (const e of enquiries) {
      map[e.status] = (map[e.status] || 0) + 1;
    }
    return map;
  }, [enquiries]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (statusFilter !== "ALL" && item.status !== statusFilter) return false;
      if (
        q &&
        !item.companyName.toLowerCase().includes(q) &&
        !item.fullName.toLowerCase().includes(q) &&
        !item.workEmail.toLowerCase().includes(q) &&
        !item.serviceIntent.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [enquiries, statusFilter, query]);

  async function handleStatusChange(
    id: string,
    status: AdminEnquiryRow["status"]
  ) {
    setBusyId(id);
    try {
      await fetch(`/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  async function copyEmail(id: string, email: string) {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // clipboard unavailable
    }
  }

  function exportFilteredCsv() {
    const headers = [
      "Company",
      "Contact",
      "Role",
      "Work Email",
      "Corporate Email",
      "Phone",
      "Service Intent",
      "Geography",
      "Status",
      "Email Dispatched",
      "Submitted Date",
      "Project Scope",
    ];
    const rows = filtered.map((item) =>
      [
        item.companyName,
        item.fullName,
        item.jobTitle || "",
        item.workEmail,
        item.isCorporateEmail ? "Yes" : "No (Freemail)",
        item.phone || "",
        item.serviceIntent,
        item.geography,
        item.status,
        item.emailDispatchedAt ? "Yes" : "Pending",
        item.createdAt,
        item.projectScope,
      ]
        .map(escapeCsvCell)
        .join(",")
    );

    const csvContent = [headers.map(escapeCsvCell).join(","), ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `aptivision-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  if (enquiries.length === 0) {
    return (
      <div className="rounded-xl border border-hairline bg-surface p-10 text-center text-sm text-ink-secondary">
        No client enquiries submitted yet.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {ENQUIRY_TABS.map((tab) => (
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

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-ink-muted" />
            <input
              type="search"
              aria-label="Search client enquiries"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search company, contact, email..."
              className="w-full rounded-lg border border-hairline-strong bg-surface py-2 pl-9 pr-3 text-xs text-ink outline-none focus:border-brand"
            />
          </div>

          <button
            type="button"
            onClick={exportFilteredCsv}
            disabled={filtered.length === 0}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-hairline-strong bg-surface px-3 py-2 text-xs font-semibold text-ink hover:border-brand disabled:opacity-50"
          >
            <FileSpreadsheet className="h-3.5 w-3.5 text-brand" />
            <span>Export CSV ({filtered.length})</span>
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-hairline bg-surface p-8 text-center text-sm text-ink-secondary">
          No enquiries match your active filter.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-hairline bg-surface p-5 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-editorial text-lg font-semibold text-ink">
                      {item.companyName}
                    </h3>
                    <span className="rounded-full bg-surface-tint px-2.5 py-0.5 font-mono text-[11px] font-semibold text-brand">
                      {item.serviceIntent}
                    </span>
                    <span className="rounded-full border border-hairline px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary">
                      {item.geography}
                    </span>
                    {item.emailDispatchedAt ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-800">
                        <MailCheck className="h-3 w-3" />
                        <span>Email Sent</span>
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] text-slate-600">
                        Email Pending
                      </span>
                    )}
                    {!item.isCorporateEmail ? (
                      <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs text-amber-800">
                        Freemail domain
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-ink-secondary">
                    <span>
                      {item.fullName}
                      {item.jobTitle ? ` · ${item.jobTitle}` : ""}
                    </span>
                    <span>&middot;</span>
                    <a
                      href={`mailto:${item.workEmail}`}
                      className="text-brand hover:underline"
                    >
                      {item.workEmail}
                    </a>
                    <button
                      type="button"
                      onClick={() => void copyEmail(item.id, item.workEmail)}
                      aria-label={`Copy email ${item.workEmail}`}
                      className="cursor-pointer inline-flex items-center gap-1 rounded border border-hairline px-1.5 py-0.5 text-[11px] text-ink-muted hover:text-ink"
                    >
                      {copiedId === item.id ? (
                        <Check className="h-3 w-3 text-emerald-700" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      <span>{copiedId === item.id ? "Copied" : "Copy"}</span>
                    </button>
                    {item.phone ? <span>&middot; {item.phone}</span> : null}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {item.hasAttachment ? (
                    <a
                      href={`/api/admin/enquiries/${item.id}/download`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-hairline-strong bg-surface px-3 py-1.5 text-xs font-semibold text-ink hover:border-brand"
                    >
                      <Download className="h-3.5 w-3.5 text-brand" />
                      <span>Brief ({item.attachmentFilename || "attachment"})</span>
                    </a>
                  ) : null}
                  <span className="font-mono text-xs text-ink-muted">
                    {item.createdAt.slice(0, 10)}
                  </span>
                  <select
                    aria-label={`Status for ${item.companyName}`}
                    disabled={busyId === item.id}
                    value={item.status}
                    onChange={(e) =>
                      void handleStatusChange(
                        item.id,
                        e.target.value as AdminEnquiryRow["status"]
                      )
                    }
                    className="rounded-lg border border-hairline-strong bg-surface px-3 py-1.5 text-xs font-semibold text-ink"
                  >
                    <option value="NEW">NEW</option>
                    <option value="QUALIFIED">QUALIFIED</option>
                    <option value="CONTACTED">CONTACTED</option>
                    <option value="ARCHIVED">ARCHIVED</option>
                  </select>
                </div>
              </div>

              <p className="whitespace-pre-wrap rounded-lg bg-canvas p-3.5 text-sm text-ink">
                {item.projectScope}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
