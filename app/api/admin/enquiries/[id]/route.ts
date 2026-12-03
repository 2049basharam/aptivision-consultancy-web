import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";

import { getDb } from "@/db";
import { adminAuditLogs, businessEnquiries } from "@/db/schema";
import { getSessionAdmin, verifySameOrigin } from "@/lib/auth";

const enquiryPatchSchema = z.object({
  status: z.enum(["NEW", "QUALIFIED", "CONTACTED", "ARCHIVED"]),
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

  const parsed = enquiryPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid status value." }, { status: 400 });
  }

  const db = await getDb();
  const [existing] = await db
    .select()
    .from(businessEnquiries)
    .where(eq(businessEnquiries.id, id))
    .limit(1);

  if (!existing) {
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }

  await db
    .update(businessEnquiries)
    .set({ status: parsed.data.status })
    .where(eq(businessEnquiries.id, id));

  await db.insert(adminAuditLogs).values({
    id: crypto.randomUUID(),
    actorId: admin.id,
    action: "ENQUIRY_STATUS_UPDATED",
    targetType: "BUSINESS_ENQUIRY",
    targetId: id,
    metadataJson: JSON.stringify({
      previousStatus: existing.status,
      nextStatus: parsed.data.status,
    }),
    createdAt: new Date(),
  });

  return NextResponse.json({ ok: true, id, status: parsed.data.status });
}
