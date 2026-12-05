import React from "react";
import Link from "next/link";
import { ArrowRight, Mail, MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

interface CtaBannerProps {
  headline?: string;
  subcopy?: string;
  primaryHref?: string;
  primaryLabel?: string;
}

export function CtaBanner({
  headline = "Planning critical hires or an India capability build-out?",
  subcopy = "Share your hiring mandate, GCC ramp-up timeline, or HR operations challenge. A practice lead will respond within one business day.",
  primaryHref = "/contact",
  primaryLabel = "Request Consultation",
}: CtaBannerProps) {
  return (
    <section
      id="contact-us"
      className="scroll-mt-20 bg-plum-ink text-white border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand-accent font-semibold">
              Contact Us &bull; {siteConfig.responseSla}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white">
              {headline}
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">{subcopy}</p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
            <Link
              href={primaryHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-accent hover:bg-purple-300 text-plum-ink font-semibold text-sm px-6 py-3.5 transition-colors"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 hover:border-white/50 text-white text-sm font-medium px-5 py-3.5 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-brand-accent" />
              <span>WhatsApp Advisory</span>
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-slate-300">
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="flex items-center gap-2.5 hover:text-white transition-colors break-all"
          >
            <Mail className="w-4 h-4 text-brand-accent shrink-0" />
            <span>{siteConfig.contact.email}</span>
          </a>
          <a
            href={siteConfig.contact.phoneHref}
            className="flex items-center gap-2.5 hover:text-white transition-colors"
          >
            <Phone className="w-4 h-4 text-brand-accent shrink-0" />
            <span>{siteConfig.contact.phoneDisplay}</span>
          </a>
          <div className="font-mono text-xs text-slate-400 flex items-center sm:justify-end">
            {siteConfig.registeredAddress} &bull; Enterprise B2B Desk
          </div>
        </div>
      </div>
    </section>
  );
}
