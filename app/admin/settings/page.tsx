import { desc } from "drizzle-orm";
import { redirect } from "next/navigation";

import {
  AdminSettingsClient,
  type TeamAdminRow,
} from "@/components/admin/AdminSettingsClient";
import { getDb } from "@/db";
import { adminUsers } from "@/db/schema";
import { getSessionAdmin } from "@/lib/auth";

export default async function AdminSettingsPage() {
  const admin = await getSessionAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const canManageUsers = admin.role === "SUPER_ADMIN";
  let initialUsers: TeamAdminRow[] = [];

  if (canManageUsers) {
    const db = await getDb();
    const rows = await db
      .select({
        id: adminUsers.id,
        email: adminUsers.email,
        name: adminUsers.name,
        role: adminUsers.role,
        isActive: adminUsers.isActive,
        lastLoginAt: adminUsers.lastLoginAt,
        createdAt: adminUsers.createdAt,
      })
      .from(adminUsers)
      .orderBy(desc(adminUsers.createdAt));

    initialUsers = rows.map((row) => ({
      id: row.id,
      email: row.email,
      name: row.name,
      role: row.role,
      isActive: row.isActive,
      lastLoginAt: row.lastLoginAt
        ? new Date(row.lastLoginAt).toISOString()
        : null,
      createdAt: new Date(row.createdAt).toISOString(),
    }));
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand font-semibold">
          Governance &amp; Security
        </p>
        <h1 className="mt-1 font-editorial text-3xl font-semibold text-ink">
          Admin Console Settings
        </h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Rotate credentials and govern authorized recruiter and administrator access.
        </p>
      </div>

      <AdminSettingsClient
        currentAdminId={admin.id}
        currentAdminEmail={admin.email}
        canManageUsers={canManageUsers}
        initialUsers={initialUsers}
      />
    </div>
  );
}
