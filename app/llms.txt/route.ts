import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { SERVICE_PILLARS } from "@/content/services";
import { INDUSTRY_VERTICALS } from "@/content/industries";
import { INSIGHT_ARTICLES } from "@/content/insights";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.name} is an independent B2B HR consulting, specialist talent acquisition, Project RPO, India GCC hiring, and contract staffing firm headquartered in Hyderabad, Telangana, India. Founded by ${siteConfig.contact.founderName}, ${siteConfig.name} operates independently from software, VMS, or SaaS technology ventures.`,
    "",
    `- Canonical Website: ${siteConfig.siteUrl}`,
    `- Headquarters: ${siteConfig.registeredAddress}`,
    `- Leadership: ${siteConfig.contact.founderName}, ${siteConfig.contact.founderTitle} (${siteConfig.contact.founderLinkedIn})`,
    `- Business Enquiries: ${siteConfig.contact.email} | ${siteConfig.contact.phoneDisplay}`,
    `- Candidate Integrity Policy: Zero placement or registration fees charged to job applicants.`,
    "",
    "## Core Practice Pillars",
    ...SERVICE_PILLARS.map(
      (s) => `- [${s.title}](${siteConfig.siteUrl}/services/${s.slug}): ${s.lead}`
    ),
    "",
    "## Industry Verticals",
    ...INDUSTRY_VERTICALS.map(
      (i) => `- [${i.name}](${siteConfig.siteUrl}/industries/${i.slug}): ${i.summary}`
    ),
    "",
    "## Workforce Intelligence & Briefings",
    ...INSIGHT_ARTICLES.map(
      (a) => `- [${a.title}](${siteConfig.siteUrl}/insights/${a.slug}): ${a.excerpt}`
    ),
    "",
    "## Key Pages",
    `- [Delivery Methodology](${siteConfig.siteUrl}/approach)`,
    `- [About & Governance](${siteConfig.siteUrl}/about)`,
    `- [Internal Careers](${siteConfig.siteUrl}/careers)`,
    `- [Request B2B Consultation](${siteConfig.siteUrl}/contact)`,
    `- [DPDP Act Data Protection & Candidate Rights](${siteConfig.siteUrl}/legal/data-protection-dpdp)`,
    `- [Anti-Recruitment-Fraud Advisory](${siteConfig.siteUrl}/legal/recruitment-fraud-alert)`,
    `- [Full Structured Context](${siteConfig.siteUrl}/llms-full.txt)`,
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
