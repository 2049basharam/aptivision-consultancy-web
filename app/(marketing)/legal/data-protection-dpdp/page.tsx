import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "DPDP Data Protection & Rights",
  description:
    "Itemized DPDP Act Section 5 notice, unbundled candidate consent standards, retention limits, and Data Principal rights request details.",
  path: "/legal/data-protection-dpdp",
});

export default function DpdpPage() {
  return (
    <div className="bg-surface border-b border-hairline">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-14 lg:py-20 space-y-6 text-sm text-ink-secondary leading-relaxed">
        <p className="font-mono text-xs uppercase tracking-[0.1em] text-brand font-semibold">
          DPDP Act Compliance
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-ink">
          Data Protection, Candidate Consent &amp; Rights Request
        </h1>
        <p className="font-mono text-xs text-ink-muted">
          Notice Version: {siteConfig.dpdpNoticeVersion} &bull; Grievance Officer:{" "}
          {siteConfig.contact.grievanceEmail}
        </p>

        <section className="space-y-2 pt-2">
          <h2 className="text-lg font-semibold text-ink">1. Itemized Notice (DPDP Section 5 &amp; 6)</h2>
          <p>
            Job applicants are not employees. Accordingly, {siteConfig.name} collects internal
            candidate application data solely on the basis of free, specific, informed, and
            unbundled consent:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Primary Purpose:</strong> Evaluating your suitability for the specific
              internal role you applied for at Aptivision Consultancy.
            </li>
            <li>
              <strong>Optional Talent Pool Retention:</strong> Kept for 12 months only if you
              separately opt in via the unchecked-by-default talent-pool checkbox.
            </li>
            <li>
              <strong>Background Verification:</strong> Never bundled into initial website forms;
              separate written consent is requested only at offer stage.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-ink">2. Automated Retention &amp; Security</h2>
          <p>
            Uploaded CVs are stored in private non-public object storage and accessed only by
            authenticated Aptivision reviewers. Unselected applications expire after 180 days (or
            365 days with explicit talent-pool consent).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-ink">3. Exercising Your Rights</h2>
          <p>
            To access, correct, withdraw consent, or request erasure of your personal data, email{" "}
            <a
              href={`mailto:${siteConfig.contact.grievanceEmail}?subject=DPDP%20Data%20Principal%20Request`}
              className="text-brand font-semibold underline"
            >
              {siteConfig.contact.grievanceEmail}
            </a>{" "}
            or{" "}
            <a href={`mailto:${siteConfig.contact.email}`} className="text-brand underline">
              {siteConfig.contact.email}
            </a>{" "}
            from your registered email address.
          </p>
        </section>
      </div>
    </div>
  );
}
