export interface CompetePillar {
  label: string;
  headline: string;
  detail: string;
}

export interface HowWeDoModule {
  step: string;
  tag: string;
  title: string;
  summary: string;
  outcome: string;
}

export interface NicheTechPractice {
  id: string;
  category: string;
  name: string;
  summary: string;
  stacks: string[];
  roles: string;
}

export interface CoreValueItem {
  code: string;
  title: string;
  tagline: string;
  detail: string;
}

export interface WhyAptivisionItem {
  index: string;
  title: string;
  detail: string;
  metric: string;
}

export const COMPETE_ON_PILLARS: CompetePillar[] = [
  {
    label: "NICHE EXPERTISE",
    headline: "Specialist Tech & Functional Depth",
    detail: "Dedicated practices across ERP, Cloud, AI, and Voice—never generalist sourcing.",
  },
  {
    label: "CANDIDATE QUALITY",
    headline: "3–5 Verified Shortlist Dossiers",
    detail: "Competency-mapped talent evidence replaces high-volume resume flooding.",
  },
  {
    label: "AGILE EXECUTION",
    headline: "Pre-Mapped Corridor Execution",
    detail: "Proactive direct sourcing across mapped talent networks without waiting on job boards.",
  },
  {
    label: "TRANSPARENCY",
    headline: "Unfiltered Market Telemetry",
    detail: "Open weekly pipeline visibility, pay benchmarks, and honest offer-risk signals.",
  },
  {
    label: "CLIENT PARTNERSHIP",
    headline: "End-to-End Mandate Accountability",
    detail: "Dedicated practice leads manage scoping, interview alignment, offer closure, and onboarding smoothly.",
  },
];

export const HOW_WE_DO_MODULES: HowWeDoModule[] = [
  {
    step: "01",
    tag: "SKILL MAPPING",
    title: "Technical Skill Mapping",
    summary:
      "We break roles into production skills and system architecture rather than brittle job titles.",
    outcome: "Eliminates vague hiring briefs before sourcing begins.",
  },
  {
    step: "02",
    tag: "WORK VERIFICATION",
    title: "Scenario-Based Screening",
    summary:
      "Engineers are vetted on live architecture trade-offs and implementation ownership, not resume keywords.",
    outcome: "Higher interview-to-offer signal for hiring panels.",
  },
  {
    step: "03",
    tag: "TRAINING & LEARNING",
    title: "Skill-Based Bridge Learning",
    summary:
      "We align targeted upskilling sprints and readiness playbooks when strong talent needs last-mile stack uplift.",
    outcome: "Faster Day-1 productivity and stronger GCC ramp readiness.",
  },
  {
    step: "04",
    tag: "PRACTITIONER FLUENCY",
    title: "Continuous Team Upskilling",
    summary:
      "Search specialists run weekly technical stack briefings across Cloud, ERP, AI, and Voice to vet candidates credibly.",
    outcome: "Informed conversations that win top passive specialists.",
  },
];

export const MODEL_COMPARISON_ROWS = [
  {
    dimension: "Screening Lens",
    traditional: "Surface resume keyword matching and rigid title checklists",
    aptivision: "Technical skill mapping across real architecture and production ownership",
  },
  {
    dimension: "Shortlist Volume",
    traditional: "20–40 unvetted CVs forwarded quickly to hit agency quotas",
    aptivision: "3–5 calibrated 1-page evidence dossiers per mandate",
  },
  {
    dimension: "Skill Gaps & Growth",
    traditional: "Immediate rejection of strong adjacent talent; zero learning integration",
    aptivision: "Skill-based bridge learning paths & GCC onboarding readiness",
  },
  {
    dimension: "Client Visibility",
    traditional: "Opaque status updates and delayed offer-drop surprises",
    aptivision: "Weekly transparent funnel metrics, pay telemetry & Day-1 join tracking",
  },
];

export const NICHE_IT_PRACTICES: NicheTechPractice[] = [
  {
    id: "sap",
    category: "ENTERPRISE ERP",
    name: "SAP",
    summary: "Greenfield S/4HANA programs, FICO/EWM, BTP, and multi-country rollouts.",
    stacks: ["S/4HANA", "FICO / EWM", "SAP BTP", "SuccessFactors"],
    roles: "Functional Leads, BTP Architects, S/4HANA PMs",
  },
  {
    id: "oracle",
    category: "ENTERPRISE SUITE",
    name: "Oracle",
    summary: "Fusion Cloud ERP/HCM/SCM migrations, OIC integrations, and OCI builds.",
    stacks: ["Fusion Cloud", "OCI", "OIC / OTBI", "EBS & PL/SQL"],
    roles: "Fusion Functional Leads, OIC Devs, OCI Architects",
  },
  {
    id: "salesforce",
    category: "CRM & REVENUE CLOUD",
    name: "Salesforce",
    summary: "Certified multi-cloud CRM builders, RevOps workflows, and CTA architects.",
    stacks: ["Sales / Service Cloud", "Data Cloud", "Apex & LWC", "MuleSoft"],
    roles: "Technical Architects, Senior LWC Devs, CPQ Leads",
  },
  {
    id: "servicenow",
    category: "ENTERPRISE WORKFLOWS",
    name: "ServiceNow",
    summary: "Enterprise workflow automation across IT governance, security ops, and HRSD.",
    stacks: ["ITSM & ITOM", "CMDB", "SecOps / GRC", "HRSD"],
    roles: "CSA/CTA Architects, Flow & Scoped App Engineers",
  },
  {
    id: "adp",
    category: "GLOBAL PAYROLL & HCM",
    name: "ADP",
    summary: "Multi-country ADP payroll transformations, statutory compliance, and integrations.",
    stacks: ["Workforce Now", "GlobalView", "Vantage HCM", "Payroll APIs"],
    roles: "ADP Analysts, Integration Leads, Payroll Architects",
  },
  {
    id: "ai-ml",
    category: "INTELLIGENT SYSTEMS",
    name: "AI / ML",
    summary: "Production LLM, RAG, agentic workflows, MLOps, and applied ML systems.",
    stacks: ["GenAI / LLMs", "RAG & Agents", "MLOps", "PyTorch"],
    roles: "Applied AI Engineers, ML Scientists, MLOps Leads",
  },
  {
    id: "contact-centre-ivr",
    category: "CUSTOMER EXPERIENCE INFRA",
    name: "Contact Centre & IVR",
    summary: "Omnichannel voice routing, CTI integration, and conversational IVR engineering.",
    stacks: ["Genesys Cloud", "Amazon Connect", "Cisco UCCE", "Voice AI"],
    roles: "CCaaS Architects, IVR Call-Flow Devs, Voice SREs",
  },
  {
    id: "cloud",
    category: "INFRASTRUCTURE & SRE",
    name: "Cloud Technologies",
    summary: "Multi-cloud platform engineering, Kubernetes, IaC, DevSecOps, and FinOps.",
    stacks: ["AWS / Azure / GCP", "Kubernetes", "Terraform", "DevSecOps"],
    roles: "Cloud Architects, Platform Engineers, SRE Leads",
  },
];

export const OUR_VALUES: CoreValueItem[] = [
  {
    code: "01",
    title: "Direct Ownership",
    tagline: "Single-point accountability on every mandate.",
    detail: "Dedicated practice leads own role calibration through offer closure without delegating to call desks.",
  },
  {
    code: "02",
    title: "Radical Transparency",
    tagline: "Honest market feedback over guesswork.",
    detail: "Clear weekly pipeline data, realistic pay bands, and candid offer-risk insights.",
  },
  {
    code: "03",
    title: "Precision Over Volume",
    tagline: "Signal respects leadership time.",
    detail: "Concise, competency-evidenced shortlists instead of dozens of unvetted PDFs.",
  },
  {
    code: "04",
    title: "Agile Speed With Rigor",
    tagline: "Fast execution, clean compliance.",
    detail: "Rapid shortlist delivery aligned with 2026 Indian Labour Codes and DPDP consent.",
  },
  {
    code: "05",
    title: "Continuous Skill Learning",
    tagline: "Built around evolving technology.",
    detail: "We continuously calibrate across AI, Enterprise ERP, Cloud, and modern HR ops.",
  },
  {
    code: "06",
    title: "Zero-Fee Integrity",
    tagline: "Candidate dignity protects your brand.",
    detail: "Respectful communication, strict data boundaries, and zero fees ever charged to talent.",
  },
];

export const WHY_APTIVISION_PILLARS: WhyAptivisionItem[] = [
  {
    index: "01",
    title: "Specialized Technology Recruitment",
    detail: "Dedicated search across SAP, Oracle, Salesforce, ServiceNow, ADP, AI/ML, IVR, and Cloud.",
    metric: "8 Core IT Stacks",
  },
  {
    index: "02",
    title: "Niche Talent Sourcing",
    detail: "Competitor ecosystem mapping into passive specialist and GCC leadership pools.",
    metric: "Passive Network First",
  },
  {
    index: "03",
    title: "Quality-Focused Submissions",
    detail: "Capped 3–5 dossier submissions backed by real project and architectural verification.",
    metric: "3–5 Dossiers / Role",
  },
  {
    index: "04",
    title: "Multi-Industry Capabilities",
    detail: "Proven delivery across Technology, BFSI, E-Commerce, Telecom, SCM, Infra, Health & Mfg.",
    metric: "8 Industry Verticals",
  },
  {
    index: "05",
    title: "Customized Hiring Strategies",
    detail: "Blended executive search, Project RPO pods, and specialized contract staffing.",
    metric: "Tailored Pods",
  },
  {
    index: "06",
    title: "Technical Skill Mapping",
    detail: "Competency blueprints and bridge-learning readiness aligning execution skill to impact.",
    metric: "Skill Blueprints",
  },
];

export const LIFE_AT_APTIVISION_HIGHLIGHTS = [
  {
    title: "Learning-First Pods",
    detail: "Weekly tech and HR-law briefings grow recruiters into true practice advisors.",
  },
  {
    title: "Quality Over Dial Quotas",
    detail: "Measured on shortlist precision and hiring impact—never call counts.",
  },
  {
    title: "Direct Leadership Access",
    detail: "Partner directly with CTOs, CHROs, and GCC founders on high-stakes hires.",
  },
  {
    title: "Hybrid Autonomy & Ethics",
    detail: "Hyderabad hub collaboration with hybrid flexibility and zero-fee integrity.",
  },
];
