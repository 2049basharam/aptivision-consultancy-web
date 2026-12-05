import React from "react";
import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Recruitment Fraud Advisory",
  description:
    "Official anti-recruitment-scam notice: Aptivision Consultancy never charges candidates placement, interview, or onboarding fees.",
  path: "/legal/recruitment-fraud-alert",
});

export default function RecruitmentFraudAlertPage() {
  return (
    <div className="bg-surface border-b border-hairline">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-14 lg:py-20 space-y-6 text-sm text-ink-secondary leading-relaxed">
        <div className="inline-flex items-center gap-2 text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-md font-mono text-xs font-semibold">
          <ShieldAlert className="w-4 h-4" />
          <span>Anti-Scam Advisory</span>
        </div>

        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-ink">
          Recruitment Fraud &amp; Impersonation Alert
        </h1>

        <p className="text-base text-ink font-medium">
          {siteConfig.name} never charges job seekers or candidates any fee, deposit, registration
          charge, or training payment at any stage of interviews, selection, or onboarding.
        </p>

        <ul className="list-disc pl-5 space-y-2">
          <li>
            Official communications originate solely from verified{" "}
            <code>@aptivisionconsultancy.com</code> or{" "}
            <code>@aptivisiontechnologies.com</code> email domains.
          </li>
          <li>
            We never request bank transfers, UPI payments, or security deposits for laptops,
            interviews, or visa/background processing.
          </li>
          <li>
            To report suspicious outreach impersonating {siteConfig.name}, forward screenshots or
            sender details immediately to{" "}
            <a href={`mailto:${siteConfig.contact.grievanceEmail}`} className="text-brand underline">
              {siteConfig.contact.grievanceEmail}
            </a>{" "}
            or call {siteConfig.contact.phoneDisplay}.
          </li>
        </ul>
      </div>
    </div>
  );
}
