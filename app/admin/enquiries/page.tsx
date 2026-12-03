import { desc } from "drizzle-orm";
import { redirect } from "next/navigation";

import { EnquiriesTable } from "@/components/admin/EnquiriesTable";
import { getDb } from "@/db";
import { businessEnquiries } from "@/db/schema";
import { getSessionAdmin } from "@/lib/auth";

export default async function AdminEnquiriesPage() {
  const admin = await getSessionAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const db = await getDb();
  const rows = await db
    .select()
    .from(businessEnquiries)
    .orderBy(desc(businessEnquiries.createdAt));

  const serialized = rows.map((row) => ({
    id: row.id,
    serviceIntent: row.serviceIntent,
    geography: row.geography,
    fullName: row.fullName,
    workEmail: row.workEmail,
    isCorporateEmail: row.isCorporateEmail,
    companyName: row.companyName,
    jobTitle: row.jobTitle,
    phone: row.phone,
    projectScope: row.projectScope,
    hasAttachment: Boolean(row.attachmentObjectKey),
    attachmentFilename: row.attachmentFilename,
    emailDispatchedAt: row.emailDispatchedAt
      ? new Date(row.emailDispatchedAt).toISOString()
      : null,
    status: row.status,
    createdAt: new Date(row.createdAt).toISOString(),
  }));

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand font-semibold">
          B2B Lead Pipeline
        </p>
        <h1 className="mt-1 font-editorial text-3xl font-semibold text-ink">
          Client Consultation Enquiries
        </h1>
        <p className="mt-1 text-sm text-ink-secondary">
          All employer enquiries submitted through /contact are persisted here
          with corporate-domain qualification and attached RFP/JD briefs.
        </p>
      </div>

      <EnquiriesTable enquiries={serialized} />
    </div>
  );
}
