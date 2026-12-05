import React from "react";
import Link from "next/link";
import { ArrowRight, Mail, MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

interface CtaBannerProps {
  headline?: string;
  subcopy?: string;
  primaryHref?: string;
  primaryLabel?: string;
}

export function CtaBanner({
  headline = "Planning critical hires or a GCC capability build-out?",
  subcopy = "Share your hiring mandate, GCC ramp-up timeline, or specialized contract staffing need. A practice lead will respond within one business day.",
  primaryHref = "/contact",
  primaryLabel = "Request Consultation",
}: CtaBannerProps) {
  return (
    <section
      id="contact-us"
      className="scroll-mt-20 bg-surface-tint border-t border-hairline text-ink"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <ScrollReveal className="space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand font-semibold">
              Contact Us &bull; {siteConfig.responseSla}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-ink">
              {headline}
            </h2>
            <p className="text-ink-secondary text-sm sm:text-base leading-relaxed">{subcopy}</p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Link
              href={primaryHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand hover:bg-brand-hover text-white font-semibold text-sm px-6 py-3.5 transition-colors"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-hairline-strong bg-surface hover:border-brand text-ink text-sm font-semibold px-5 py-3.5 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-brand" />
              <span>WhatsApp Advisory</span>
            </a>
          </div>
        </div>

        <div className="pt-5 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-ink-secondary">
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="flex items-center gap-2 hover:text-brand transition-colors break-all font-medium"
          >
            <Mail className="w-4 h-4 text-brand shrink-0" />
            <span>{siteConfig.contact.email}</span>
          </a>
          <a
            href={siteConfig.contact.phoneHref}
            className="flex items-center gap-2 hover:text-brand transition-colors font-medium"
          >
            <Phone className="w-4 h-4 text-brand shrink-0" />
            <span>{siteConfig.contact.phoneDisplay}</span>
          </a>
          <div className="font-mono text-xs text-ink-muted flex items-center sm:justify-end">
            {siteConfig.registeredAddress} &bull; Enterprise B2B Desk
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
