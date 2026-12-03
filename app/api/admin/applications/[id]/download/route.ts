import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import { getDb } from "@/db";
import { adminAuditLogs, jobApplications } from "@/db/schema";
import { getSessionAdmin } from "@/lib/auth";
import { readPrivateDocument } from "@/lib/storage";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getSessionAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const db = await getDb();
  const [application] = await db
    .select()
    .from(jobApplications)
    .where(eq(jobApplications.id, id))
    .limit(1);

  if (!application || application.anonymizedAt || application.resumeObjectKey === "REDACTED") {
    return NextResponse.json(
      { error: "Resume file is unavailable or has been anonymized." },
      { status: 404 }
    );
  }

  const file = await readPrivateDocument(application.resumeObjectKey);
  if (!file) {
    return NextResponse.json({ error: "Stored resume file not found." }, { status: 404 });
  }

  await db.insert(adminAuditLogs).values({
    id: crypto.randomUUID(),
    actorId: admin.id,
    action: "RESUME_DOWNLOADED",
    targetType: "JOB_APPLICATION",
    targetId: id,
    metadataJson: JSON.stringify({ filename: application.resumeFilename }),
    createdAt: new Date(),
  });

  const safeFilename = application.resumeFilename.replace(/[^a-zA-Z0-9._-]/g, "_");
  return new NextResponse(Buffer.from(file.bytes), {
    status: 200,
    headers: {
      "Content-Type": application.resumeMime || file.contentType || "application/octet-stream",
      "Content-Disposition": `attachment; filename="${safeFilename}"`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
