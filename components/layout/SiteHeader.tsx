"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";

const SERVICES_MENU = [
  {
    href: "/services/talent-acquisition",
    title: "Talent Acquisition & Executive Search",
    desc: "Calibrated permanent and leadership shortlists.",
  },
  {
    href: "/services/rpo-gcc-hiring",
    title: "RPO & GCC Hiring Solutions",
    desc: "Dedicated recruitment pods and GCC ramp-up governance.",
  },
  {
    href: "/services/specialized-staffing",
    title: "Specialized Contract Staffing",
    desc: "Compliant IT, engineering, and functional specialists.",
  },
  {
    href: "/services/hr-advisory",
    title: "Workforce & HR Operations Advisory",
    desc: "Org architecture, pay mapping, and 2026 Labour Code readiness.",
  },
];

const INDUSTRIES_MENU = [
  {
    href: "/industries/technology-saas",
    title: "Technology & SaaS",
    desc: "Product, cloud, ERP, data, and AI leaders.",
  },
  {
    href: "/industries/bfsi-fintech",
    title: "BFSI & FinTech",
    desc: "Compliance-ready risk, core tech & ops hiring.",
  },
  {
    href: "/industries/ecommerce-digital-retail",
    title: "E-Commerce & Retail",
    desc: "Scale checkout, RecSys AI & omnichannel ops.",
  },
  {
    href: "/industries/telecom-connectivity",
    title: "Telecom & Connectivity",
    desc: "5G core, OSS/BSS & Contact Centre IVR.",
  },
  {
    href: "/industries/scm-logistics",
    title: "SCM & Logistics",
    desc: "SAP/Oracle SCM, fleet AI & network heads.",
  },
  {
    href: "/industries/infrastructure-projects",
    title: "Infrastructure & EPC",
    desc: "Data-center MEP, project controls & energy.",
  },
  {
    href: "/industries/healthcare-life-sciences",
    title: "Healthcare & Life Sciences",
    desc: "Pharma GCCs, clinical data & med-tech AI.",
  },
  {
    href: "/industries/engineering-manufacturing",
    title: "Industrial & Manufacturing",
    desc: "Plant ops, EV, automation & Industry 4.0.",
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<"services" | "industries" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-canvas/95 backdrop-blur-md border-b border-hairline">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0" aria-label="Aptivision Consultancy Home">
          <BrandLogo />
        </Link>

        {/* Desktop 6-Item Navigation */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7" aria-label="Primary">
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("services")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === "services" ? null : "services"))
              }
              aria-expanded={openDropdown === "services"}
              className={`inline-flex items-center gap-1 text-sm font-medium py-2 transition-colors cursor-pointer ${
                pathname.startsWith("/services")
                  ? "text-brand font-semibold"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              <span>Services</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {openDropdown === "services" && (
              <div className="absolute left-0 top-full pt-2 w-[440px]">
                <div className="bg-surface border border-hairline rounded-lg shadow-lg p-3 space-y-1">
                  {SERVICES_MENU.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-md px-3 py-2.5 hover:bg-surface-tint transition-colors"
                    >
                      <div className="text-sm font-semibold text-ink">{item.title}</div>
                      <div className="text-xs text-ink-secondary mt-0.5">{item.desc}</div>
                    </Link>
                  ))}
                  <div className="pt-2 mt-1 border-t border-hairline">
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-brand hover:underline"
                    >
                      <span>View All Services &amp; Engagement Matrix</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("industries")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === "industries" ? null : "industries"))
              }
              aria-expanded={openDropdown === "industries"}
              className={`inline-flex items-center gap-1 text-sm font-medium py-2 transition-colors cursor-pointer ${
                pathname.startsWith("/industries")
                  ? "text-brand font-semibold"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              <span>Industries</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {openDropdown === "industries" && (
              <div className="absolute left-0 top-full pt-2 w-[600px]">
                <div className="bg-surface border border-hairline rounded-lg shadow-lg p-3">
                  <div className="grid grid-cols-2 gap-1">
                    {INDUSTRIES_MENU.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block rounded-md px-3 py-2 hover:bg-surface-tint transition-colors"
                      >
                        <div className="text-sm font-semibold text-ink">{item.title}</div>
                        <div className="text-xs text-ink-secondary mt-0.5">{item.desc}</div>
                      </Link>
                    ))}
                  </div>
                  <div className="pt-2 mt-2 border-t border-hairline flex items-center justify-between">
                    <Link
                      href="/industries"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-brand hover:underline"
                    >
                      <span>All Industries Overview</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/industries/global-capability-centers"
                      className="px-3 py-1.5 text-xs font-medium text-ink-secondary hover:text-brand"
                    >
                      GCC Hub Practice &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/approach"
            className={`text-sm font-medium py-2 transition-colors ${
              pathname === "/approach"
                ? "text-brand font-semibold"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            Approach
          </Link>
          <Link
            href="/insights"
            className={`text-sm font-medium py-2 transition-colors ${
              pathname.startsWith("/insights")
                ? "text-brand font-semibold"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            Insights
          </Link>
          <Link
            href="/about"
            className={`text-sm font-medium py-2 transition-colors ${
              pathname === "/about"
                ? "text-brand font-semibold"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            About
          </Link>
          <Link
            href="/careers"
            className={`text-sm font-medium py-2 transition-colors ${
              pathname.startsWith("/careers")
                ? "text-brand font-semibold"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            Careers
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-brand hover:bg-brand-hover text-white text-sm font-semibold px-4 py-2.5 transition-colors"
          >
            Request Consultation
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-hairline bg-surface text-ink"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-surface border-t border-hairline px-5 py-5 space-y-4 max-h-[82vh] overflow-y-auto">
          <div className="space-y-1">
            <Link
              href="/services"
              className="block py-2.5 text-base font-semibold text-ink border-b border-hairline"
            >
              Services Overview
            </Link>
            <div className="pl-3 space-y-1 py-1">
              {SERVICES_MENU.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="block py-2 text-sm text-ink-secondary hover:text-brand"
                >
                  {s.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <Link
              href="/industries"
              className="block py-2.5 text-base font-semibold text-ink border-b border-hairline"
            >
              Industries
            </Link>
            <div className="pl-3 space-y-1 py-1">
              {INDUSTRIES_MENU.map((ind) => (
                <Link
                  key={ind.href}
                  href={ind.href}
                  className="block py-2 text-sm text-ink-secondary hover:text-brand"
                >
                  {ind.title}
                </Link>
              ))}
            </div>
          </div>

          <Link href="/approach" className="block py-2.5 text-base font-semibold text-ink">
            Our Approach
          </Link>
          <Link href="/insights" className="block py-2.5 text-base font-semibold text-ink">
            Insights
          </Link>
          <Link href="/about" className="block py-2.5 text-base font-semibold text-ink">
            About Aptivision
          </Link>
          <Link href="/careers" className="block py-2.5 text-sm font-medium text-ink-secondary">
            Internal Careers at Aptivision
          </Link>

          <Link
            href="/contact"
            className="w-full inline-flex items-center justify-center rounded-lg bg-brand hover:bg-brand-hover text-white text-base font-semibold px-4 py-3 mt-2 transition-colors"
          >
            Request Consultation
          </Link>
        </div>
      )}
      <ScrollProgressBar />
    </header>
  );
}
