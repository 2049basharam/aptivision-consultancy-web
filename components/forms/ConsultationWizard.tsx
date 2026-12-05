"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft, CheckCircle2, Calendar } from "lucide-react";
import { isCorporateEmail } from "@/lib/validators";
import { siteConfig } from "@/config/site";
import { TurnstileField } from "@/components/forms/TurnstileField";

type ServiceIntent =
  | "TALENT_ACQUISITION"
  | "RPO_GCC"
  | "CONTRACT_STAFFING"
  | "HR_ADVISORY"
  | "GENERAL";

type Geography = "INDIA" | "INTERNATIONAL" | "BOTH";

const INTENT_OPTIONS: { value: ServiceIntent; label: string; desc: string }[] = [
  {
    value: "TALENT_ACQUISITION",
    label: "Talent Acquisition & Executive Search",
    desc: "Permanent specialist, leadership, or CXO mandates.",
  },
  {
    value: "RPO_GCC",
    label: "RPO & GCC Hiring Solutions",
    desc: "Project RPO sprints, embedded pods, or GCC build-out.",
  },
  {
    value: "CONTRACT_STAFFING",
    label: "Specialized Contract Staffing",
    desc: "Vetted IT, cloud, data, or functional contractors.",
  },
  {
    value: "HR_ADVISORY",
    label: "Workforce & HR Operations Advisory",
    desc: "Org design, pay mapping, and Labour Code readiness.",
  },
  {
    value: "GENERAL",
    label: "General Business Partnership",
    desc: "Multi-practice or exploratory enterprise inquiry.",
  },
];

function mapInitialIntent(raw?: string): ServiceIntent {
  const norm = (raw || "").toUpperCase().replaceAll("-", "_");
  if (norm === "TALENT_ACQUISITION") return "TALENT_ACQUISITION";
  if (norm === "RPO_GCC" || norm === "RPO_GCC_HIRING") return "RPO_GCC";
  if (norm === "CONTRACT_STAFFING" || norm === "SPECIALIZED_STAFFING")
    return "CONTRACT_STAFFING";
  if (norm === "HR_ADVISORY") return "HR_ADVISORY";
  return "TALENT_ACQUISITION";
}

export function ConsultationWizard({
  initialIntent,
  initialIndustry,
  initialTech,
}: {
  initialIntent?: string;
  initialIndustry?: string;
  initialTech?: string;
}) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [serviceIntent, setServiceIntent] = useState<ServiceIntent>(() =>
    mapInitialIntent(initialIntent)
  );
  const [geography, setGeography] = useState<Geography>("INDIA");
  const [projectScope, setProjectScope] = useState(() => {
    const parts: string[] = [];
    if (initialTech) parts.push(`Target technology stack: ${initialTech}.`);
    if (initialIndustry) {
      parts.push(`Sector context: ${initialIndustry.replaceAll("-", " ")}.`);
    }
    return parts.length > 0 ? `${parts.join(" ")} ` : "";
  });

  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [phone, setPhone] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const showFreeEmailHint = useMemo(() => {
    if (!workEmail.includes("@")) return false;
    return !isCorporateEmail(workEmail);
  }, [workEmail]);

  function goStep2() {
    setErrorMsg(null);
    if (projectScope.trim().length < 15) {
      setErrorMsg("Please share at least a brief 15-character summary of your hiring or HR scope.");
      return;
    }
    setStep(2);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!privacyConsent) {
      setErrorMsg("Please confirm consent so our advisory team can respond to your brief.");
      return;
    }
    if (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && !turnstileToken) {
      setErrorMsg("Please complete the security check before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.set("serviceIntent", serviceIntent);
      fd.set("geography", geography);
      fd.set("projectScope", projectScope.trim());
      fd.set("fullName", fullName.trim());
      fd.set("workEmail", workEmail.trim());
      fd.set("companyName", companyName.trim());
      fd.set("jobTitle", jobTitle.trim());
      fd.set("phone", phone.trim());
      fd.set("privacyConsent", "true");
      fd.set("website", honeypot);
      if (turnstileToken) fd.set("turnstileToken", turnstileToken);
      fd.set(
        "sourcePage",
        typeof window !== "undefined" ? window.location.pathname + window.location.search : "/contact"
      );
      if (attachment) {
        fd.set("attachment", attachment);
      }

      const res = await fetch("/api/enquiries", {
        method: "POST",
        body: fd,
      });
      const json = (await res.json()) as { id?: string; error?: string };
      if (!res.ok) {
        setErrorMsg(json.error || "Unable to submit consultation request.");
        return;
      }
      setSubmittedId(json.id || "confirmed");
      setStep(3);
    } catch {
      setErrorMsg("Network error submitting your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (step === 3) {
    return (
      <div className="bg-surface border border-hairline rounded-xl p-8 space-y-6">
        <div className="inline-flex items-center gap-2 text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-md font-mono text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4" />
          <span>Consultation Request Logged</span>
        </div>
        <h2 className="font-editorial text-2xl font-semibold text-ink">
          Thank you, {fullName}. Your brief is with our advisory team.
        </h2>
        <p className="text-sm text-ink-secondary leading-relaxed">
          Reference ID: <code className="font-mono text-xs">{submittedId}</code>. A practice lead
          will review your requirements and respond within{" "}
          <strong>one business day</strong> ({siteConfig.responseSla}).
        </p>

        {siteConfig.contact.bookingUrl ? (
          <div className="p-5 rounded-lg border border-brand/25 bg-surface-tint space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Calendar className="w-4 h-4 text-brand" />
              <span>Want to pick a 25-minute discovery slot right now?</span>
            </div>
            <a
              href={siteConfig.contact.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-brand hover:bg-brand-hover text-white text-sm font-semibold px-5 py-2.5 transition-colors"
            >
              <span>Schedule Discovery Call</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => {
            setStep(1);
            setProjectScope("");
            setPrivacyConsent(false);
            setAttachment(null);
          }}
          className="text-sm font-semibold text-brand hover:underline"
        >
          Submit another business enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-surface border border-hairline rounded-xl p-6 sm:p-8 space-y-6">
      {/* Stepper Header */}
      <div className="space-y-3 border-b border-hairline pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className={`font-mono text-xs font-semibold px-2.5 py-1 rounded ${
                step === 1 ? "bg-brand text-white" : "bg-surface-tint text-brand"
              }`}
            >
              Step 1 of 2 &bull; Scope
            </span>
            <span
              className={`font-mono text-xs font-semibold px-2.5 py-1 rounded ${
                step === 2 ? "bg-brand text-white" : "bg-canvas text-ink-muted"
              }`}
            >
              Step 2 of 2 &bull; Contact
            </span>
          </div>
          <span className="font-mono text-[11px] text-ink-muted">
            {step === 1 ? "50% complete" : "Final step"}
          </span>
        </div>
        <div className="h-1 w-full rounded-full bg-surface-tint overflow-hidden">
          <div
            className="h-full bg-brand transition-all duration-300"
            style={{ width: step === 1 ? "50%" : "100%" }}
          />
        </div>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm"
        >
          {errorMsg}
        </div>
      )}

      {step === 1 ? (
        <div className="space-y-6">
          <div className="space-y-2.5">
            <label className="block text-sm font-semibold text-ink">
              1. Which practice area fits your requirement?
            </label>
            <div className="grid grid-cols-1 gap-2.5">
              {INTENT_OPTIONS.map((opt) => {
                const selected = serviceIntent === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setServiceIntent(opt.value)}
                    className={`cursor-pointer text-left p-3.5 rounded-lg border transition-colors flex items-start gap-3 ${
                      selected
                        ? "border-brand bg-surface-tint"
                        : "border-hairline bg-canvas hover:border-hairline-strong"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-1 h-4 w-4 rounded-full border shrink-0 flex items-center justify-center ${
                        selected ? "border-brand bg-brand" : "border-hairline-strong bg-white"
                      }`}
                    >
                      {selected ? <span className="h-1.5 w-1.5 rounded-full bg-white" /> : null}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-ink">{opt.label}</div>
                      <div className="text-xs text-ink-secondary mt-0.5">{opt.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-ink">
              2. Target Hiring / Operations Geography
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {(
                [
                  { v: "INDIA", l: "India" },
                  { v: "INTERNATIONAL", l: "International" },
                  { v: "BOTH", l: "Both / GCC" },
                ] as const
              ).map((g) => (
                <button
                  key={g.v}
                  type="button"
                  onClick={() => setGeography(g.v)}
                  className={`py-2.5 px-3 rounded-lg border text-xs sm:text-sm font-semibold transition-colors ${
                    geography === g.v
                      ? "border-brand bg-surface-tint text-brand"
                      : "border-hairline bg-canvas text-ink-secondary hover:text-ink"
                  }`}
                >
                  {g.l}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="projectScope" className="block text-sm font-semibold text-ink">
              3. Brief Project Scope, Role Count &amp; Timeline *
            </label>
            <textarea
              id="projectScope"
              rows={4}
              value={projectScope}
              onChange={(e) => setProjectScope(e.target.value)}
              placeholder="Example: Looking to hire 6 senior backend & cloud engineers in Hyderabad over Q1, or seeking advisory support on GCC compensation bands."
              className="w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm text-ink"
            />
          </div>

          <button
            type="button"
            onClick={goStep2}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-brand hover:bg-brand-hover text-white text-sm font-semibold px-6 py-3 transition-colors"
          >
            <span>Continue to Contact Details</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Honeypot */}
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
              <label htmlFor="fullName" className="block text-xs font-semibold text-ink">
                Full Name *
              </label>
              <input
                id="fullName"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm text-ink"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="workEmail" className="block text-xs font-semibold text-ink">
                Work Email *
              </label>
              <input
                id="workEmail"
                type="email"
                required
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                className="w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm text-ink"
              />
              {showFreeEmailHint && (
                <p className="text-[11px] text-amber-700">
                  Please use your work email if available for faster verification.
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="companyName" className="block text-xs font-semibold text-ink">
                Company Name *
              </label>
              <input
                id="companyName"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm text-ink"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="jobTitle" className="block text-xs font-semibold text-ink">
                Your Role / Title
              </label>
              <input
                id="jobTitle"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g., VP Engineering, CHRO"
                className="w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm text-ink"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="phone" className="block text-xs font-semibold text-ink">
                Phone / WhatsApp Number (Optional)
              </label>
              <input
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91-..."
                className="w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm text-ink"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="attachment" className="block text-xs font-semibold text-ink">
                Optional Job Brief / RFP (PDF or DOCX, max 5 MB)
              </label>
              <input
                id="attachment"
                type="file"
                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={(e) => setAttachment(e.target.files?.[0] ?? null)}
                className="w-full text-xs text-ink-secondary file:mr-3 file:py-2 file:px-3 file:rounded-md file:border file:border-hairline-strong file:bg-surface file:text-xs file:font-semibold file:text-ink"
              />
            </div>
          </div>

          <label className="flex items-start gap-2.5 text-xs text-ink-secondary leading-relaxed cursor-pointer">
            <input
              type="checkbox"
              checked={privacyConsent}
              onChange={(e) => setPrivacyConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-hairline-strong text-brand"
            />
            <span>
              I consent to Aptivision Consultancy processing my enquiry details to respond to this
              business request in accordance with the{" "}
              <Link href="/legal/privacy-policy" className="text-brand underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          <TurnstileField onToken={setTurnstileToken} />

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-hairline-strong bg-canvas px-4 py-3 text-sm font-semibold text-ink"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-lg bg-brand hover:bg-brand-hover disabled:opacity-60 text-white text-sm font-semibold px-6 py-3 transition-colors"
            >
              <span>{submitting ? "Submitting..." : "Request Consultation"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
