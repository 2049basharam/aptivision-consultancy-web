"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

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
  status: "NEW" | "QUALIFIED" | "CONTACTED" | "ARCHIVED";
  createdAt: string;
}

export function EnquiriesTable({ enquiries }: { enquiries: AdminEnquiryRow[] }) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);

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

  if (enquiries.length === 0) {
    return (
      <div className="rounded-xl border border-[#E7E2F0] bg-white p-10 text-center text-sm text-[#5A516D]">
        No client enquiries submitted yet.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {enquiries.map((item) => (
        <div
          key={item.id}
          className="rounded-xl border border-[#E7E2F0] bg-white p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-serif text-lg font-semibold text-[#160A2E]">
                  {item.companyName}
                </h3>
                <span className="rounded-full bg-[#F4F1F8] px-2.5 py-0.5 font-mono text-xs text-[#4A0FA6]">
                  {item.serviceIntent}
                </span>
                <span className="rounded-full border border-[#E7E2F0] px-2.5 py-0.5 text-xs text-[#5A516D]">
                  {item.geography}
                </span>
                {!item.isCorporateEmail ? (
                  <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs text-amber-800">
                    Freemail domain
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-sm text-[#5A516D]">
                {item.fullName}
                {item.jobTitle ? ` · ${item.jobTitle}` : ""} ·{" "}
                <a
                  href={`mailto:${item.workEmail}`}
                  className="text-[#4A0FA6] hover:underline"
                >
                  {item.workEmail}
                </a>
                {item.phone ? ` · ${item.phone}` : ""}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-[#736A86]">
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
                className="rounded-lg border border-[#D8D0E5] bg-white px-3 py-1.5 text-xs font-medium text-[#160A2E]"
              >
                <option value="NEW">NEW</option>
                <option value="QUALIFIED">QUALIFIED</option>
                <option value="CONTACTED">CONTACTED</option>
                <option value="ARCHIVED">ARCHIVED</option>
              </select>
            </div>
          </div>

          <p className="mt-3 whitespace-pre-wrap rounded-lg bg-[#FAF9FC] p-3.5 text-sm text-[#140B24]">
            {item.projectScope}
          </p>
        </div>
      ))}
    </div>
  );
}
