import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "./BrandLogo";

export function SiteFooter() {
  return (
    <footer className="bg-plum-ink text-slate-200 border-t border-slate-800/80 mt-auto">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: Brand & Contact */}
          <div className="space-y-4">
            <Link href="/" aria-label="Aptivision Consultancy">
              <BrandLogo inverted />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed">
              An integrated HR consulting, talent acquisition, and specialist workforce partner
              helping Indian enterprises and Global Capability Centers build high-performing teams.
            </p>
            <div className="space-y-2 pt-1 text-xs text-slate-300 font-mono">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-accent shrink-0 mt-0.5" />
                <span>{siteConfig.registeredAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-accent shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-brand-accent shrink-0" />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={siteConfig.contact.companyLinkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-brand-accent hover:text-white transition-colors"
                >
                  <span>LinkedIn Company Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Services & Methodology */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-accent">
              Practices &amp; Methodology
            </div>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/services/talent-acquisition" className="hover:text-white transition-colors">
                  Talent Acquisition &amp; Executive Search
                </Link>
              </li>
              <li>
                <Link href="/services/rpo-gcc-hiring" className="hover:text-white transition-colors">
                  RPO &amp; GCC Hiring Solutions
                </Link>
              </li>
              <li>
                <Link href="/services/specialized-staffing" className="hover:text-white transition-colors">
                  Specialized Contract Staffing
                </Link>
              </li>
              <li>
                <Link href="/services/hr-advisory" className="hover:text-white transition-colors">
                  Workforce &amp; HR Operations Advisory
                </Link>
              </li>
              <li>
                <Link href="/approach" className="hover:text-white transition-colors">
                  Skill-Based Delivery Approach
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-brand-accent hover:text-white font-medium transition-colors">
                  All Practices &amp; Niche IT Stacks &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Industries */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-accent">
              Industries Served
            </div>
            <ul className="grid grid-cols-1 gap-2 text-sm text-slate-300">
              <li>
                <Link href="/industries/technology-saas" className="hover:text-white transition-colors">
                  Technology &amp; SaaS
                </Link>
              </li>
              <li>
                <Link href="/industries/bfsi-fintech" className="hover:text-white transition-colors">
                  BFSI &amp; FinTech
                </Link>
              </li>
              <li>
                <Link href="/industries/ecommerce-digital-retail" className="hover:text-white transition-colors">
                  E-Commerce &amp; Digital Retail
                </Link>
              </li>
              <li>
                <Link href="/industries/telecom-connectivity" className="hover:text-white transition-colors">
                  Telecom &amp; Network Infra
                </Link>
              </li>
              <li>
                <Link href="/industries/scm-logistics" className="hover:text-white transition-colors">
                  SCM &amp; Logistics
                </Link>
              </li>
              <li>
                <Link href="/industries/infrastructure-projects" className="hover:text-white transition-colors">
                  Infrastructure &amp; Capital Projects
                </Link>
              </li>
              <li>
                <Link href="/industries/healthcare-life-sciences" className="hover:text-white transition-colors">
                  Healthcare &amp; Life Sciences
                </Link>
              </li>
              <li>
                <Link href="/industries/engineering-manufacturing" className="hover:text-white transition-colors">
                  Industrial &amp; Manufacturing
                </Link>
              </li>
              <li>
                <Link href="/industries/global-capability-centers" className="text-brand-accent hover:text-white font-medium transition-colors">
                  Global Capability Centers (GCCs) &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Company & Internal Careers */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-accent">
              Company &amp; Careers
            </div>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Aptivision Consultancy
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-white transition-colors">
                  Workforce Insights &amp; Briefings
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-white transition-colors">
                  Careers at Aptivision (Internal Roles)
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Request Consultation
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/recruitment-fraud-alert"
                  className="text-amber-300 hover:text-amber-200 transition-colors"
                >
                  Recruitment Fraud Alert
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Statutory Compliance Strip */}
        <div className="mt-12 pt-8 border-t border-white/15 space-y-4 text-xs text-slate-400">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div>
              <span className="text-slate-200 font-medium">{siteConfig.legalEntityName}</span>
              {siteConfig.cin ? (
                <>
                  <span className="mx-2">&bull;</span>
                  <span className="font-mono">{siteConfig.cin}</span>
                </>
              ) : null}
              <span className="mx-2">&bull;</span>
              <span>Grievance Officer: {siteConfig.contact.grievanceEmail}</span>
            </div>
            <div>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/legal/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/legal/terms-of-use" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
            <Link href="/legal/data-protection-dpdp" className="hover:text-white transition-colors">
              DPDP Data Protection &amp; Rights
            </Link>
            <Link href="/legal/recruitment-fraud-alert" className="hover:text-white transition-colors">
              Anti-Recruitment-Scam Advisory
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
