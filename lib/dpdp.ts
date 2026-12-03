import { and, eq, isNull, lt } from "drizzle-orm";

import type { AppDb } from "@/db";
import { adminAuditLogs, jobApplications } from "@/db/schema";
import { deletePrivateDocument } from "@/lib/storage";

export async function purgeExpiredApplications(
  db: AppDb,
  actorId: string,
  now: Date = new Date()
): Promise<{ purgedCount: number; purgedIds: string[] }> {
  const expired = await db
    .select({
      id: jobApplications.id,
      resumeObjectKey: jobApplications.resumeObjectKey,
    })
    .from(jobApplications)
    .where(
      and(
        isNull(jobApplications.anonymizedAt),
        lt(jobApplications.retentionExpiresAt, now)
      )
    );

  if (expired.length === 0) {
    return { purgedCount: 0, purgedIds: [] };
  }

  const purgedIds: string[] = [];
  for (const row of expired) {
    if (row.resumeObjectKey && row.resumeObjectKey !== "REDACTED") {
      await deletePrivateDocument(row.resumeObjectKey);
    }

    await db
      .update(jobApplications)
      .set({
        fullName: "[Anonymized under DPDP]",
        email: `anonymized-${row.id.slice(0, 8)}@redacted.invalid`,
        phone: "[Redacted]",
        city: "[Redacted]",
        linkedinUrl: null,
        coverNote: null,
        internalNotes: null,
        resumeObjectKey: "REDACTED",
        resumeFilename: "REDACTED",
        anonymizedAt: now,
      })
      .where(eq(jobApplications.id, row.id));

    purgedIds.push(row.id);
  }

  await db.insert(adminAuditLogs).values({
    id: crypto.randomUUID(),
    actorId,
    action: "DPDP_EXPIRED_PURGED",
    targetType: "JOB_APPLICATION",
    targetId: purgedIds.length === 1 ? purgedIds[0] : "RETENTION_BATCH",
    metadataJson: JSON.stringify({
      purgedCount: purgedIds.length,
      purgedIds,
    }),
    createdAt: now,
  });

  return { purgedCount: purgedIds.length, purgedIds };
}
