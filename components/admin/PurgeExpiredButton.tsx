"use client";

import { CheckCircle2, ShieldAlert, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function PurgeExpiredButton({ expiredCount }: { expiredCount: number }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function runPurge() {
    setBusy(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/applications/purge-expired", {
        method: "POST",
      });
      const data = (await res.json().catch(() => ({}))) as {
        purgedCount?: number;
        error?: string;
      };

      if (!res.ok) {
        setErrorMessage(data.error || "Unable to purge expired applications.");
        return;
      }

      const count = data.purgedCount ?? 0;
      setConfirming(false);
      setStatusMessage(
        count === 0
          ? "No unredacted records had passed their retention expiry."
          : `Anonymized ${count} expired candidate record${count === 1 ? "" : "s"} and removed private resumes.`
      );
      router.refresh();
    } catch {
      setErrorMessage("Network error while running retention purge.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-4 ${
        expiredCount > 0
          ? "border-amber-200 bg-amber-50/70"
          : "border-hairline bg-surface"
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
            expiredCount > 0
              ? "bg-amber-100 text-amber-800"
              : "bg-emerald-50 text-emerald-700"
          }`}
        >
          {expiredCount > 0 ? (
            <ShieldAlert className="h-5 w-5" />
          ) : (
            <ShieldCheck className="h-5 w-5" />
          )}
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">
            Retention Compliance (DPDP Act 2023)
          </p>
          <p className="mt-0.5 text-xs text-ink-secondary">
            {expiredCount > 0
              ? `${expiredCount} candidate record${
                  expiredCount === 1 ? "" : "s"
                } have passed their retention window and contain unredacted PII.`
              : "All active candidate records are within their DPDP retention window (0 expired unredacted)."}
          </p>
          {statusMessage ? (
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>{statusMessage}</span>
            </p>
          ) : null}
          {errorMessage ? (
            <p className="mt-1.5 text-xs font-medium text-red-700">
              {errorMessage}
            </p>
          ) : null}
        </div>
      </div>

      {expiredCount > 0 ? (
        confirming ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={() => void runPurge()}
              className="cursor-pointer rounded-lg bg-red-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50"
            >
              {busy
                ? "Anonymizing..."
                : `Confirm Purge (${expiredCount})`}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => setConfirming(false)}
              className="cursor-pointer rounded-lg border border-hairline-strong bg-white px-3 py-2 text-xs font-medium text-ink-secondary hover:bg-canvas"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100/70 transition-colors"
          >
            <ShieldAlert className="h-3.5 w-3.5 text-amber-700" />
            <span>Purge {expiredCount} Expired Record{expiredCount === 1 ? "" : "s"}</span>
          </button>
        )
      ) : null}
    </div>
  );
}
