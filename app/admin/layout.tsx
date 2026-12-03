import type { Metadata } from "next";
import Link from "next/link";
import { AdminLogoutButton } from "@/components/admin/AdminLogoutButton";
import { getSessionAdmin } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Admin Console | Aptivision Consultancy",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await getSessionAdmin();

  return (
    <div className="min-h-screen bg-[#FAF9FC] text-[#140B24]">
      {admin ? (
        <header className="border-b border-[#E7E2F0] bg-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/admin"
                className="text-sm font-semibold tracking-tight text-[#160A2E]"
              >
                Aptivision Admin
              </Link>
              <nav className="flex flex-wrap items-center gap-4 text-sm font-medium text-[#5A516D]">
                <Link
                  href="/admin"
                  className="transition-colors hover:text-[#4A0FA6]"
                >
                  Overview
                </Link>
                <Link
                  href="/admin/careers"
                  className="transition-colors hover:text-[#4A0FA6]"
                >
                  Internal Careers
                </Link>
                <Link
                  href="/admin/enquiries"
                  className="transition-colors hover:text-[#4A0FA6]"
                >
                  Client Enquiries
                </Link>
                <Link
                  href="/"
                  className="text-xs text-[#736A86] underline-offset-4 hover:underline"
                >
                  Public Site
                </Link>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden text-xs text-[#5A516D] sm:inline">
                {admin.name} ({admin.role})
              </span>
              <AdminLogoutButton />
            </div>
          </div>
        </header>
      ) : null}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
