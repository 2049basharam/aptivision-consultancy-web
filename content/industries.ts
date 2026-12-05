export interface IndustryVertical {
  slug: string;
  name: string;
  shortName: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  cardBlurb: string;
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
    seoTitle: "GCC Hiring & Workforce Partner",
    seoDescription:
      "Dedicated RPO pods, leadership search, and niche IT hiring for multinational Global Capability Centers scaling across Hyderabad, Bengaluru, and Pune.",
    h1: "Workforce Strategy and Talent Scale for Global Capability Centers",
    cardBlurb: "Dedicated RPO pods, site leaders, and pay benchmarks for scaling hubs.",
    summary:
      "The GCC ecosystem is shifting from support operations to core product, cloud, and AI ownership—demanding faster specialist hiring, realistic hub benchmarking, and structured governance.",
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
      { slug: "rpo-gcc-hiring", label: "RPO & GCC Hiring Solutions" },
      { slug: "specialized-staffing", label: "Specialized Contract Staffing" },
      { slug: "talent-acquisition", label: "Talent Acquisition & Executive Search" },
    ],
    faqs: [
      {
        q: "How does Aptivision support new or expanding Global Capability Centers?",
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
    cardBlurb: "Vetted software, cloud, AI/ML, and product leadership without interview fatigue.",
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
      { slug: "rpo-gcc-hiring", label: "RPO & GCC Hiring Solutions" },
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
    cardBlurb: "Regulated core-tech, risk, payments security, and DPDP-compliant search.",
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
      { slug: "rpo-gcc-hiring", label: "RPO & GCC Hiring Solutions" },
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
    cardBlurb: "Plant heads, EV/embedded engineers, automation leads, and Labour Code readiness.",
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
      { slug: "rpo-gcc-hiring", label: "RPO & GCC Hiring Solutions" },
    ],
    faqs: [
      {
        q: "Do you recruit technical and plant leaders outside metro cities?",
        a: "Yes. We conduct structured market mapping across both metro R&D hubs and Tier-2 industrial, EV, and manufacturing corridors.",
      },
      {
        q: "How do you address statutory compliance for contract specialists?",
        a: "Our specialized contract staffing frameworks align contractor deployment terms and statutory payroll execution with Indian compliance requirements.",
      },
    ],
  },
  {
    slug: "ecommerce-digital-retail",
    name: "E-Commerce & Digital Retail",
    shortName: "E-Commerce",
    seoTitle: "E-Commerce & D2C Talent Acquisition India",
    seoDescription:
      "Specialist technology, product, growth, and supply chain hiring for high-scale marketplaces, quick-commerce, and omnichannel retail platforms.",
    h1: "High-Velocity Talent Acquisition for E-Commerce and Digital Retail",
    cardBlurb: "Distributed commerce engineers, RecSys AI, martech, and marketplace leaders.",
    summary:
      "Peak-season traffic surges, marketplace personalization, and quick-commerce fulfillment demand engineers, catalog data teams, and category leaders who ship reliably under scale.",
    challenges: [
      {
        title: "Peak Traffic & Checkout Latency",
        detail: "Flash-sale resilience requires distributed backend, search relevance, and reliability engineers tested at millions of concurrent sessions.",
      },
      {
        title: "Full-Stack Conversion & Martech Convergence",
        detail: "Modern retail platforms blend headless storefronts, CRM/Salesforce Marketing Cloud workflows, and real-time pricing engines.",
      },
      {
        title: "Category & Marketplace Operations Scale",
        detail: "Expansion across Tier-1 and Tier-2 Indian pin codes requires seasoned category managers, vendor ops leads, and performance marketers.",
      },
    ],
    rolesWeSupport: [
      "Principal Distributed Systems & Checkout Engineers",
      "Search Relevance, Pricing & RecSys ML Engineers",
      "Salesforce Commerce / Order Management Specialists",
      "Growth Product Managers & Conversion Leads",
      "Marketplace Category & D2C Operations Heads",
      "Cloud Infrastructure, SRE & SecOps Specialists",
    ],
    applicableServices: [
      { slug: "talent-acquisition", label: "Talent Acquisition & Executive Search" },
      { slug: "specialized-staffing", label: "Specialized Contract Staffing" },
      { slug: "rpo-gcc-hiring", label: "RPO & GCC Hiring Solutions" },
    ],
    faqs: [
      {
        q: "Do you deploy specialist contractors ahead of festive or seasonal e-commerce peaks?",
        a: "Yes. Through Specialized Contract Staffing, we deploy vetted frontend, backend, QA automation, and SRE contractors through structured turnaround frameworks.",
      },
      {
        q: "Do you support both engineering and commercial marketplace leadership roles?",
        a: "Yes. Our practice spans platform engineering, AI/ML personalization, ERP/order management specialists, and senior D2C category leadership.",
      },
    ],
  },
  {
    slug: "telecom-connectivity",
    name: "Telecom & Network Infrastructure",
    shortName: "Telecom",
    seoTitle: "Telecom, 5G & IVR Contact Centre Hiring India",
    seoDescription:
      "Specialized OSS/BSS, 5G core, cloud networking, and Contact Centre / IVR engineering recruitment for telecom operators and network equipment OEMs.",
    h1: "Specialized Engineering & Contact Centre Hiring for Telecom Leaders",
    cardBlurb: "5G core, OSS/BSS, network reliability, and Contact Centre IVR engineers.",
    summary:
      "Carrier-grade 5G rollouts, cloud-native BSS modernization, and AI-enabled customer contact centres require deep domain specialists who rarely surface through generic job boards.",
    challenges: [
      {
        title: "Scarcity of Cloud-Native OSS/BSS & 5G Engineers",
        detail: "Network virtualization (NFV/SDN) blends telecom protocols with Kubernetes, microservices, and real-time billing platforms.",
      },
      {
        title: "Contact Centre & IVR Modernization",
        detail: "Moving legacy PBX voice stacks toward Genesys Cloud, Amazon Connect, Cisco UCCE, and conversational AI demands niche voice architects.",
      },
      {
        title: "24/7 Network Operations & Reliability",
        detail: "Carrier NOC/SOC continuity requires vetted shift-ready SRE, automation, and ServiceNow ITOM specialists.",
      },
    ],
    rolesWeSupport: [
      "Contact Centre, Genesys, Amazon Connect & IVR Architects",
      "5G Core, RAN & NFV/SDN Cloud Engineers",
      "OSS/BSS, BRM & Telecom Billing Specialists",
      "ServiceNow ITOM / AIOps & NOC Automation Leads",
      "Network Security & Zero-Trust Infrastructure Architects",
      "Enterprise B2B Telecom Solution Directors",
    ],
    applicableServices: [
      { slug: "talent-acquisition", label: "Talent Acquisition & Executive Search" },
      { slug: "specialized-staffing", label: "Specialized Contract Staffing" },
      { slug: "rpo-gcc-hiring", label: "RPO & GCC Hiring Solutions" },
    ],
    faqs: [
      {
        q: "Does Aptivision recruit specialized Contact Centre and IVR engineers?",
        a: "Yes. We maintain a dedicated niche IT bench covering Genesys Cloud CX, Amazon Connect, Cisco UCCE/UCCX, Avaya, SIP routing, and conversational voice AI.",
      },
      {
        q: "Can you support multinational telecom R&D GCCs scaling in India?",
        a: "Yes. Our Project RPO pods source OSS/BSS, cloud-native network, and SRE specialists across Hyderabad, Bengaluru, Pune, and Delhi NCR.",
      },
    ],
  },
  {
    slug: "scm-logistics",
    name: "SCM & Logistics",
    shortName: "SCM & Logistics",
    seoTitle: "Supply Chain & Logistics Hiring India",
    seoDescription:
      "Executive search and enterprise technology hiring (SAP EWM/TM, Oracle SCM, forecasting AI, control tower ops) for logistics and supply chain leaders.",
    h1: "Talent Acquisition for Modern Supply Chain and Logistics Networks",
    cardBlurb: "SAP EWM/TM, Oracle SCM, control tower ops, and routing analytics talent.",
    summary:
      "Omnichannel fulfillment, cold-chain visibility, and ERP-connected control towers require both seasoned supply chain leaders and specialized SAP, Oracle, and routing-AI technologists.",
    challenges: [
      {
        title: "Digital Control Tower & ERP Fragmentation",
        detail: "Integrating WMS/TMS systems with SAP S/4HANA EWM/TM and Oracle Fusion SCM requires hybrid functional-technical talent.",
      },
      {
        title: "Multi-Region Hub Leadership",
        detail: "Pan-India warehousing, port logistics, and middle-mile networks depend on operational leaders who balance cost per shipment with SLA reliability.",
      },
      {
        title: "Real-Time Demand & Route Optimization",
        detail: "Scaling logistics-tech firms need OR/ML engineers who convert telemetry into reliable ETA predictions and fleet utilization gains.",
      },
    ],
    rolesWeSupport: [
      "SAP S/4HANA EWM, TM & IBP Consultants",
      "Oracle Fusion SCM & WMS Cloud Leads",
      "VPs of Supply Chain, S&OP & Control Tower Ops",
      "Network Design, Fleet Analytics & OR/AI Scientists",
      "IoT Telematics & Cloud Platform Engineers",
      "3PL Key Account & Trade Compliance Directors",
    ],
    applicableServices: [
      { slug: "talent-acquisition", label: "Talent Acquisition & Executive Search" },
      { slug: "specialized-staffing", label: "Specialized Contract Staffing" },
      { slug: "rpo-gcc-hiring", label: "RPO & GCC Hiring Solutions" },
    ],
    faqs: [
      {
        q: "Do you hire SAP and Oracle SCM specialists alongside operations heads?",
        a: "Yes. We recruit across both ERP technology stacks (SAP EWM/TM/IBP, Oracle Fusion SCM) and senior physical logistics, S&OP, and procurement leadership.",
      },
      {
        q: "Do you handle blue-collar delivery rider or warehouse floor recruitment?",
        a: "No. We focus strictly on technology, ERP, analytics, corporate operations, and management leadership mandates.",
      },
    ],
  },
  {
    slug: "infrastructure-projects",
    name: "Infrastructure & Capital Projects",
    shortName: "Infrastructure",
    seoTitle: "Infrastructure & EPC Leadership Hiring India",
    seoDescription:
      "Leadership search, enterprise ERP/project-controls talent, and specialized contract staffing for energy, transport, data-center, and EPC infrastructure firms.",
    h1: "Leadership and Technical Talent for Infrastructure and Capital Projects",
    cardBlurb: "Data-center MEP, EPC project controls, clean energy grids, and contract engineering leads.",
    summary:
      "Hyperscale data centers, renewable energy grids, urban mobility, and EPC enterprises depend on disciplined project controls, specialized BIM/digital-twin talent, and compliant contractor frameworks.",
    challenges: [
      {
        title: "Hyperscale Data Center & Energy Transition Scarcity",
        detail: "Rapid expansion of data-center campuses and clean-energy plants has created intense demand for MEP, grid, and project-delivery directors.",
      },
      {
        title: "Project Controls & ERP Governance",
        detail: "Large multi-year EPC portfolios require Primavera, SAP PS/FICO, and Oracle Primavera Cloud specialists for margin protection.",
      },
      {
        title: "Multi-Site Statutory & OSH Compliance",
        detail: "Managing specialist engineering consultants across state jurisdictions demands strict alignment with India's OSH Code and wage rules.",
      },
    ],
    rolesWeSupport: [
      "Project Directors, PMC Heads & Data Center MEP Leads",
      "SAP PS / S/4HANA Finance & Project Controls Architects",
      "BIM, GIS & Digital Twin Engineering Managers",
      "Commercial Contracts, Claims & Procurement Heads",
      "HSE / ESG Governance & Statutory Compliance Leads",
      "Renewable Energy Grid & Substation Engineering Leads",
    ],
    applicableServices: [
      { slug: "talent-acquisition", label: "Talent Acquisition & Executive Search" },
      { slug: "rpo-gcc-hiring", label: "RPO & GCC Hiring Solutions" },
      { slug: "specialized-staffing", label: "Specialized Contract Staffing" },
    ],
    faqs: [
      {
        q: "Can you hire digital-infrastructure and hyperscale data-center engineering leaders?",
        a: "Yes. We support data-center MEP, civil/structural PMC leadership, renewable grid specialists, and enterprise project-controls IT roles.",
      },
      {
        q: "Can you deploy project-controls and engineering contractors across multi-state sites?",
        a: "Yes. Our Specialized Contract Staffing practice onboard and deploys project-controls, QA, and MEP engineering contractors with audited statutory payroll compliance.",
      },
    ],
  },
  {
    slug: "healthcare-life-sciences",
    name: "Healthcare & Life Sciences",
    shortName: "Healthcare",
    seoTitle: "Healthcare & Life Sciences Hiring India",
    seoDescription:
      "Calibrated talent acquisition for digital health, pharma GCCs, clinical data engineering, medical AI, and HIPAA/DPDP-aware healthcare operations.",
    h1: "Talent Acquisition for Healthcare, MedTech, and Life Sciences",
    cardBlurb: "Pharma GCC clinical data engineers, medical AI, and validated IT systems.",
    summary:
      "Global pharma GCCs, hospital networks, and health-tech innovators need engineering, clinical data, ERP, and leadership talent fluent in strict patient-privacy and quality standards.",
    challenges: [
      {
        title: "Healthcare Data Privacy & Regulatory Rigor",
        detail: "Engineering teams building EHR, claims, or clinical analytics platforms must operate with HIPAA, GxP, and India DPDP awareness.",
      },
      {
        title: "Pharma GCC & Bio-Informatics Scale",
        detail: "Hyderabad and Bengaluru life-sciences GCCs compete fiercely for clinical data engineers, Veeva/Salesforce Health Cloud, and AI modeling specialists.",
      },
      {
        title: "Clinical Operations & Enterprise Systems Alignment",
        detail: "Scaling healthcare enterprises need ServiceNow HRSD/ITSM, SAP/Oracle Cloud ERP, and revenue-cycle analytics leaders.",
      },
    ],
    rolesWeSupport: [
      "Healthcare Data Engineering & Bio-Informatics Leads",
      "Applied AI / Medical Imaging & Clinical NLP Scientists",
      "Salesforce Health Cloud, ServiceNow & Cloud Architects",
      "SAP Life Sciences & Validated Systems Specialists",
      "Regulatory Affairs, Quality & Pharmacovigilance Leads",
      "Hospital Ops, Revenue Cycle & Health-Tech Product Heads",
    ],
    applicableServices: [
      { slug: "talent-acquisition", label: "Talent Acquisition & Executive Search" },
      { slug: "rpo-gcc-hiring", label: "RPO & GCC Hiring Solutions" },
      { slug: "specialized-staffing", label: "Specialized Contract Staffing" },
    ],
    faqs: [
      {
        q: "Do you recruit for pharma and life-sciences Global Capability Centers in Hyderabad and Bengaluru?",
        a: "Yes. Hyderabad is a major hub for global pharma and med-tech GCCs, and we support data engineering, validated enterprise IT, and leadership mandates across the corridor.",
      },
      {
        q: "How do you maintain data privacy in healthcare and life-sciences mandates?",
        a: "Every candidate workflow strictly enforces unbundled DPDP Act consent, clear retention windows, and partner-backed verification readiness.",
      },
    ],
  },
];

export const HOMEPAGE_INDUSTRY_SLUGS = [
  "technology-saas",
  "bfsi-fintech",
  "ecommerce-digital-retail",
  "telecom-connectivity",
  "scm-logistics",
  "infrastructure-projects",
  "healthcare-life-sciences",
  "engineering-manufacturing",
] as const;

export function getHomepageIndustries(): IndustryVertical[] {
  return HOMEPAGE_INDUSTRY_SLUGS.map((slug) =>
    INDUSTRY_VERTICALS.find((i) => i.slug === slug)
  ).filter((item): item is IndustryVertical => Boolean(item));
}

export function getIndustryBySlug(slug: string): IndustryVertical | undefined {
  return INDUSTRY_VERTICALS.find((i) => i.slug === slug);
}
