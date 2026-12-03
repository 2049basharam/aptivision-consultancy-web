"use client";

import { ExternalLink, Eye, PenLine } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type JobStatus = "DRAFT" | "PUBLISHED" | "UNPUBLISHED" | "ARCHIVED";

export interface JobFormInitial {
  id?: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  workMode: "ONSITE" | "HYBRID" | "REMOTE";
  employmentType: "FULL_TIME" | "CONTRACT" | "INTERNSHIP";
  compensationBand: string;
  summary: string;
  descriptionMd: string;
  requirementsMd: string;
  status: JobStatus;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

export function JobEditorForm({
  mode,
  initial,
}: {
  mode: "create" | "edit";
  initial?: JobFormInitial;
}) {
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(mode === "edit");
  const [department, setDepartment] = useState(initial?.department ?? "Executive Search");
  const [location, setLocation] = useState(initial?.location ?? "Hyderabad, India");
  const [workMode, setWorkMode] = useState<"ONSITE" | "HYBRID" | "REMOTE">(
    initial?.workMode ?? "HYBRID"
  );
  const [employmentType, setEmploymentType] = useState<
    "FULL_TIME" | "CONTRACT" | "INTERNSHIP"
  >(initial?.employmentType ?? "FULL_TIME");
  const [compensationBand, setCompensationBand] = useState(
    initial?.compensationBand ?? ""
  );
  const [summary, setSummary] = useState(initial?.summary ?? "");
  const [descriptionMd, setDescriptionMd] = useState(initial?.descriptionMd ?? "");
  const [requirementsMd, setRequirementsMd] = useState(initial?.requirementsMd ?? "");
  const [status, setStatus] = useState<JobStatus>(initial?.status ?? "DRAFT");
  const [previewMode, setPreviewMode] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function submitWithStatus(targetStatus: JobStatus) {
    setError(null);
    setSaving(true);

    const payload = {
      title,
      slug,
      department,
      location,
      workMode,
      employmentType,
      compensationBand: compensationBand || undefined,
      summary,
      descriptionMd,
      requirementsMd,
      status: targetStatus,
    };

    try {
      const url =
        mode === "create"
          ? "/api/admin/jobs"
          : `/api/admin/jobs/${initial?.id}`;
      const method = mode === "create" ? "POST" : "PATCH";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        issues?: Record<string, string[]>;
      };

      if (!res.ok) {
        const firstIssue = data.issues
          ? Object.values(data.issues).flat()[0]
          : undefined;
        setError(firstIssue || data.error || "Unable to save vacancy.");
        return;
      }

      router.push("/admin/careers");
      router.refresh();
    } catch {
      setError("Network error while saving vacancy.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-hairline bg-surface p-1">
          <button
            type="button"
            onClick={() => setPreviewMode(false)}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              !previewMode ? "bg-brand text-white" : "text-ink-secondary hover:text-ink"
            }`}
          >
            <PenLine className="h-3.5 w-3.5" />
            <span>Edit Vacancy</span>
          </button>
          <button
            type="button"
            onClick={() => setPreviewMode(true)}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              previewMode ? "bg-brand text-white" : "text-ink-secondary hover:text-ink"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Preview Listing</span>
          </button>
        </div>

        {mode === "edit" && initial?.id ? (
          <div className="flex items-center gap-4 text-xs font-semibold">
            <Link
              href={`/admin/careers/${initial.id}/applications`}
              className="text-brand hover:underline"
            >
              View Applications &rarr;
            </Link>
            {status === "PUBLISHED" ? (
              <Link
                href={`/careers/${slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-secondary hover:text-brand"
              >
                <span>Open Public Page</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>

      {previewMode ? (
        <div className="rounded-xl border border-hairline bg-surface p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="rounded bg-surface-tint px-2.5 py-0.5 font-semibold text-brand">
              {department || "Department"}
            </span>
            <span className="text-ink-muted">
              {location || "Location"} &bull; {workMode} &bull; {employmentType}
            </span>
          </div>
          <h2 className="font-editorial text-3xl font-semibold text-ink">
            {title || "Untitled Internal Vacancy"}
          </h2>
          <p className="text-base text-ink-secondary leading-relaxed">
            {summary || "No summary entered yet."}
          </p>
          {compensationBand ? (
            <div className="text-xs font-mono text-ink-muted">
              Compensation: <strong className="text-ink">{compensationBand}</strong>
            </div>
          ) : null}
          <div className="border-t border-hairline pt-6 space-y-5">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-ink-muted">
                Role Responsibilities &amp; Context
              </h3>
              <p className="mt-2 whitespace-pre-wrap text-sm text-ink leading-relaxed">
                {descriptionMd || "No description entered yet."}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-ink-muted">
                Qualifications &amp; Requirements
              </h3>
              <p className="mt-2 whitespace-pre-wrap text-sm text-ink leading-relaxed">
                {requirementsMd || "No requirements entered yet."}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void submitWithStatus(status);
          }}
          className="space-y-6 rounded-xl border border-hairline bg-surface p-6 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="job-title"
                className="block text-xs font-semibold uppercase tracking-wide text-ink-secondary"
              >
                Role Title *
              </label>
              <input
                id="job-title"
                name="title"
                type="text"
                required
                value={title}
                onChange={(e) => {
                  const nextTitle = e.target.value;
                  setTitle(nextTitle);
                  if (!slugTouched) {
                    setSlug(slugify(nextTitle));
                  }
                }}
                placeholder="Senior Talent Partner — Technology & GCC"
                className="mt-1.5 w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2 text-sm outline-none focus:border-brand focus:bg-surface"
              />
            </div>

            <div>
              <label
                htmlFor="job-slug"
                className="block text-xs font-semibold uppercase tracking-wide text-ink-secondary"
              >
                URL Slug *
              </label>
              <input
                id="job-slug"
                name="slug"
                type="text"
                required
                value={slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(slugify(e.target.value));
                }}
                placeholder="senior-talent-partner-gcc"
                className="mt-1.5 w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2 font-mono text-sm outline-none focus:border-brand focus:bg-surface"
              />
            </div>

            <div>
              <label
                htmlFor="job-department"
                className="block text-xs font-semibold uppercase tracking-wide text-ink-secondary"
              >
                Practice / Department *
              </label>
              <input
                id="job-department"
                name="department"
                type="text"
                required
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2 text-sm outline-none focus:border-brand focus:bg-surface"
              />
            </div>

            <div>
              <label
                htmlFor="job-location"
                className="block text-xs font-semibold uppercase tracking-wide text-ink-secondary"
              >
                Location *
              </label>
              <input
                id="job-location"
                name="location"
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2 text-sm outline-none focus:border-brand focus:bg-surface"
              />
            </div>

            <div>
              <label
                htmlFor="job-work-mode"
                className="block text-xs font-semibold uppercase tracking-wide text-ink-secondary"
              >
                Work Mode
              </label>
              <select
                id="job-work-mode"
                name="workMode"
                value={workMode}
                onChange={(e) =>
                  setWorkMode(e.target.value as "ONSITE" | "HYBRID" | "REMOTE")
                }
                className="mt-1.5 w-full rounded-lg border border-hairline-strong bg-surface px-3.5 py-2 text-sm outline-none focus:border-brand"
              >
                <option value="HYBRID">Hybrid</option>
                <option value="ONSITE">On-site</option>
                <option value="REMOTE">Remote</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="job-employment-type"
                className="block text-xs font-semibold uppercase tracking-wide text-ink-secondary"
              >
                Employment Type
              </label>
              <select
                id="job-employment-type"
                name="employmentType"
                value={employmentType}
                onChange={(e) =>
                  setEmploymentType(
                    e.target.value as "FULL_TIME" | "CONTRACT" | "INTERNSHIP"
                  )
                }
                className="mt-1.5 w-full rounded-lg border border-hairline-strong bg-surface px-3.5 py-2 text-sm outline-none focus:border-brand"
              >
                <option value="FULL_TIME">Full-Time</option>
                <option value="CONTRACT">Contract</option>
                <option value="INTERNSHIP">Internship</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="job-compensation"
                className="block text-xs font-semibold uppercase tracking-wide text-ink-secondary"
              >
                Compensation Band (Optional)
              </label>
              <input
                id="job-compensation"
                name="compensationBand"
                type="text"
                value={compensationBand}
                onChange={(e) => setCompensationBand(e.target.value)}
                placeholder="Commensurate with experience + performance incentives"
                className="mt-1.5 w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2 text-sm outline-none focus:border-brand focus:bg-surface"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="job-summary"
              className="block text-xs font-semibold uppercase tracking-wide text-ink-secondary"
            >
              Short Role Summary *
            </label>
            <textarea
              id="job-summary"
              name="summary"
              required
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Concise 1–2 sentence overview displayed on the public /careers list."
              className="mt-1.5 w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2 text-sm outline-none focus:border-brand focus:bg-surface"
            />
          </div>

          <div>
            <label
              htmlFor="job-description"
              className="block text-xs font-semibold uppercase tracking-wide text-ink-secondary"
            >
              Role Responsibilities &amp; Context *
            </label>
            <textarea
              id="job-description"
              name="descriptionMd"
              required
              rows={6}
              value={descriptionMd}
              onChange={(e) => setDescriptionMd(e.target.value)}
              placeholder="Describe the mandate, key responsibilities, and reporting structure."
              className="mt-1.5 w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2 text-sm outline-none focus:border-brand focus:bg-surface"
            />
          </div>

          <div>
            <label
              htmlFor="job-requirements"
              className="block text-xs font-semibold uppercase tracking-wide text-ink-secondary"
            >
              Candidate Qualifications &amp; Requirements *
            </label>
            <textarea
              id="job-requirements"
              name="requirementsMd"
              required
              rows={5}
              value={requirementsMd}
              onChange={(e) => setRequirementsMd(e.target.value)}
              placeholder="List required experience, domain expertise, and communication standards."
              className="mt-1.5 w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2 text-sm outline-none focus:border-brand focus:bg-surface"
            />
          </div>

          {error ? (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              {error}
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5">
            <div className="flex items-center gap-2 text-xs text-ink-secondary">
              <span>Workflow status:</span>
              <select
                aria-label="Workflow status"
                value={status}
                onChange={(e) => setStatus(e.target.value as JobStatus)}
                className="rounded border border-hairline-strong bg-surface px-2.5 py-1 text-xs font-semibold text-ink"
              >
                <option value="DRAFT">DRAFT</option>
                <option value="PUBLISHED">PUBLISHED</option>
                <option value="UNPUBLISHED">UNPUBLISHED</option>
                <option value="ARCHIVED">ARCHIVED</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-3">
              {mode === "edit" ? (
                <button
                  type="submit"
                  disabled={saving}
                  className="cursor-pointer rounded-lg border border-hairline-strong bg-surface px-4 py-2 text-sm font-semibold text-ink transition hover:border-brand disabled:opacity-60"
                >
                  Save Changes
                </button>
              ) : (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void submitWithStatus("DRAFT")}
                  className="cursor-pointer rounded-lg border border-hairline-strong bg-surface px-4 py-2 text-sm font-semibold text-ink transition hover:border-brand disabled:opacity-60"
                >
                  Save Draft
                </button>
              )}
              <button
                type="button"
                disabled={saving}
                onClick={() => void submitWithStatus("PUBLISHED")}
                className="cursor-pointer rounded-lg bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-hover disabled:opacity-60"
              >
                {saving ? "Saving..." : "Publish Vacancy"}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
