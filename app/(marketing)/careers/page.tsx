import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { ShieldAlert, Info } from "lucide-react";
import { getDb } from "@/db";
import { internalJobs } from "@/db/schema";
import { CareersListClient } from "@/components/careers/CareersListClient";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Internal Careers",
  description:
    "Explore internal career opportunities at Aptivision Consultancy in executive search, niche IT sourcing, Project RPO delivery, and client partnerships.",
  path: "/careers",
});

export default async function CareersPage() {
  const db = await getDb();
  const jobs = await db
    .select({
      id: internalJobs.id,
      slug: internalJobs.slug,
      title: internalJobs.title,
      department: internalJobs.department,
      location: internalJobs.location,
      workMode: internalJobs.workMode,
      employmentType: internalJobs.employmentType,
      summary: internalJobs.summary,
    })
    .from(internalJobs)
    .where(eq(internalJobs.status, "PUBLISHED"))
    .orderBy(desc(internalJobs.publishedAt), desc(internalJobs.createdAt));

  return (
    <>
      <section className="border-b border-hairline bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand font-semibold">
              Internal Careers
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-ink leading-[1.14]">
              Careers at Aptivision Consultancy
            </h1>
            <p className="text-lg text-ink-secondary leading-relaxed">
              Join our consulting, delivery, and operations team in Hyderabad and across India. Below
              are current internal openings with Aptivision Consultancy.
            </p>

            {/* Explicit Scope Boundary Notice */}
            <div className="flex items-start gap-3 p-4 rounded-lg bg-surface-tint border border-hairline text-sm text-ink-secondary">
              <Info className="w-5 h-5 text-brand shrink-0 mt-0.5" />
              <div>
                <strong className="text-ink">Looking to hire talent for your organization?</strong>{" "}
                Visit{" "}
                <Link href="/services" className="text-brand font-semibold underline">
                  Our Services
                </Link>{" "}
                or{" "}
                <Link href="/contact" className="text-brand font-semibold underline">
                  Request a Consultation
                </Link>
                . The vacancies listed here are strictly internal roles to join Aptivision&rsquo;s own
                team. We do not operate a public client job board.
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-hairline bg-surface-tint">
              <img
                src="/images/consulting-library.webp"
                alt="Calm modern consulting workspace interior at Aptivision Consultancy"
                className="w-full h-full object-cover"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-surface">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-14 space-y-10">
          <div className="space-y-4">
            {jobs.length > 0 ? (
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-ink">
                Open Internal Vacancies
              </h2>
            ) : null}
            <CareersListClient jobs={jobs} />
          </div>

          {/* Anti-Recruitment-Scam Notice */}
          <div className="flex items-start gap-3 p-5 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-950">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <strong>Anti-Recruitment-Scam Warning:</strong> Aptivision Consultancy never charges
              candidates any placement, registration, interview, or onboarding fee.{" "}
              <Link href="/legal/recruitment-fraud-alert" className="underline font-semibold">
                Read our Fraud Advisory
              </Link>
              .
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
