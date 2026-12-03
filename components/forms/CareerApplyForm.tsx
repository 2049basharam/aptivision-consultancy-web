"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { TurnstileField } from "@/components/forms/TurnstileField";

interface CareerApplyFormProps {
  jobId?: string | null;
  jobTitle?: string;
}

export function CareerApplyForm({ jobId, jobTitle }: CareerApplyFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [consentRoleEval, setConsentRoleEval] = useState(false);
  const [consentTalentPool, setConsentTalentPool] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (!resume) {
      setErrorMsg("Please attach your resume (PDF or DOCX, max 5 MB).");
      return;
    }
    if (!consentRoleEval) {
      setErrorMsg("Please confirm consent to process your application data.");
      return;
    }
    if (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && !turnstileToken) {
      setErrorMsg("Please complete the security check before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      if (jobId) fd.set("jobId", jobId);
      fd.set("fullName", fullName.trim());
      fd.set("email", email.trim());
      fd.set("phone", phone.trim());
      fd.set("city", city.trim());
      fd.set("linkedinUrl", linkedinUrl.trim());
      fd.set("coverNote", coverNote.trim());
      fd.set("consentRoleEval", "true");
      fd.set("consentTalentPool", consentTalentPool ? "true" : "false");
      fd.set("website", honeypot);
      if (turnstileToken) fd.set("turnstileToken", turnstileToken);
      fd.set("resume", resume);

      const res = await fetch("/api/careers/apply", {
        method: "POST",
        body: fd,
      });
      const json = (await res.json()) as { id?: string; error?: string };
      if (!res.ok) {
        setErrorMsg(json.error || "Unable to submit application.");
        return;
      }
      setSubmittedId(json.id || "received");
    } catch {
      setErrorMsg("Network error submitting your application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedId) {
    return (
      <div className="bg-surface border border-hairline rounded-xl p-7 space-y-4">
        <div className="inline-flex items-center gap-2 text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-md font-mono text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4" />
          <span>Application Received</span>
        </div>
        <h3 className="font-editorial text-2xl font-semibold text-ink">
          Thank you, {fullName}.
        </h3>
        <p className="text-sm text-ink-secondary leading-relaxed">
          Your internal application{jobTitle ? ` for ${jobTitle}` : ""} has been recorded
          (Reference: <code className="font-mono text-xs">{submittedId}</code>). Our internal
          hiring team reviews every submission directly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface border border-hairline rounded-xl p-6 sm:p-8 space-y-5"
    >
      <div className="space-y-1">
        <h3 className="font-editorial text-2xl font-semibold text-ink">
          {jobTitle ? `Apply for ${jobTitle}` : "Submit General Talent Expression"}
        </h3>
        <p className="text-xs text-ink-secondary">
          Direct internal application &mdash; no account login required.
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm"
        >
          {errorMsg}
        </div>
      )}

      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="apply-name" className="block text-xs font-semibold text-ink">
            Full Name *
          </label>
          <input
            id="apply-name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm text-ink"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="apply-email" className="block text-xs font-semibold text-ink">
            Email Address *
          </label>
          <input
            id="apply-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm text-ink"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="apply-phone" className="block text-xs font-semibold text-ink">
            Phone Number *
          </label>
          <input
            id="apply-phone"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91-..."
            className="w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm text-ink"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="apply-city" className="block text-xs font-semibold text-ink">
            Current City / Location *
          </label>
          <input
            id="apply-city"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g., Hyderabad"
            className="w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm text-ink"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="apply-linkedin" className="block text-xs font-semibold text-ink">
            LinkedIn or Portfolio URL (Optional)
          </label>
          <input
            id="apply-linkedin"
            type="url"
            value={linkedinUrl}
            onChange={(e) => setLinkedinUrl(e.target.value)}
            placeholder="https://www.linkedin.com/in/..."
            className="w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm text-ink"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="apply-resume" className="block text-xs font-semibold text-ink">
            Resume / CV Upload * (PDF or DOCX, max 5 MB)
          </label>
          <input
            id="apply-resume"
            type="file"
            required
            accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={(e) => setResume(e.target.files?.[0] ?? null)}
            className="w-full text-xs text-ink-secondary file:mr-3 file:py-2 file:px-3 file:rounded-md file:border file:border-hairline-strong file:bg-surface file:text-xs file:font-semibold file:text-ink"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="apply-note" className="block text-xs font-semibold text-ink">
          Brief Cover Note / Notice Period (Optional)
        </label>
        <textarea
          id="apply-note"
          rows={3}
          value={coverNote}
          onChange={(e) => setCoverNote(e.target.value)}
          placeholder="Share relevant domain experience, notice period, or preferred role focus."
          className="w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm text-ink"
        />
      </div>

      {/* DPDP Section 5 & 6 Itemized Unbundled Consents */}
      <div className="p-4 rounded-lg bg-canvas border border-hairline space-y-3 text-xs text-ink-secondary">
        <div className="font-mono font-semibold text-ink uppercase">
          DPDP Act Candidate Data Notice
        </div>
        <p>
          Data is collected solely to evaluate your suitability for internal employment at
          Aptivision Consultancy. Unselected applications are retained for up to 180 days unless
          you opt in to our 12-month talent pool below. View full rights at{" "}
          <Link href="/legal/data-protection-dpdp" className="text-brand underline">
            Data Protection &amp; Rights
          </Link>
          .
        </p>

        <label className="flex items-start gap-2.5 cursor-pointer text-ink">
          <input
            type="checkbox"
            checked={consentRoleEval}
            onChange={(e) => setConsentRoleEval(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-hairline-strong text-brand"
          />
          <span>
            I consent to Aptivision Consultancy processing my application data for evaluating this
            internal role. *
          </span>
        </label>

        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={consentTalentPool}
            onChange={(e) => setConsentTalentPool(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-hairline-strong text-brand"
          />
          <span>
            Keep my profile in Aptivision&rsquo;s internal talent pool for 12 months for similar
            internal roles (Optional).
          </span>
        </label>
      </div>

      <TurnstileField onToken={setTurnstileToken} />

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand hover:bg-brand-hover disabled:opacity-60 text-white text-sm font-semibold px-6 py-3 transition-colors"
      >
        <span>{submitting ? "Submitting Application..." : "Submit Application"}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
