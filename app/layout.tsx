import type { Metadata } from "next";
import { Source_Serif_4, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-source-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Aptivision Consultancy | HR Advisory & Talent Acquisition",
    template: "%s | Aptivision Consultancy",
  },
  description:
    "Integrated HR consulting, specialist recruitment, RPO, and compliant contract staffing for Indian enterprises and Global Capability Centers.",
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
        url: "/brand/aptivision-consultancy-logo.png",
        width: 1600,
        height: 1600,
        alt: "Aptivision Consultancy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aptivision Consultancy | HR Advisory & Talent Acquisition",
    description:
      "Integrated HR consulting, specialist recruitment, RPO, and compliant contract staffing for Indian enterprises and Global Capability Centers.",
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
    <html
      lang="en"
      className={`${sourceSerif.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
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
