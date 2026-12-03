"use client";

import { ExternalLink, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { AdminLogoutButton } from "./AdminLogoutButton";

interface AdminNavBarProps {
  adminName: string;
  adminRole: string;
  newEnquiriesCount: number;
  newApplicationsCount: number;
}

export function AdminNavBar({
  adminName,
  adminRole,
  newEnquiriesCount,
  newApplicationsCount,
}: AdminNavBarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    {
      href: "/admin",
      label: "Overview",
      active: pathname === "/admin",
      badge: 0,
    },
    {
      href: "/admin/careers",
      label: "Internal Careers",
      active: pathname.startsWith("/admin/careers"),
      badge: 0,
    },
    {
      href: "/admin/applications",
      label: "Applications",
      active: pathname.startsWith("/admin/applications"),
      badge: newApplicationsCount,
    },
    {
      href: "/admin/enquiries",
      label: "Client Enquiries",
      active: pathname.startsWith("/admin/enquiries"),
      badge: newEnquiriesCount,
    },
    {
      href: "/admin/settings",
      label: "Settings",
      active: pathname.startsWith("/admin/settings"),
      badge: 0,
    },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-hairline bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link href="/admin" className="flex items-center gap-2.5 shrink-0">
            <BrandLogo />
            <span className="hidden sm:inline-flex rounded-md border border-hairline bg-surface-tint px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand">
              Console
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Admin navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  item.active
                    ? "bg-surface-tint text-brand font-semibold"
                    : "text-ink-secondary hover:bg-canvas hover:text-ink"
                }`}
              >
                <span>{item.label}</span>
                {item.badge > 0 ? (
                  <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-brand px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-ink-muted hover:text-brand transition-colors"
          >
            <span>Public Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <div className="h-4 w-px bg-hairline" aria-hidden="true" />
          <span className="text-xs text-ink-secondary">
            <strong className="font-semibold text-ink">{adminName}</strong>{" "}
            <span className="font-mono text-[11px] text-ink-muted">({adminRole})</span>
          </span>
          <AdminLogoutButton />
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close admin menu" : "Open admin menu"}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-white text-ink"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="md:hidden border-t border-hairline bg-white px-4 py-4 space-y-3">
          <div className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium ${
                  item.active
                    ? "bg-surface-tint text-brand font-semibold"
                    : "text-ink-secondary hover:bg-canvas"
                }`}
              >
                <span>{item.label}</span>
                {item.badge > 0 ? (
                  <span className="rounded-full bg-brand px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-hairline pt-3">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-brand"
            >
              <span>View Public Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <AdminLogoutButton />
          </div>
        </div>
      ) : null}
    </header>
  );
}
