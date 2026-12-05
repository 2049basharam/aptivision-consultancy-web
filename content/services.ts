export interface ServicePillar {
  slug: string;
  index: string;
  intentParam: "TALENT_ACQUISITION" | "RPO_GCC" | "CONTRACT_STAFFING" | "HR_ADVISORY";
  shortTitle: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  cardBlurb: string;
  lead: string;
  ctaLabel: string;
  bestFor: string;
  timelineShort: string;
  typicalTimeline: string;
  commercialModel: string;
  complianceScope: string;
  deliverables: string[];
  stages: { step: string; title: string; detail: string }[];
  relatedIndustries: { slug: string; label: string }[];
  faqs: { q: string; a: string }[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    slug: "talent-acquisition",
    index: "01",
    intentParam: "TALENT_ACQUISITION",
    shortTitle: "Talent Acquisition & Search",
    title: "Talent Acquisition & Executive Search",
    seoTitle: "Talent Acquisition & Executive Search India",
    seoDescription:
      "Precision permanent recruitment and leadership search in India and global corridors. Calibrated shortlists built for engineering, product, and corporate leaders.",
    h1: "Specialist Talent Acquisition and Leadership Search",
    cardBlurb: "Permanent leadership and specialist search built on calibrated skill mapping and 3–5 dossier shortlists.",
    lead: "Conventional agencies optimize for resume volume. We focus on calibrated market mapping and structured candidate evaluation—delivering focused shortlists that respect your hiring team's time.",
    ctaLabel: "Submit a Hiring Mandate",
    bestFor: "Critical IC, Engineering/Product Leadership & CXO Roles",
    timelineShort: "2–5 Weeks",
    typicalTimeline: "2–5 Weeks to Curated Shortlist",
    commercialModel: "Contingency or Milestone-Retained Search",
    complianceScope: "DPDP Section 5/6 Candidate Notice & Consent Audit",
    deliverables: [
      "Calibrated 1-page candidate dossiers with role-fit rationale",
      "Structured domain & competency verification notes",
      "Compensation alignment, notice-period & offer-drop risk assessment",
    ],
    stages: [
      {
        step: "01",
        title: "Mandate & Role Calibration",
        detail: "Align with hiring managers on non-negotiable technical depth, reporting span, and realistic market bands before outreach.",
      },
      {
        step: "02",
        title: "Targeted Market Mapping",
        detail: "Map peer organizations, product teams, and GCC talent pools across Hyderabad, Bengaluru, Pune, NCR, and Tier-2 hubs.",
      },
      {
        step: "03",
        title: "Structured Competency Screening",
        detail: "Evaluate real project ownership, architectural judgment, and domain fluency rather than keyword-matching CVs.",
      },
      {
        step: "04",
        title: "Calibrated Shortlist Delivery",
        detail: "Present 3–5 verified candidates accompanied by concise evaluation dossiers and explicit DPDP consent records.",
      },
      {
        step: "05",
        title: "Offer & Joining Governance",
        detail: "Manage notice-period engagement, counter-offer mitigation, and partner-backed verification readiness through Day 1.",
      },
    ],
    relatedIndustries: [
      { slug: "technology-saas", label: "Technology & SaaS" },
      { slug: "bfsi-fintech", label: "BFSI & FinTech" },
      { slug: "ecommerce-digital-retail", label: "E-Commerce & Digital Retail" },
    ],
    faqs: [
      {
        q: "How does Aptivision structure contingency vs. retained search?",
        a: "Specialist mid-to-senior individual contributor roles typically run on transparent success-fee terms, while leadership, country-head, or confidential replacement mandates operate on structured milestone retainers.",
      },
      {
        q: "How do you prevent unvetted resume flooding?",
        a: "Every candidate undergoes structured role calibration and competency screening first, so hiring panels review 3–5 high-signal dossiers rather than 40 raw PDFs.",
      },
      {
        q: "How is candidate data privacy handled under India's DPDP Act?",
        a: "We capture explicit, unbundled candidate consent for third-party employer submission and maintain clear data-retention boundaries.",
      },
    ],
  },
  {
    slug: "rpo-gcc-hiring",
    index: "02",
    intentParam: "RPO_GCC",
    shortTitle: "RPO & GCC Hiring",
    title: "RPO & GCC Hiring Solutions",
    seoTitle: "RPO & GCC Hiring Solutions",
    seoDescription:
      "Scale your Global Capability Center or enterprise hiring function with project RPO, embedded recruiters, and structured talent intelligence.",
    h1: "Recruitment Process Outsourcing and GCC Hiring Solutions",
    cardBlurb: "Dedicated Project RPO pods, pay benchmarking, and scale governance for growing capability hubs.",
    lead: "Scaling an engineering or operations hub demands more than job board postings. We embed dedicated recruitment pods, local market compensation intelligence, and disciplined hiring governance to scale your team predictably.",
    ctaLabel: "Scope a GCC or RPO Engagement",
    bestFor: "10–100+ Role Hiring Sprints & GCC Build-Outs",
    timelineShort: "4–16 Weeks",
    typicalTimeline: "4–16 Week Dedicated Hiring Sprints",
    commercialModel: "Monthly Pod Retainer + Milestone Success Fee",
    complianceScope: "DPDP Governance + Cross-Border Reporting Cadence",
    deliverables: [
      "Project RPO sprints and embedded specialist recruiter pods",
      "City & Tier-1/Tier-2 GCC compensation benchmarking",
      "Weekly pipeline conversion & offer-drop governance reporting",
    ],
    stages: [
      {
        step: "01",
        title: "Hub & Location Strategy",
        detail: "Benchmark talent availability and cost dynamics across Hyderabad, Bengaluru, Pune, Chennai, NCR, and emerging Tier-2 hubs.",
      },
      {
        step: "02",
        title: "Pod Deployment & Playbook",
        detail: "Assign dedicated vertical recruiters calibrated to your engineering/product bar and interview rubrics.",
      },
      {
        step: "03",
        title: "Cross-Border Time-Zone Alignment",
        detail: "Run structured weekly syncs overlapping US, UK, EMEA, or APAC headquarters with transparent pipeline metrics.",
      },
      {
        step: "04",
        title: "Offer Acceptance & Ramp Governance",
        detail: "Track notice-period pipelines and onboarding readiness so critical GCC R&D mandates hit target start dates.",
      },
    ],
    relatedIndustries: [
      { slug: "global-capability-centers", label: "Global Capability Centers (GCCs)" },
      { slug: "technology-saas", label: "Technology & SaaS" },
      { slug: "healthcare-life-sciences", label: "Healthcare & Life Sciences" },
    ],
    faqs: [
      {
        q: "Can we engage Aptivision for a short 8–12 week hiring sprint without a multi-year contract?",
        a: "Yes. Our Project RPO model is specifically designed for 4–16 week build-outs or seasonal hiring peaks with clear milestone deliverables.",
      },
      {
        q: "Do you support US, UK, and European companies setting up their first GCC?",
        a: "Yes. We align recruiting pods with HQ engineering leaders across time zones and provide local compensation and hub benchmarks.",
      },
    ],
  },
  {
    slug: "specialized-staffing",
    index: "03",
    intentParam: "CONTRACT_STAFFING",
    shortTitle: "Specialized Contract Staffing",
    title: "Specialized Contract Staffing",
    seoTitle: "Specialized IT & Pro Contract Staffing",
    seoDescription:
      "Deploy vetted software, cloud, data, and professional contract specialists in India under compliant fixed-term and contract-to-hire frameworks.",
    h1: "Specialized Technology and Professional Contract Staffing",
    cardBlurb: "Deploy vetted IT, cloud, ERP, and functional contractors aligned with 2026 Indian Labour Codes.",
    lead: "Access vetted engineering, product, data, and functional specialists for project peaks, capability transitions, and interim mandates—backed by transparent commercial terms and Indian Labour Code compliance.",
    ctaLabel: "Request Specialist Contractors",
    bestFor: "Project Peaks, GCC Interim Pods & Contract-to-Hire",
    timelineShort: "1–3 Weeks",
    typicalTimeline: "1–3 Weeks Deployment Readiness",
    commercialModel: "Transparent Monthly Billing Markup",
    complianceScope: "2026 Labour Codes (50% Wage Rule, OSH Code, FTE Parity)",
    deliverables: [
      "Vetted Cloud, DevOps, Full-Stack, Data/AI & QA specialists",
      "Fixed-term contract, contract-to-hire, and project pod structures",
      "Partner-audited EPF/ESIC/TDS & Labour Code compliant payroll execution",
    ],
    stages: [
      {
        step: "01",
        title: "Skill & Duration Scoping",
        detail: "Define technical stack, project duration, security clearance/BGV depth, and contract-to-hire conversion options.",
      },
      {
        step: "02",
        title: "Specialist Screening",
        detail: "Technical vetting across Cloud, Platform Engineering, Data/AI, QA Automation, and Program Management.",
      },
      {
        step: "03",
        title: "Labour Code Compliant Onboarding",
        detail: "CTC structures aligned to India's 50% Wage Rule, OSH Code safeguards, and Fixed-Term parity via audited payroll execution.",
      },
      {
        step: "04",
        title: "Deployment & Timesheet Governance",
        detail: "Clear monthly billing cadence, contractor retention check-ins, and seamless full-time conversion paths.",
      },
    ],
    relatedIndustries: [
      { slug: "telecom-connectivity", label: "Telecom & Network Infrastructure" },
      { slug: "scm-logistics", label: "SCM & Logistics" },
      { slug: "engineering-manufacturing", label: "Engineering & Manufacturing" },
    ],
    faqs: [
      {
        q: "Does Aptivision handle high-volume blue-collar or warehouse staffing?",
        a: "No. We deliberately focus on specialized technology, engineering, product, and corporate functional contractors where vetting rigor and statutory compliance create measurable value.",
      },
      {
        q: "How do you address principal-employer compliance under India's Labour Codes?",
        a: "All contractor deployments follow transparent CTC structuring aligned with the 50% Wage Rule, OSH Code accountability, and audited statutory filings.",
      },
    ],
  },
  {
    slug: "hr-advisory",
    index: "04",
    intentParam: "HR_ADVISORY",
    shortTitle: "Workforce & HR Advisory",
    title: "Workforce & HR Operations Advisory",
    seoTitle: "HR Consulting & Workforce Advisory India",
    seoDescription:
      "Practical HR consulting sprints for India and global teams: org architecture, GCC compensation benchmarking, hiring playbooks, and Labour Code readiness.",
    h1: "Workforce Architecture and HR Operations Advisory",
    cardBlurb: "Fixed-fee org design, pay bands, skill taxonomies, and DPDP / Labour Code readiness sprints.",
    lead: "We help scaling organizations design clear role frameworks, market-aligned compensation bands, structured hiring workflows, and compliant HR operations built for India's modern regulatory environment.",
    ctaLabel: "Book an Advisory Briefing",
    bestFor: "GCC Setup Readiness, Org Design & Compliance Audits",
    timelineShort: "4–8 Weeks",
    typicalTimeline: "4–8 Week Fixed-Fee Advisory Sprints",
    commercialModel: "Fixed-Fee Diagnostic & Playbook Sprints",
    complianceScope: "DPDP Candidate Flows & Labour Code Operational Readiness",
    deliverables: [
      "Job architecture, role leveling & reporting span design",
      "India compensation & Tier-1 vs. Tier-2 location benchmarking",
      "Hiring scorecards, DPDP consent workflows & Labour Code operational checklists",
    ],
    stages: [
      {
        step: "01",
        title: "Org & Role Architecture",
        detail: "Establish clean engineering and functional career ladders, titles, and hiring bar definitions.",
      },
      {
        step: "02",
        title: "Compensation & Location Benchmarking",
        detail: "Map market pay bands and location trade-offs for incoming GCCs and scaling growth-stage teams.",
      },
      {
        step: "03",
        title: "Hiring Process Standardization",
        detail: "Implement structured interview scorecards and partner-backed pre-employment verification readiness.",
      },
      {
        step: "04",
        title: "Operational HR Compliance Readiness",
        detail: "Audit candidate privacy notices (DPDP Act) and Labour Code policy alignment alongside licensed legal counsel.",
      },
    ],
    relatedIndustries: [
      { slug: "infrastructure-projects", label: "Infrastructure & Capital Projects" },
      { slug: "global-capability-centers", label: "Global Capability Centers (GCCs)" },
      { slug: "bfsi-fintech", label: "BFSI & FinTech" },
    ],
    faqs: [
      {
        q: "Do your advisory sprints include formal legal representation?",
        a: "We deliver practical HR operational audits, CTC architecture, and DPDP workflow design, coordinating with licensed Indian labour and privacy counsel whenever formal legal sign-off is required.",
      },
      {
        q: "Do you offer standalone background verification or corporate training?",
        a: "Pre-hire verification readiness (via accredited BGV partners) and onboarding alignment are embedded directly into our hiring and advisory workflows rather than sold as standalone bureaus.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServicePillar | undefined {
  return SERVICE_PILLARS.find((s) => s.slug === slug);
}
