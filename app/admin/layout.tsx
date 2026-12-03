import { eq, sql } from "drizzle-orm";
import type { Metadata } from "next";
import { AdminNavBar } from "@/components/admin/AdminNavBar";
import { getDb } from "@/db";
import { businessEnquiries, jobApplications } from "@/db/schema";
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

  let newEnquiriesCount = 0;
  let newApplicationsCount = 0;

  if (admin) {
    try {
      const db = await getDb();
      const [enq] = await db
        .select({ count: sql<number>`count(*)` })
        .from(businessEnquiries)
        .where(eq(businessEnquiries.status, "NEW"));
      const [app] = await db
        .select({ count: sql<number>`count(*)` })
        .from(jobApplications)
        .where(eq(jobApplications.status, "NEW"));
      newEnquiriesCount = Number(enq?.count ?? 0);
      newApplicationsCount = Number(app?.count ?? 0);
    } catch {
      // ignore fallback badge errors
    }
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {admin ? (
        <AdminNavBar
          adminName={admin.name}
          adminRole={admin.role}
          newEnquiriesCount={newEnquiriesCount}
          newApplicationsCount={newApplicationsCount}
        />
      ) : null}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
