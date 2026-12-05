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
    label: "01 / NICHE EXPERTISE",
    headline: "Deep Domain Practice Over Generalist Breadth",
    detail:
      "We operate vertical desks across complex enterprise stacks—SAP, Oracle, Salesforce, ServiceNow, ADP, AI/ML, Contact Centre/IVR, and Cloud—rather than scraping generic job-board resumes.",
  },
  {
    label: "02 / CANDIDATE QUALITY",
    headline: "Verified 3–5 Profile Dossiers, Not Resume Floods",
    detail:
      "Every submission undergoes structured technical skill mapping and project-depth verification, protecting engineering managers from low-signal interviews.",
  },
  {
    label: "03 / DELIVERY SPEED",
    headline: "Pre-Mapped Corridors Built for Urgent Hiring Windows",
    detail:
      "Curated shortlists reach hiring panels in 2–5 weeks (permanent) or 1–3 weeks (specialist contract), keeping product releases and GCC ramp-ups on schedule.",
  },
  {
    label: "04 / TRANSPARENCY",
    headline: "Unfiltered Market Feedback & Real Compensation Data",
    detail:
      "Expect open funnel telemetry every week: real talent availability, compensation pushback, off-limits constraints, and honest offer-drop risk flags.",
  },
  {
    label: "05 / CLIENT RELATIONSHIP",
    headline: "Principal-Led Ownership From Brief to Day-90 Retention",
    detail:
      "The practice advisor who calibrates your hiring bar stays directly accountable through offer acceptance, notice-period engagement, and Day-1 joining.",
  },
];

export const HOW_WE_DO_MODULES: HowWeDoModule[] = [
  {
    step: "01",
    tag: "SKILL TAXONOMY",
    title: "Technical Skill Mapping Before Sourcing",
    summary:
      "Instead of forwarding candidates off brittle job titles, we decompose each mandate into production skills, architectural scope, system scale, and adjacent transferable capabilities.",
    outcome: "Eliminates vague role briefs and miscalibrated interview panels.",
  },
  {
    step: "02",
    tag: "EVIDENCE ASSESSMENT",
    title: "Scenario-Driven Competency Evaluation",
    summary:
      "Candidates are assessed on real implementation decisions—such as SAP S/4HANA ledger migrations, Amazon Connect IVR routing, or ServiceNow CMDB modeling—never keyword frequency.",
    outcome: "Higher shortlist-to-offer conversion and fewer wasted engineering hours.",
  },
  {
    step: "03",
    tag: "SKILL-BASED TRAINING & LEARNING",
    title: "Targeted Bridge Learning & Capability Uplift",
    summary:
      "When high-aptitude engineers or existing GCC teams face last-mile gaps (e.g., migrating legacy ERP to Cloud, adopting AI/ML workflows, or scaling SRE practices), we architect skill-based upskilling sprints and structured learning playbooks.",
    outcome: "Faster ramp-up readiness and stronger internal talent retention.",
  },
  {
    step: "04",
    tag: "PRACTITIONER FLUENCY",
    title: "Continuous Recruiter Stack Calibration",
    summary:
      "Our search specialists run weekly learning clinics with technical advisors so the person interviewing your candidate understands module boundaries, cloud trade-offs, and regulatory context.",
    outcome: "Credible candidate conversations that win passive A-players.",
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
    summary:
      "End-to-end functional, technical, and solution architecture hiring for greenfield S/4HANA programs and multi-country rollouts.",
    stacks: ["SAP S/4HANA", "FICO / MM / SD", "EWM & TM", "SAP BTP & ABAP", "SuccessFactors"],
    roles: "Functional Leads, Basis & BTP Architects, Program Managers",
  },
  {
    id: "oracle",
    category: "ENTERPRISE SUITE",
    name: "Oracle",
    summary:
      "Specialized talent across Oracle Fusion Cloud ERP/HCM/SCM implementations, EBS migrations, and OCI integration backbones.",
    stacks: ["Oracle Fusion Cloud", "ERP / HCM / SCM", "OCI Architecture", "OIC & OTBI", "EBS & PL/SQL"],
    roles: "Fusion Functional Consultants, OIC Developers, OCI Cloud Leads",
  },
  {
    id: "salesforce",
    category: "CRM & REVENUE CLOUD",
    name: "Salesforce",
    summary:
      "Certified multi-cloud engineers, solution architects, and RevOps builders for enterprise CRM transformations.",
    stacks: ["Sales & Service Cloud", "Data Cloud", "Apex & LWC", "CPQ / Revenue", "MuleSoft"],
    roles: "Technical Architects, Senior Apex/LWC Devs, Release Leads",
  },
  {
    id: "servicenow",
    category: "ENTERPRISE WORKFLOWS",
    name: "ServiceNow",
    summary:
      "Platform architects and workflow specialists transforming IT service governance, security ops, and employee experiences.",
    stacks: ["ITSM & ITOM", "CMDB Architecture", "SecOps & GRC", "HRSD", "Flow Designer"],
    roles: "CSA/CTA Architects, Implementation Leads, Scoped App Devs",
  },
  {
    id: "adp",
    category: "GLOBAL PAYROLL & HCM",
    name: "ADP",
    summary:
      "Hard-to-find payroll transformation, interface integration, and regional statutory compliance specialists on ADP ecosystems.",
    stacks: ["ADP Workforce Now", "GlobalView Payroll", "Vantage HCM", "Time & Attendance", "Payroll APIs"],
    roles: "ADP Functional Analysts, Payroll Integration Leads, HCM Admins",
  },
  {
    id: "ai-ml",
    category: "INTELLIGENT SYSTEMS",
    name: "AI / ML",
    summary:
      "Applied AI builders moving enterprise workloads from experimental prototypes into observable, governed production systems.",
    stacks: ["GenAI & LLMs", "RAG & Agentic AI", "MLOps & PyTorch", "Computer Vision", "Vector Data"],
    roles: "Applied AI Engineers, Staff ML Scientists, MLOps Architects",
  },
  {
    id: "contact-centre-ivr",
    category: "CUSTOMER EXPERIENCE INFRA",
    name: "Contact Centre & IVR",
    summary:
      "Specialized omnichannel telephony, voice routing, CTI integration, and conversational IVR engineers for high-volume service hubs.",
    stacks: ["Genesys Cloud CX", "Amazon Connect", "Cisco UCCE / UCCX", "Avaya & SIP", "Voice AI / NLU"],
    roles: "CCaaS Architects, IVR Call-Flow Devs, Telephony SRE Leads",
  },
  {
    id: "cloud",
    category: "INFRASTRUCTURE & SRE",
    name: "Cloud Technologies",
    summary:
      "Multi-cloud infrastructure, security, and platform reliability specialists scaling modern distributed enterprise workloads.",
    stacks: ["AWS / Azure / GCP", "Kubernetes & Docker", "Terraform / IaC", "DevSecOps", "FinOps & SRE"],
    roles: "Cloud Architects, Principal DevSecOps, Platform & SRE Leads",
  },
];

export const OUR_VALUES: CoreValueItem[] = [
  {
    code: "01",
    title: "Principal Ownership",
    tagline: "We take direct accountability for every outcome.",
    detail:
      "Mandates are never tossed over the fence to uncalibrated junior callers. Our senior advisors share responsibility for hiring bar precision, stakeholder alignment, and retention.",
  },
  {
    code: "02",
    title: "Radical Transparency",
    tagline: "Truthful market telemetry beats comfortable optimism.",
    detail:
      "We share unfiltered compensation insights, candidate perceptions of your brand, and real pipeline hurdles upfront so leadership teams make sharp, fast decisions.",
  },
  {
    code: "03",
    title: "Depth Over Volume",
    tagline: "Precision respects everyone's calendar.",
    detail:
      "We never compete on how many resumes hit your inbox in 24 hours. We compete on interview-to-offer signal, competency rigor, and architectural fit.",
  },
  {
    code: "04",
    title: "Agile Speed With Rigor",
    tagline: "Decisive execution without cutting corners.",
    detail:
      "Pre-mapped talent networks and streamlined workflows help us present high-caliber shortlists rapidly while safeguarding statutory and DPDP compliance.",
  },
  {
    code: "05",
    title: "Continuous Skill Learning",
    tagline: "Fluency in evolving tech and human capital.",
    detail:
      "Whether evaluating agentic AI architectures or India's 2026 Labour Codes, our practice teams continuously invest in learning alongside the markets we serve.",
  },
  {
    code: "06",
    title: "Candidate Dignity & Zero-Fee Ethics",
    tagline: "Respectful journeys build your employer brand.",
    detail:
      "Every candidate receives honest role context, timely interview updates, strict DPDP consent controls, and our unwavering commitment to zero candidate fees.",
  },
];

export const WHY_APTIVISION_PILLARS: WhyAptivisionItem[] = [
  {
    index: "01",
    title: "Specialized Technology Recruitment",
    detail:
      "Dedicated domain practices across SAP, Oracle, Salesforce, ServiceNow, ADP, AI/ML, Contact Centre & IVR, and Cloud—vetted by practitioners who understand real production stacks.",
    metric: "8 Core IT Stacks",
  },
  {
    index: "02",
    title: "Niche Talent Sourcing",
    detail:
      "Targeted competitor-ecosystem mapping and curated passive networks reach senior specialists and India GCC leaders who ignore mass job-portal blasts.",
    metric: "Passive Network First",
  },
  {
    index: "03",
    title: "Quality-Focused Submissions",
    detail:
      "Structured evaluation caps shortlists at 3–5 dossier-backed candidates per mandate, drastically cutting senior engineering interview hours.",
    metric: "3–5 Dossiers / Role",
  },
  {
    index: "04",
    title: "Multi-Industry Capabilities",
    detail:
      "Cross-sector execution across Technology, BFSI, E-Commerce, Telecom, SCM & Logistics, Infrastructure, Healthcare, and Industrial Manufacturing.",
    metric: "8 Industry Verticals",
  },
  {
    index: "05",
    title: "Customized Hiring Strategies",
    detail:
      "Flexible commercial and delivery architecture—combining executive search, Project RPO pods, compliant contract staffing, and advisory sprints around your roadmap.",
    metric: "Bespoke Delivery Pods",
  },
  {
    index: "06",
    title: "Technical Skill Mapping",
    detail:
      "Competency blueprints and skill-based learning alignment match adjacent strengths and verify execution capability before offers are extended.",
    metric: "Competency Blueprints",
  },
];

export const LIFE_AT_APTIVISION_HIGHLIGHTS = [
  {
    title: "Learning-First Consulting Pods",
    detail:
      "Weekly deep-dives into Cloud, SAP, AI/ML, and modern HR law ensure recruiters grow into credible industry advisors rather than script readers.",
  },
  {
    title: "Measured on Precision, Never Call Quotas",
    detail:
      "No boiler-room dial metrics. Consultants are rewarded for thorough market mapping, honest candidate advisory, and enduring placements.",
  },
  {
    title: "Direct Access to Leaders & Builders",
    detail:
      "Collaborate directly with engineering VPs, HR heads, and India GCC founders across growth-stage ventures and Fortune-500 hubs.",
  },
  {
    title: "Hybrid Autonomy & High Ethics",
    detail:
      "Collaborative Hyderabad practice desk paired with hybrid flexibility, transparent career progression, and strict candidate-protection standards.",
  },
];
