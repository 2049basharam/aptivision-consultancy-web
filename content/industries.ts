export interface IndustryVertical {
  slug: string;
  name: string;
  shortName: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  summary: string;
  challenges: { title: string; detail: string }[];
  rolesWeSupport: string[];
  applicableServices: { slug: string; label: string }[];
  faqs: { q: string; a: string }[];
}

export const INDUSTRY_VERTICALS: IndustryVertical[] = [
  {
    slug: "global-capability-centers",
    name: "Global Capability Centers (GCCs)",
    shortName: "Global Capability Centers",
    seoTitle: "India GCC Hiring & Workforce Partner",
    seoDescription:
      "Dedicated RPO, leadership search, and compensation advisory for multinational Global Capability Centers scaling across Hyderabad, Bengaluru, and Pune.",
    h1: "Workforce Strategy and Talent Scale for Global Capability Centers",
    summary:
      "India's GCC ecosystem is shifting from support operations to core product, cloud, and AI ownership—demanding faster specialist hiring, realistic hub benchmarking, and structured governance.",
    challenges: [
      {
        title: "45+ Day Critical Tech Hiring Bottlenecks",
        detail: "Product and R&D mandates stall when global hiring teams receive high-volume, uncalibrated agency resumes.",
      },
      {
        title: "Tier-1 vs. Tier-2 Location & Pay Precision",
        detail: "Expanding hubs across Hyderabad, Bengaluru, Pune, Chennai, and emerging cities require accurate compensation bands.",
      },
      {
        title: "Time-Zone & Stakeholder Alignment",
        detail: "US, UK, and European VP Engineering leaders need transparent weekly funnel metrics without micromanaging local agencies.",
      },
    ],
    rolesWeSupport: [
      "GCC Site & Engineering Center Heads",
      "Principal & Staff Software Architects",
      "Cloud Infrastructure, SRE & Platform Leads",
      "Data Engineering & Applied AI Specialists",
      "Product Management & Technical Program Directors",
      "India HR Business Partners & Talent Ops Leads",
    ],
    applicableServices: [
      { slug: "rpo-gcc-hiring", label: "RPO & India GCC Hiring Solutions" },
      { slug: "hr-advisory", label: "Workforce & HR Operations Advisory" },
      { slug: "talent-acquisition", label: "Talent Acquisition & Executive Search" },
    ],
    faqs: [
      {
        q: "How does Aptivision support new or expanding India Global Capability Centers?",
        a: "We deploy dedicated GCC hiring pods alongside site leadership search and Tier-1 vs. Tier-2 compensation benchmarking across Hyderabad, Bengaluru, Pune, and NCR.",
      },
      {
        q: "Can international engineering leaders collaborate directly with our hiring team?",
        a: "Yes. Our Hyderabad advisory desk maintains US, UK, EU, UAE, and Singapore overlap windows for weekly calibration and structured candidate dossier reviews.",
      },
    ],
  },
  {
    slug: "technology-saas",
    name: "Technology & SaaS",
    shortName: "Technology & SaaS",
    seoTitle: "Tech Recruitment & IT Staffing India",
    seoDescription:
      "Hire vetted software, cloud, AI/ML, and product leaders across India through calibrated permanent search and contract staffing.",
    h1: "Technical Hiring and Engineering Staffing for Software & Product Teams",
    summary:
      "Growth-stage SaaS companies and enterprise technology teams cannot afford mis-hires or endless interview loops. We pair domain calibration with fast permanent and contract delivery.",
    challenges: [
      {
        title: "High Interview-to-Offer Waste",
        detail: "Senior engineers lose dozens of hours interviewing candidates screened solely on surface resume keywords.",
      },
      {
        title: "Notice-Period & Counter-Offer Drop-Offs",
        detail: "Long Indian notice cycles require disciplined candidate engagement from offer release to Day 1 joining.",
      },
      {
        title: "Elastic Project Capacity",
        detail: "Product release peaks often require vetted contract engineers ahead of permanent headcount approvals.",
      },
    ],
    rolesWeSupport: [
      "VPs of Engineering & CTOs",
      "Full-Stack, Backend & Distributed Systems Engineers",
      "DevSecOps, Kubernetes & Cloud Architects",
      "Applied AI / ML & Data Platform Engineers",
      "Product Managers & Staff Product Designers",
      "QA Automation & Security Engineering Leads",
    ],
    applicableServices: [
      { slug: "talent-acquisition", label: "Talent Acquisition & Executive Search" },
      { slug: "specialized-staffing", label: "Specialized Contract Staffing" },
      { slug: "rpo-gcc-hiring", label: "RPO & India GCC Hiring Solutions" },
    ],
    faqs: [
      {
        q: "How do you reduce senior engineering interview fatigue?",
        a: "Every shortlist is capped at 3–5 calibrated profiles with a 1-page domain-evidence dossier, avoiding high-volume keyword-matched resumes.",
      },
      {
        q: "Can Aptivision provide flexible engineering capacity during roadmap peaks?",
        a: "Yes. Through Specialized Contract Staffing, we deploy vetted cloud, AI/ML, and full-stack specialists aligned with statutory compliance.",
      },
    ],
  },
  {
    slug: "bfsi-fintech",
    name: "BFSI & FinTech",
    shortName: "BFSI & FinTech",
    seoTitle: "BFSI & FinTech Recruitment Partner India",
    seoDescription:
      "Compliance-conscious talent acquisition and specialist staffing for banks, NBFCs, insurers, and regulated FinTech firms.",
    h1: "Compliance-Ready Talent Solutions for BFSI and FinTech Enterprises",
    summary:
      "Financial institutions and FinTech platforms balance rapid digital modernization with strict regulatory scrutiny, requiring verified credentials and clean DPDP governance.",
    challenges: [
      {
        title: "Strict Verification & Privacy Expectations",
        detail: "Financial roles demand granular DPDP consent hygiene and partner-backed verification readiness.",
      },
      {
        title: "Scarcity of Regulated-Tech Talent",
        detail: "Engineers fluent in core banking modernization, payments security, and risk analytics are highly contested.",
      },
      {
        title: "Governance & Risk Leadership",
        detail: "Scaling NBFCs and FinTechs need senior compliance, credit risk, and internal audit leaders.",
      },
    ],
    rolesWeSupport: [
      "Core Banking & Payments Platform Engineers",
      "Cybersecurity, InfoSec & Cloud Compliance Architects",
      "Risk Analytics, Fraud & Credit Modeling Specialists",
      "Compliance, Regulatory & Internal Audit Heads",
      "Enterprise Product & Digital Channels Leaders",
      "Finance Controllers & Operations Directors",
    ],
    applicableServices: [
      { slug: "talent-acquisition", label: "Talent Acquisition & Executive Search" },
      { slug: "hr-advisory", label: "Workforce & HR Operations Advisory" },
      { slug: "specialized-staffing", label: "Specialized Contract Staffing" },
    ],
    faqs: [
      {
        q: "How does Aptivision protect candidate privacy in regulated BFSI mandates?",
        a: "We follow India DPDP Act Section 5/6 unbundled consent standards, defined data-retention limits, and partner-backed verification readiness.",
      },
      {
        q: "Do you support both technology modernization and risk governance leadership roles?",
        a: "Yes. Mandates cover core banking/payments architects alongside cybersecurity, credit risk, regulatory compliance, and internal audit heads.",
      },
    ],
  },
  {
    slug: "engineering-manufacturing",
    name: "Engineering & Manufacturing",
    shortName: "Engineering & Manufacturing",
    seoTitle: "Engineering & Manufacturing Hiring India",
    seoDescription:
      "Technical and leadership hiring solutions for industrial, EV, automation, and engineering enterprises across India.",
    h1: "Leadership and Technical Hiring for Engineering and Manufacturing",
    summary:
      "India's industrial, EV, semiconductor-adjacent, and precision manufacturing corridors require seasoned technical leaders, R&D engineers, and Labour Code compliant workforce structures.",
    challenges: [
      {
        title: "Tier-2 Plant & Corridor Leadership Gaps",
        detail: "Attracting proven plant heads and automation specialists outside metro hubs requires targeted mapping.",
      },
      {
        title: "Embedded & Industrial Tech Convergence",
        detail: "EV and Industry 4.0 programs blend mechanical systems with embedded software and IoT telemetry.",
      },
      {
        title: "OSH Code & Contract Parity Readiness",
        detail: "Evolving 2025–2026 Indian Labour Codes tighten principal-employer accountability for specialist contract roles.",
      },
    ],
    rolesWeSupport: [
      "Plant Operations & Manufacturing Directors",
      "Embedded Firmware & Mechatronics Engineers",
      "Industrial Automation & Quality Assurance Leads",
      "Supply Chain, Procurement & Planning Heads",
      "R&D and CAD/CAE Engineering Specialists",
      "EHS, Plant HR & Statutory Compliance Managers",
    ],
    applicableServices: [
      { slug: "talent-acquisition", label: "Talent Acquisition & Executive Search" },
      { slug: "specialized-staffing", label: "Specialized Contract Staffing" },
      { slug: "hr-advisory", label: "Workforce & HR Operations Advisory" },
    ],
    faqs: [
      {
        q: "Do you recruit technical and plant leaders outside metro cities?",
        a: "Yes. We conduct structured market mapping across both metro R&D hubs and Tier-2 industrial, EV, and manufacturing corridors.",
      },
      {
        q: "How do you address 2026 Indian Labour Code compliance for contract specialists?",
        a: "Our advisory and specialist staffing frameworks align engagement terms and statutory documentation with OSH and wage compliance requirements.",
      },
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustryVertical | undefined {
  return INDUSTRY_VERTICALS.find((i) => i.slug === slug);
}
