import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { ArrowLeft, MapPin, Briefcase } from "lucide-react";
import { getDb } from "@/db";
import { internalJobs } from "@/db/schema";
import { siteConfig } from "@/config/site";
import { CareerApplyForm } from "@/components/forms/CareerApplyForm";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const db = await getDb();
  const rows = await db
    .select()
    .from(internalJobs)
    .where(and(eq(internalJobs.slug, slug), eq(internalJobs.status, "PUBLISHED")))
    .limit(1);

  const job = rows[0];
  if (!job) return {};
  return buildPageMetadata({
    title: `${job.title} — Internal Careers`,
    description: job.summary,
    path: `/careers/${job.slug}`,
  });
}

export default async function CareerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await getDb();
  const rows = await db
    .select()
    .from(internalJobs)
    .where(and(eq(internalJobs.slug, slug), eq(internalJobs.status, "PUBLISHED")))
    .limit(1);

  const job = rows[0];
  if (!job) notFound();

  const jobPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: `${job.summary}\n\n${job.descriptionMd}\n\n${job.requirementsMd}`,
    datePosted: (job.publishedAt ?? job.createdAt).toISOString().split("T")[0],
    ...(job.closesAt
      ? { validThrough: job.closesAt.toISOString().split("T")[0] }
      : {}),
    employmentType:
      job.employmentType === "FULL_TIME"
        ? "FULL_TIME"
        : job.employmentType === "CONTRACT"
          ? "CONTRACTOR"
          : "INTERN",
    hiringOrganization: {
      "@type": "Organization",
      name: siteConfig.name,
      sameAs: siteConfig.siteUrl,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location,
        addressCountry: "IN",
      },
    },
    ...(job.workMode === "REMOTE" ? { jobLocationType: "TELECOMMUTE" } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingJsonLd) }}
      />

      <section className="bg-canvas border-b border-hairline">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-5">
          <Link
            href="/careers"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-brand hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Internal Openings</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <span className="bg-surface-tint text-brand font-semibold px-2.5 py-1 rounded">
              {job.department}
            </span>
            <span className="inline-flex items-center gap-1 text-ink-muted">
              <MapPin className="w-3.5 h-3.5" />
              {job.location} ({job.workMode})
            </span>
            <span className="inline-flex items-center gap-1 text-ink-muted">
              <Briefcase className="w-3.5 h-3.5" />
              {job.employmentType.replace("_", " ")}
            </span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-ink leading-[1.16]">
            {job.title}
          </h1>
          <p className="text-base text-ink-secondary leading-relaxed">{job.summary}</p>
          {job.compensationBand ? (
            <p className="text-xs font-mono text-ink-muted">
              Compensation Band: <strong className="text-ink">{job.compensationBand}</strong>
            </p>
          ) : null}
        </div>
      </section>

      <section className="bg-surface border-b border-hairline">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-12 space-y-10">
          <div className="space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-ink">
              About the Role &amp; Responsibilities
            </h2>
            <div className="whitespace-pre-line text-sm text-ink-secondary leading-relaxed">
              {job.descriptionMd}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-ink">
              Qualifications &amp; Experience
            </h2>
            <div className="whitespace-pre-line text-sm text-ink-secondary leading-relaxed">
              {job.requirementsMd}
            </div>
          </div>

          <div className="pt-4 border-t border-hairline">
            <CareerApplyForm jobId={job.id} jobTitle={job.title} />
          </div>
        </div>
      </section>
    </>
  );
}
