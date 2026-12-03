import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import { getDb } from "@/db";
import { adminAuditLogs, businessEnquiries } from "@/db/schema";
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
  const [enquiry] = await db
    .select()
    .from(businessEnquiries)
    .where(eq(businessEnquiries.id, id))
    .limit(1);

  if (!enquiry || !enquiry.attachmentObjectKey) {
    return NextResponse.json(
      { error: "No attachment exists for this enquiry." },
      { status: 404 }
    );
  }

  const file = await readPrivateDocument(enquiry.attachmentObjectKey);
  if (!file) {
    return NextResponse.json(
      { error: "Stored brief file not found." },
      { status: 404 }
    );
  }

  await db.insert(adminAuditLogs).values({
    id: crypto.randomUUID(),
    actorId: admin.id,
    action: "ENQUIRY_ATTACHMENT_DOWNLOADED",
    targetType: "BUSINESS_ENQUIRY",
    targetId: id,
    metadataJson: JSON.stringify({
      filename: enquiry.attachmentFilename || "attachment",
    }),
    createdAt: new Date(),
  });

  const safeFilename = (enquiry.attachmentFilename || "brief.pdf").replace(
    /[^a-zA-Z0-9._-]/g,
    "_"
  );
  const ext = safeFilename.toLowerCase().endsWith(".docx")
    ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    : "application/pdf";

  return new NextResponse(Buffer.from(file.bytes), {
    status: 200,
    headers: {
      "Content-Type": file.contentType || ext,
      "Content-Disposition": `attachment; filename="${safeFilename}"`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
