export interface InsightArticle {
  slug: string;
  category:
    | "GCC & Global Hiring"
    | "Compliance & Labour Codes"
    | "Talent Acquisition"
    | "Workforce Strategy";
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  authorName: string;
  authorRole: string;
  relatedService: { slug: string; label: string };
  relatedIndustry: { slug: string; label: string };
  keyTakeaways: string[];
  sections: { heading: string; paragraphs: string[] }[];
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: "india-gcc-hiring-playbook-2026",
    category: "GCC & Global Hiring",
    title: "2026 India GCC Talent & Location Playbook for Global Engineering Leaders",
    excerpt:
      "How multinational VPs of Engineering can close 45+ day specialist hiring bottlenecks across Hyderabad, Bengaluru, Pune, and emerging Tier-2 hubs.",
    publishedAt: "2026-12-02",
    readTime: "6 min read",
    authorName: "Rakshith Patalay",
    authorRole: "Founder & CEO, Aptivision Consultancy",
    relatedService: { slug: "rpo-gcc-hiring", label: "RPO & India GCC Hiring Solutions" },
    relatedIndustry: {
      slug: "global-capability-centers",
      label: "Global Capability Centers (GCCs)",
    },
    keyTakeaways: [
      "Nasscom–Zinnov benchmarks show 96% of newly established Indian GCCs now carry core product or R&D mandates rather than back-office support.",
      "ISF data indicates over 58% of GCCs face 45+ day delays on critical technical roles when relying on uncalibrated agency resume pipelines.",
      "Combining structured role calibration with embedded Project RPO pods cuts interview-to-offer waste while maintaining HQ engineering bar parity.",
    ],
    sections: [
      {
        heading: "1. Why Traditional Agency Pipelines Stall GCC Ramp-Ups",
        paragraphs: [
          "Global Capability Centers in India now employ millions of specialists across core product engineering, cloud platforms, and applied AI. Yet global engineering leaders frequently encounter a frustrating disconnect: agency partners flood hiring managers with dozens of keyword-matched resumes while senior architects still take 45 to 60+ days to hire.",
          "The root cause is structural. High-volume contingency vendors optimize for speed-of-submission rather than architectural calibration, forcing principal engineers in Hyderabad, Bengaluru, or US/UK headquarters to spend hours filtering mismatched profiles.",
        ],
      },
      {
        heading: "2. Aligning Hub Strategy Across Tier-1 & Emerging Corridors",
        paragraphs: [
          "While Bengaluru remains the deepest senior SaaS pool, Hyderabad, Pune, and Chennai offer exceptional engineering leadership density and lower attrition volatility for sustained R&D pods. Emerging hubs add further cost resilience for specialized functional and QA centers.",
          "Before launching requisitions, GCC heads should pair city compensation mapping with clean role-leveling architecture so Indian bands map transparently to global headquarters expectations.",
        ],
      },
      {
        heading: "3. Project RPO Pods Over Ad-Hoc Vendor Sprawl",
        paragraphs: [
          "Managing five transactional vendors creates duplicate candidate outreach and inconsistent employer branding. Deploying a dedicated 4–16 week Project RPO pod—with calibrated 1-page dossiers and weekly funnel conversion reporting—gives global VPs predictable hiring velocity from Week 1.",
        ],
      },
    ],
  },
  {
    slug: "navigating-indian-labour-codes-2026",
    category: "Compliance & Labour Codes",
    title: "Navigating India's Four Labour Codes: Practical Readiness for Contract Staffing",
    excerpt:
      "What the 50% Wage Rule, OSH Code principal-employer safeguards, and 1-year FTE gratuity parity mean for enterprises hiring specialist contractors.",
    publishedAt: "2026-12-02",
    readTime: "5 min read",
    authorName: "Rakshith Patalay",
    authorRole: "Founder & CEO, Aptivision Consultancy",
    relatedService: {
      slug: "specialized-staffing",
      label: "Specialized Contract Staffing",
    },
    relatedIndustry: {
      slug: "engineering-manufacturing",
      label: "Engineering & Manufacturing",
    },
    keyTakeaways: [
      "India's Four Labour Codes took effect November 21, 2025, with Central Rules notified May 8, 2026, consolidating 29 legacy central labour laws.",
      "Under the Code on Wages, Basic + DA must represent at least 50% of total remuneration, directly impacting CTC allowances and statutory PF/gratuity calculations.",
      "The Social Security Code extends benefit parity and 1-year pro-rata gratuity to Fixed-Term Employees (FTEs), elevating compliance diligence for contract deployments.",
    ],
    sections: [
      {
        heading: "1. The 50% Wage Rule and CTC Restructuring",
        paragraphs: [
          "Historically, many Indian compensation structures kept basic pay artificially low via fragmented allowances. Under the consolidated Code on Wages definition, if excluded allowances exceed 50% of total remuneration, the excess is added back into wages for statutory computations.",
          "For enterprises engaging specialized IT and functional contractors, verifying that staffing partners structure compliant CTC splits prevents sudden retrospective liabilities.",
        ],
      },
      {
        heading: "2. Principal-Employer Accountability Under the OSH Code",
        paragraphs: [
          "The Occupational Safety, Health and Working Conditions (OSH) Code replaces legacy CLRA rules while reinforcing principal-employer fallback accountability if a staffing vendor defaults on wages or statutory dues.",
          "Selecting specialized staffing partners with transparent markup structures and audited statutory filings protects enterprise procurement from hidden compliance exposure.",
        ],
      },
    ],
  },
  {
    slug: "dpdp-act-candidate-consent-hiring",
    category: "Compliance & Labour Codes",
    title: "DPDP Act Compliance in Recruitment: Why Job Applicants Are Not Employees",
    excerpt:
      "How Indian and global employers must adapt career pages, third-party recruiter submissions, and resume retention under India's DPDP framework.",
    publishedAt: "2026-12-02",
    readTime: "5 min read",
    authorName: "Rakshith Patalay",
    authorRole: "Founder & CEO, Aptivision Consultancy",
    relatedService: {
      slug: "hr-advisory",
      label: "Workforce & HR Operations Advisory",
    },
    relatedIndustry: { slug: "bfsi-fintech", label: "BFSI & FinTech" },
    keyTakeaways: [
      "Job applicants are not yet employees—meaning employers and agencies cannot rely on employment legitimate-use exemptions for candidate data.",
      "Section 5 & Section 6 require clear, itemized privacy notices and free, specific, unbundled consent before processing resumes or running background checks.",
      "Indefinite resume hoarding violates storage-limitation principles; structured 180-day purge rules and explicit talent-pool opt-ins protect against breach liability.",
    ],
    sections: [
      {
        heading: "1. Closing the Consent Gap in Everyday Recruiting",
        paragraphs: [
          "Many career portals still rely on pre-checked boxes or vague blanket privacy links that bundle job evaluation, marketing newsletters, and background verification into a single click.",
          "Under India's Digital Personal Data Protection (DPDP) framework, candidate consent must be specific, informed, and unbundled. Evaluation for an active opening must be separated from optional 12-month talent pool retention and formal pre-employment verification authorization.",
        ],
      },
      {
        heading: "2. Retention Hygiene & Data Principal Rights",
        paragraphs: [
          "Storing hundreds of thousands of unencrypted resumes indefinitely in shared email inboxes creates severe breach exposure. Forward-looking HR teams implement automated retention expiry windows and a clear Data Principal Rights Request workflow.",
        ],
      },
    ],
  },
  {
    slug: "structured-hiring-beyond-keywords",
    category: "Talent Acquisition",
    title: "Structured Hiring Beyond Resume Keywords: Reducing Interview-to-Offer Waste",
    excerpt:
      "Why 1-page calibrated candidate dossiers outperform 50-resume keyword dumps for senior engineering and leadership mandates.",
    publishedAt: "2026-12-02",
    readTime: "4 min read",
    authorName: "Rakshith Patalay",
    authorRole: "Founder & CEO, Aptivision Consultancy",
    relatedService: {
      slug: "talent-acquisition",
      label: "Talent Acquisition & Executive Search",
    },
    relatedIndustry: { slug: "technology-saas", label: "Technology & SaaS" },
    keyTakeaways: [
      "Sending 30 unvetted profiles creates false confidence while silently burning senior engineering interview bandwidth.",
      "Calibrated role intake—defining observable proof of ownership before sourcing begins—cuts wasted first-round calls dramatically.",
      "Concise 1-page evaluation dossiers give hiring managers immediate clarity on technical depth, compensation alignment, and joining risk.",
    ],
    sections: [
      {
        heading: "1. The Hidden Cost of CV Forwarding",
        paragraphs: [
          "When five senior engineers spend 45 minutes each interviewing poorly calibrated candidates, a single requisition quietly consumes weeks of product velocity. Volume-first recruitment models hide this cost because agencies bill only upon placement.",
        ],
      },
      {
        heading: "2. The 1-Page Calibrated Dossier Standard",
        paragraphs: [
          "At Aptivision Consultancy, every shortlist submission pairs a candidate's CV with a structured 1-page dossier summarizing verified domain scope, architectural ownership, notice-period realities, and compensation fit—turning shortlist review into a 10-minute executive decision.",
        ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHT_ARTICLES.find((a) => a.slug === slug);
}
