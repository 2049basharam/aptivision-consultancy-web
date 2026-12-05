import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, MessageSquare, ArrowRight, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ConsultationWizard } from "@/components/forms/ConsultationWizard";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Consultation Request",
  description:
    "Get in touch with Aptivision Consultancy to discuss permanent hiring, GCC recruitment, Project RPO, or contract staffing mandates.",
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string; industry?: string; tech?: string }>;
}) {
  const params = await searchParams;
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: `${siteConfig.siteUrl}/contact`,
    name: "Contact Aptivision Consultancy",
    mainEntity: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: siteConfig.contact.email,
      telephone: siteConfig.contact.phoneDisplay,
      areaServed: ["IN", "US", "GB", "AE", "SG"],
      availableLanguage: ["English"],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <section className="bg-canvas border-b border-hairline">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20 space-y-10">
        <div className="max-w-3xl space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand font-semibold">
            B2B Consultation &amp; Mandate Intake
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-ink leading-[1.14]">
            Start a Conversation With Our Advisory Team
          </h1>
          <p className="text-lg text-ink-secondary leading-relaxed">
            Share your hiring goals, GCC expansion timeline, or specialized contract staffing need. A
            practice lead&mdash;never an automated bot&mdash;will review your brief and respond
            within one business day.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <ConsultationWizard
              initialIntent={params.intent}
              initialIndustry={params.industry}
              initialTech={params.tech}
            />
          </div>

          <aside className="lg:col-span-5 space-y-5">
            <div className="bg-surface border border-hairline rounded-xl p-6 sm:p-7 space-y-5">
              <h2 className="text-base font-semibold text-ink">Direct Business Channels</h2>
              <div className="space-y-4 text-sm text-ink-secondary">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-brand shrink-0 mt-1" />
                  <div>
                    <div className="text-xs font-mono text-ink-muted uppercase">Direct Email</div>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-semibold text-ink hover:text-brand"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-brand shrink-0 mt-1" />
                  <div>
                    <div className="text-xs font-mono text-ink-muted uppercase">Phone</div>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="font-semibold text-ink hover:text-brand"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageSquare className="w-4 h-4 text-brand shrink-0 mt-1" />
                  <div>
                    <div className="text-xs font-mono text-ink-muted uppercase">
                      WhatsApp Business (India / UAE Hours)
                    </div>
                    <a
                      href={siteConfig.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-brand hover:underline"
                    >
                      <span>Message on WhatsApp Business</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-brand shrink-0 mt-1" />
                  <div>
                    <div className="text-xs font-mono text-ink-muted uppercase">
                      Headquarters
                    </div>
                    <div className="font-medium text-ink">{siteConfig.registeredAddress}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-brand shrink-0 mt-1" />
                  <div>
                    <div className="text-xs font-mono text-ink-muted uppercase">Response SLA</div>
                    <div className="font-medium text-ink">{siteConfig.responseSla}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Candidate Guardrail */}
            <div className="bg-surface-tint border border-hairline rounded-xl p-6 space-y-2.5">
              <div className="font-mono text-xs uppercase tracking-[0.08em] text-brand font-semibold">
                Internal Job Applicants
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Applying for an internal role on Aptivision Consultancy&rsquo;s own team? Business
                enquiry forms are monitored solely for client partnerships.
              </p>
              <Link
                href="/careers"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
              >
                <span>View Open Internal Roles</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
    </>
  );
}
