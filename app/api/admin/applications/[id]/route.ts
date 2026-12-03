import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";

import { getDb } from "@/db";
import { adminAuditLogs, jobApplications } from "@/db/schema";
import { getSessionAdmin, verifySameOrigin } from "@/lib/auth";
import { deletePrivateDocument } from "@/lib/storage";

const applicationPatchSchema = z.object({
  status: z.enum(["NEW", "REVIEWING", "SHORTLISTED", "REJECTED", "HIRED"]).optional(),
  internalNotes: z.string().max(4000).optional(),
  action: z.enum(["anonymize"]).optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const admin = await getSessionAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = applicationPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid application update." }, { status: 400 });
  }

  const db = await getDb();
  const [existing] = await db
    .select()
    .from(jobApplications)
    .where(eq(jobApplications.id, id))
    .limit(1);

  if (!existing) {
    return NextResponse.json({ error: "Application not found." }, { status: 404 });
  }

  const now = new Date();

  if (parsed.data.action === "anonymize") {
    if (existing.resumeObjectKey && !existing.anonymizedAt) {
      await deletePrivateDocument(existing.resumeObjectKey);
    }

    await db
      .update(jobApplications)
      .set({
        fullName: "[Anonymized under DPDP]",
        email: `anonymized-${existing.id.slice(0, 8)}@redacted.invalid`,
        phone: "[Redacted]",
        city: "[Redacted]",
        linkedinUrl: null,
        coverNote: null,
        resumeObjectKey: "REDACTED",
        resumeFilename: "REDACTED",
        anonymizedAt: now,
      })
      .where(eq(jobApplications.id, id));

    await db.insert(adminAuditLogs).values({
      id: crypto.randomUUID(),
      actorId: admin.id,
      action: "APPLICATION_ANONYMIZED",
      targetType: "JOB_APPLICATION",
      targetId: id,
      metadataJson: JSON.stringify({ previousStatus: existing.status }),
      createdAt: now,
    });

    return NextResponse.json({ ok: true, id, anonymized: true });
  }

  await db
    .update(jobApplications)
    .set({
      ...(parsed.data.status !== undefined ? { status: parsed.data.status } : {}),
      ...(parsed.data.internalNotes !== undefined
        ? { internalNotes: parsed.data.internalNotes }
        : {}),
    })
    .where(eq(jobApplications.id, id));

  await db.insert(adminAuditLogs).values({
    id: crypto.randomUUID(),
    actorId: admin.id,
    action: "APPLICATION_UPDATED",
    targetType: "JOB_APPLICATION",
    targetId: id,
    metadataJson: JSON.stringify({
      status: parsed.data.status ?? existing.status,
    }),
    createdAt: now,
  });

  return NextResponse.json({ ok: true, id });
}
