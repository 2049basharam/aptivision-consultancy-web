export const siteConfig = {
  name: "Aptivision Consultancy",
  shortName: "Aptivision",
  legalEntityName:
    process.env.NEXT_PUBLIC_LEGAL_ENTITY_NAME ||
    "Aptivision Technologies Private Limited",
  cin:
    process.env.NEXT_PUBLIC_COMPANY_CIN ||
    "CIN Pending Public Disclosure (Update Before Cutover)",
  registeredAddress:
    process.env.NEXT_PUBLIC_REGISTERED_ADDRESS ||
    "Hyderabad, Telangana, India",
  domain: "www.aptivisionconsultancy.com",
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.aptivisionconsultancy.com"
  ).replace(/\/+$/, ""),
  contact: {
    founderName: "Rakshith Patalay",
    founderTitle: "Founder & Chief Executive Officer",
    email: "Rakshith@aptivisiontechnologies.com",
    consultEmail: "consult@aptivisionconsultancy.com",
    careersEmail: "careers@aptivisionconsultancy.com",
    grievanceEmail: "grievance@aptivisionconsultancy.com",
    phoneDisplay: "+91-8143206723",
    phoneHref: "tel:+918143206723",
    whatsappHref:
      "https://wa.me/918143206723?text=Hello%20Aptivision%20Consultancy%2C%20I%20would%20like%20to%20discuss%20a%20hiring%20or%20HR%20advisory%20requirement.",
    founderLinkedIn: "https://www.linkedin.com/in/rakshith-p-a21798225/",
    companyLinkedIn: "https://www.linkedin.com/company/aptivision-technologies",
    bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",
  },
  dpdpNoticeVersion: "2026-12-v1",
  responseSla: "Within 1 Business Day (IST & US/UK Overlap Windows)",
} as const;
