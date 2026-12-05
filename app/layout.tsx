import type { Metadata } from "next";
import { headers } from "next/headers";
import { siteConfig } from "@/config/site";
import "./globals.css";

async function resolveMetadataBaseOrigin(): Promise<string> {
  try {
    const reqHeaders = await headers();
    const rawHost = (
      reqHeaders.get("x-forwarded-host") ||
      reqHeaders.get("host") ||
      ""
    )
      .split(",")[0]
      .trim()
      .toLowerCase()
      .replace(/:\d+$/, "");

    if (rawHost.endsWith(".workers.dev")) {
      return `https://${rawHost}`;
    }
    if (
      rawHost === "aptivisionconsultancy.com" ||
      rawHost === "www.aptivisionconsultancy.com"
    ) {
      return `https://${rawHost}`;
    }
  } catch {
    // Fallback during static analysis/build without request headers
  }
  return siteConfig.siteUrl;
}

export async function generateMetadata(): Promise<Metadata> {
  const origin = await resolveMetadataBaseOrigin();

  return {
    metadataBase: new URL(origin),
    title: {
      default: "Aptivision Consultancy | Talent Acquisition, RPO & Niche Tech Staffing",
      template: "%s | Aptivision Consultancy",
    },
    description:
      "Specialist talent acquisition, executive search, Project RPO, GCC hiring, and compliant contract staffing for Indian enterprises and Global Capability Centers.",
    icons: {
      icon: "/brand/aptivision-icon.svg",
      apple: "/brand/aptivision-consultancy-logo.png",
    },
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: "/",
      siteName: siteConfig.name,
      title: "Aptivision Consultancy | Talent Acquisition, RPO & Niche Tech Staffing",
      description:
        "Specialist talent acquisition, executive search, Project RPO, GCC hiring, and compliant contract staffing for Indian enterprises and Global Capability Centers.",
      images: [
        {
          url: "/brand/aptivision-og.png",
          type: "image/png",
          width: 1200,
          height: 630,
          alt: "Aptivision Consultancy — Talent Acquisition, RPO & Niche Tech Staffing",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Aptivision Consultancy | Talent Acquisition, RPO & Niche Tech Staffing",
      description:
        "Specialist talent acquisition, executive search, Project RPO, GCC hiring, and compliant contract staffing for Indian enterprises and Global Capability Centers.",
      images: ["/brand/aptivision-og.png"],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": `${siteConfig.siteUrl}/#organization`,
        name: siteConfig.name,
        legalName: siteConfig.legalEntityName,
        url: siteConfig.siteUrl,
        logo: `${siteConfig.siteUrl}/brand/aptivision-consultancy-logo.png`,
        image: `${siteConfig.siteUrl}/brand/aptivision-og.png`,
        description:
          "Independent talent acquisition, executive search, Project RPO, GCC hiring, and specialized contract staffing firm headquartered in Hyderabad, India.",
        disambiguatingDescription:
          "Aptivision Consultancy is an independent talent acquisition, executive search, RPO, and specialized staffing firm founded by Rakshith Patalay, operating separately from software, VMS, and SaaS technology companies.",
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.phoneDisplay,
        founder: {
          "@type": "Person",
          name: siteConfig.contact.founderName,
          jobTitle: siteConfig.contact.founderTitle,
          sameAs: siteConfig.contact.founderLinkedIn,
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: siteConfig.contact.phoneDisplay,
          email: siteConfig.contact.email,
          areaServed: ["IN", "US", "GB", "AE", "SG"],
          availableLanguage: ["English"],
        },
        knowsAbout: [
          "Talent Acquisition",
          "Executive Search",
          "Recruitment Process Outsourcing (RPO)",
          "Global Capability Center (GCC) Hiring",
          "Specialized Contract Staffing",
          "DPDP Act Candidate Data Protection",
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          addressCountry: "IN",
        },
        areaServed: ["IN", "US", "GB", "AE", "SG"],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.siteUrl}/#website`,
        url: siteConfig.siteUrl,
        name: siteConfig.name,
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Source+Serif+4:wght@500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-canvas text-ink font-sans flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
