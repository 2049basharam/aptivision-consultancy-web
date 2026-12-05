import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { siteConfig } from "@/config/site";
import { SERVICE_PILLARS } from "@/content/services";
import { INDUSTRY_VERTICALS } from "@/content/industries";
import { INSIGHT_ARTICLES } from "@/content/insights";
import { getDb } from "@/db";
import { internalJobs } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET() {
  let openRolesSection: string[] = [];
  try {
    const db = await getDb();
    const jobs = await db
      .select({
        slug: internalJobs.slug,
        title: internalJobs.title,
        department: internalJobs.department,
        location: internalJobs.location,
        workMode: internalJobs.workMode,
        summary: internalJobs.summary,
      })
      .from(internalJobs)
      .where(eq(internalJobs.status, "PUBLISHED"))
      .orderBy(desc(internalJobs.publishedAt));

    if (jobs.length > 0) {
      openRolesSection = [
        "## Open Internal Roles at Aptivision Consultancy",
        ...jobs.map(
          (j) =>
            `- [${j.title}](${siteConfig.siteUrl}/careers/${j.slug}) (${j.department} | ${j.location} | ${j.workMode}): ${j.summary}`
        ),
        "",
      ];
    }
  } catch {
    // Graceful fallback if DB is unreachable
  }

  const lines = [
    `# ${siteConfig.name} — Complete Practice & Governance Reference`,
    "",
    `Entity / Brand: ${siteConfig.name} (${siteConfig.legalEntityName}) — Independent talent acquisition, executive search, RPO & specialized staffing practice (distinct from software/SaaS ventures)`,
    `Headquarters: ${siteConfig.registeredAddress}`,
    `Founder & CEO: ${siteConfig.contact.founderName} (${siteConfig.contact.founderLinkedIn})`,
    `Primary Phone / WhatsApp: ${siteConfig.contact.phoneDisplay}`,
    `Business Email: ${siteConfig.contact.email}`,
    `Response SLA: ${siteConfig.responseSla}`,
    "",
    "## Services & Engagement Specifications",
    ...SERVICE_PILLARS.flatMap((s) => [
      `### ${s.title} (${siteConfig.siteUrl}/services/${s.slug})`,
      s.lead,
      `- Best Suited For: ${s.bestFor}`,
      `- Typical Timeline: ${s.typicalTimeline}`,
      `- Commercial Model: ${s.commercialModel}`,
      `- Compliance & Privacy: ${s.complianceScope}`,
      "- Deliverables:",
      ...s.deliverables.map((d) => `  - ${d}`),
      "- Frequently Asked Questions:",
      ...s.faqs.flatMap((f) => [`  - Q: ${f.q}`, `    A: ${f.a}`]),
      "",
    ]),
    "## Industry Verticals Served",
    ...INDUSTRY_VERTICALS.flatMap((i) => [
      `### ${i.name} (${siteConfig.siteUrl}/industries/${i.slug})`,
      i.summary,
      `- Representative Roles: ${i.rolesWeSupport.join(", ")}`,
      "",
    ]),
    "## Executive Briefings",
    ...INSIGHT_ARTICLES.flatMap((a) => [
      `### ${a.title} (${siteConfig.siteUrl}/insights/${a.slug})`,
      `${a.category} | Published: ${a.publishedAt} | Author: ${a.authorName} (${a.authorRole})`,
      a.excerpt,
      "- Key Takeaways:",
      ...a.keyTakeaways.map((k) => `  - ${k}`),
      "",
    ]),
    ...openRolesSection,
    "## Compliance, DPDP Act & Anti-Fraud Notice",
    "- Candidate consent on internal careers uses unbundled role-evaluation and optional 12-month talent-pool checkboxes aligned with India's Digital Personal Data Protection (DPDP) Act.",
    "- Aptivision Consultancy never charges candidates placement, interview, documentation, or security fees.",
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
