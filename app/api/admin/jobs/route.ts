import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { getDb } from "@/db";
import { adminAuditLogs, internalJobs } from "@/db/schema";
import { getSessionAdmin, verifySameOrigin } from "@/lib/auth";
import { jobInputSchema } from "@/lib/validators";

export async function GET() {
  const admin = await getSessionAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await getDb();
  const jobs = await db
    .select()
    .from(internalJobs)
    .orderBy(desc(internalJobs.updatedAt));

  return NextResponse.json({ jobs });
}

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const admin = await getSessionAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = jobInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const db = await getDb();
  const [existingSlug] = await db
    .select({ id: internalJobs.id })
    .from(internalJobs)
    .where(eq(internalJobs.slug, parsed.data.slug))
    .limit(1);

  if (existingSlug) {
    return NextResponse.json(
      { error: "A vacancy with this URL slug already exists." },
      { status: 409 }
    );
  }

  const now = new Date();
  const jobId = crypto.randomUUID();

  await db.insert(internalJobs).values({
    id: jobId,
    slug: parsed.data.slug,
    title: parsed.data.title,
    department: parsed.data.department,
    location: parsed.data.location,
    workMode: parsed.data.workMode,
    employmentType: parsed.data.employmentType,
    compensationBand: parsed.data.compensationBand || null,
    summary: parsed.data.summary,
    descriptionMd: parsed.data.descriptionMd,
    requirementsMd: parsed.data.requirementsMd,
    status: parsed.data.status,
    publishedAt: parsed.data.status === "PUBLISHED" ? now : null,
    closesAt: null,
    createdBy: admin.id,
    createdAt: now,
    updatedAt: now,
  });

  await db.insert(adminAuditLogs).values({
    id: crypto.randomUUID(),
    actorId: admin.id,
    action: "JOB_CREATED",
    targetType: "INTERNAL_JOB",
    targetId: jobId,
    metadataJson: JSON.stringify({
      slug: parsed.data.slug,
      status: parsed.data.status,
    }),
    createdAt: now,
  });

  try {
    revalidatePath("/careers");
    revalidatePath("/sitemap.xml");
  } catch {
    // ignore outside request cache context
  }

  return NextResponse.json({ ok: true, id: jobId, slug: parsed.data.slug }, { status: 201 });
}
