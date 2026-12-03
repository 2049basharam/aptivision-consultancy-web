import { and, eq, ne } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { getDb } from "@/db";
import { adminAuditLogs, internalJobs } from "@/db/schema";
import { getSessionAdmin, verifySameOrigin } from "@/lib/auth";
import { jobInputSchema } from "@/lib/validators";

const partialJobSchema = jobInputSchema.partial();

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
  const [job] = await db
    .select()
    .from(internalJobs)
    .where(eq(internalJobs.id, id))
    .limit(1);

  if (!job) {
    return NextResponse.json({ error: "Vacancy not found." }, { status: 404 });
  }

  return NextResponse.json({ job });
}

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

  const parsed = partialJobSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const db = await getDb();
  const [existing] = await db
    .select()
    .from(internalJobs)
    .where(eq(internalJobs.id, id))
    .limit(1);

  if (!existing) {
    return NextResponse.json({ error: "Vacancy not found." }, { status: 404 });
  }

  if (parsed.data.slug && parsed.data.slug !== existing.slug) {
    const [conflict] = await db
      .select({ id: internalJobs.id })
      .from(internalJobs)
      .where(and(eq(internalJobs.slug, parsed.data.slug), ne(internalJobs.id, id)))
      .limit(1);
    if (conflict) {
      return NextResponse.json(
        { error: "Another vacancy already uses this slug." },
        { status: 409 }
      );
    }
  }

  const now = new Date();
  const nextStatus = parsed.data.status ?? existing.status;
  const nextPublishedAt =
    nextStatus === "PUBLISHED" && !existing.publishedAt ? now : existing.publishedAt;

  await db
    .update(internalJobs)
    .set({
      ...(parsed.data.title !== undefined ? { title: parsed.data.title } : {}),
      ...(parsed.data.slug !== undefined ? { slug: parsed.data.slug } : {}),
      ...(parsed.data.department !== undefined
        ? { department: parsed.data.department }
        : {}),
      ...(parsed.data.location !== undefined ? { location: parsed.data.location } : {}),
      ...(parsed.data.workMode !== undefined ? { workMode: parsed.data.workMode } : {}),
      ...(parsed.data.employmentType !== undefined
        ? { employmentType: parsed.data.employmentType }
        : {}),
      ...(parsed.data.compensationBand !== undefined
        ? { compensationBand: parsed.data.compensationBand || null }
        : {}),
      ...(parsed.data.summary !== undefined ? { summary: parsed.data.summary } : {}),
      ...(parsed.data.descriptionMd !== undefined
        ? { descriptionMd: parsed.data.descriptionMd }
        : {}),
      ...(parsed.data.requirementsMd !== undefined
        ? { requirementsMd: parsed.data.requirementsMd }
        : {}),
      status: nextStatus,
      publishedAt: nextPublishedAt,
      updatedAt: now,
    })
    .where(eq(internalJobs.id, id));

  await db.insert(adminAuditLogs).values({
    id: crypto.randomUUID(),
    actorId: admin.id,
    action:
      parsed.data.status && parsed.data.status !== existing.status
        ? "JOB_STATUS_CHANGED"
        : "JOB_UPDATED",
    targetType: "INTERNAL_JOB",
    targetId: id,
    metadataJson: JSON.stringify({
      previousStatus: existing.status,
      nextStatus,
    }),
    createdAt: now,
  });

  try {
    revalidatePath("/careers");
    revalidatePath(`/careers/${parsed.data.slug ?? existing.slug}`);
    revalidatePath("/sitemap.xml");
  } catch {
    // ignore outside request cache context
  }

  return NextResponse.json({ ok: true, id, status: nextStatus });
}
