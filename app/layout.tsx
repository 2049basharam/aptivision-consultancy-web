import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Aptivision Consultancy | HR Advisory & Talent Acquisition",
    template: "%s | Aptivision Consultancy",
  },
  description:
    "Integrated HR consulting, specialist recruitment, RPO, and compliant contract staffing for Indian enterprises and Global Capability Centers.",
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
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: "Aptivision Consultancy | HR Advisory & Talent Acquisition",
    description:
      "Integrated HR consulting, specialist recruitment, RPO, and compliant contract staffing for Indian enterprises and Global Capability Centers.",
    images: [
      {
        url: "/brand/aptivision-og.png",
        width: 1200,
        height: 630,
        alt: "Aptivision Consultancy — HR Advisory & Talent Acquisition",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aptivision Consultancy | HR Advisory & Talent Acquisition",
    description:
      "Integrated HR consulting, specialist recruitment, RPO, and compliant contract staffing for Indian enterprises and Global Capability Centers.",
    images: ["/brand/aptivision-og.png"],
  },
};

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
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.phoneDisplay,
        founder: {
          "@type": "Person",
          name: siteConfig.contact.founderName,
          jobTitle: siteConfig.contact.founderTitle,
          sameAs: siteConfig.contact.founderLinkedIn,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          addressCountry: "IN",
        },
        areaServed: ["IN", "US", "GB", "AE", "SG"],
        sameAs: [siteConfig.contact.companyLinkedIn],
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
