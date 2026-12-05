import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for Aptivision Consultancy covering B2B corporate enquiries, internal job applications, retention limits, and DPDP compliance.",
  path: "/legal/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-surface border-b border-hairline">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-14 lg:py-20 space-y-6 text-sm text-ink-secondary leading-relaxed">
        <p className="font-mono text-xs uppercase tracking-[0.1em] text-brand font-semibold">
          Legal &amp; Privacy
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-ink">
          Privacy Policy
        </h1>
        <p className="font-mono text-xs text-ink-muted">
          Effective Date: December 2, 2026 &bull; Entity: {siteConfig.legalEntityName}
        </p>

        <section className="space-y-2 pt-2">
          <h2 className="text-lg font-semibold text-ink">1. Scope &amp; Purpose</h2>
          <p>
            This Privacy Policy explains how <strong>{siteConfig.name}</strong> ({siteConfig.legalEntityName})
            collects, processes, stores, and protects personal data submitted through{" "}
            <code>{siteConfig.domain}</code>, including B2B consultation enquiries and internal
            career applications.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-ink">2. Data Collected</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>B2B Consultation Enquiries:</strong> Name, work email, company name, role,
              phone number, hiring scope, and optional job brief attachments.
            </li>
            <li>
              <strong>Internal Career Applications:</strong> Name, email, phone, city, LinkedIn URL,
              cover note, resume document (PDF/DOCX), and explicit DPDP consent timestamps.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-ink">3. Infrastructure &amp; Processors</h2>
          <p>
            Website traffic, relational database records, private resume storage, transactional
            notifications, and bot protection operate on Cloudflare Workers, Cloudflare D1,
            Cloudflare R2 (private non-public buckets), Cloudflare Email Service, and Cloudflare
            Turnstile.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-ink">4. Retention &amp; Grievance Contact</h2>
          <p>
            Internal career applications for unselected roles are automatically scheduled for purge
            or anonymization after 180 days unless you separately opt in to our 12-month internal
            talent pool. To request access, correction, or erasure, review our{" "}
            <Link href="/legal/data-protection-dpdp" className="text-brand font-semibold underline">
              DPDP Data Protection &amp; Rights Notice
            </Link>{" "}
            or email{" "}
            <a href={`mailto:${siteConfig.contact.grievanceEmail}`} className="text-brand underline">
              {siteConfig.contact.grievanceEmail}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
