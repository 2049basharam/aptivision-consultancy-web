import { desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";

import { getDb } from "@/db";
import { adminAuditLogs, adminSessions, adminUsers } from "@/db/schema";
import { getSessionAdmin, hashPassword, verifySameOrigin } from "@/lib/auth";

const createUserSchema = z.object({
  name: z.string().trim().min(2, "Full name is required.").max(80),
  email: z.string().trim().email("Valid email address is required.").max(160),
  password: z
    .string()
    .min(10, "Password must be at least 10 characters long.")
    .max(128),
  role: z.enum(["HR_EDITOR", "SUPER_ADMIN"]).default("HR_EDITOR"),
});

const patchUserSchema = z
  .object({
    id: z.string().min(1, "User ID is required."),
    isActive: z.boolean().optional(),
    role: z.enum(["HR_EDITOR", "SUPER_ADMIN"]).optional(),
  })
  .refine(
    (data) => data.isActive !== undefined || data.role !== undefined,
    { message: "Specify isActive or role to update." }
  );

function serializeUser(row: {
  id: string;
  email: string;
  name: string;
  role: "SUPER_ADMIN" | "HR_EDITOR";
  isActive: boolean;
  lastLoginAt: Date | null;
  createdAt: Date;
}) {
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    role: row.role,
    isActive: row.isActive,
    lastLoginAt: row.lastLoginAt ? new Date(row.lastLoginAt).toISOString() : null,
    createdAt: new Date(row.createdAt).toISOString(),
  };
}

export async function GET() {
  const admin = await getSessionAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (admin.role !== "SUPER_ADMIN") {
    return NextResponse.json(
      { error: "Only SUPER_ADMIN accounts can view team accounts." },
      { status: 403 }
    );
  }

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

  return NextResponse.json({
    users: rows.map(serializeUser),
  });
}

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const admin = await getSessionAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (admin.role !== "SUPER_ADMIN") {
    return NextResponse.json(
      { error: "Only SUPER_ADMIN accounts can provision new admins." },
      { status: 403 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = createUserSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid user fields." },
      { status: 400 }
    );
  }

  const normalizedEmail = parsed.data.email.toLowerCase();
  const db = await getDb();

  const [existing] = await db
    .select({ id: adminUsers.id })
    .from(adminUsers)
    .where(eq(adminUsers.email, normalizedEmail))
    .limit(1);

  if (existing) {
    return NextResponse.json(
      { error: "An admin account with this email already exists." },
      { status: 409 }
    );
  }

  const now = new Date();
  const id = crypto.randomUUID();
  const passwordHash = await hashPassword(parsed.data.password);

  await db.insert(adminUsers).values({
    id,
    email: normalizedEmail,
    name: parsed.data.name,
    passwordHash,
    role: parsed.data.role,
    isActive: true,
    lastLoginAt: null,
    createdAt: now,
  });

  await db.insert(adminAuditLogs).values({
    id: crypto.randomUUID(),
    actorId: admin.id,
    action: "ADMIN_USER_CREATED",
    targetType: "ADMIN_USER",
    targetId: id,
    metadataJson: JSON.stringify({
      email: normalizedEmail,
      name: parsed.data.name,
      role: parsed.data.role,
    }),
    createdAt: now,
  });

  return NextResponse.json(
    {
      ok: true,
      user: serializeUser({
        id,
        email: normalizedEmail,
        name: parsed.data.name,
        role: parsed.data.role,
        isActive: true,
        lastLoginAt: null,
        createdAt: now,
      }),
    },
    { status: 201 }
  );
}

export async function PATCH(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const admin = await getSessionAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (admin.role !== "SUPER_ADMIN") {
    return NextResponse.json(
      { error: "Only SUPER_ADMIN accounts can modify team permissions." },
      { status: 403 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = patchUserSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid update payload." },
      { status: 400 }
    );
  }

  if (parsed.data.id === admin.id && parsed.data.isActive === false) {
    return NextResponse.json(
      { error: "You cannot deactivate your own active admin account." },
      { status: 400 }
    );
  }
  if (parsed.data.id === admin.id && parsed.data.role === "HR_EDITOR") {
    return NextResponse.json(
      { error: "You cannot downgrade your own SUPER_ADMIN role." },
      { status: 400 }
    );
  }

  const db = await getDb();
  const [target] = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.id, parsed.data.id))
    .limit(1);

  if (!target) {
    return NextResponse.json({ error: "Admin user not found." }, { status: 404 });
  }

  const nextActive =
    parsed.data.isActive !== undefined ? parsed.data.isActive : target.isActive;
  const nextRole = parsed.data.role !== undefined ? parsed.data.role : target.role;

  await db
    .update(adminUsers)
    .set({ isActive: nextActive, role: nextRole })
    .where(eq(adminUsers.id, target.id));

  if (!nextActive) {
    await db.delete(adminSessions).where(eq(adminSessions.userId, target.id));
  }

  await db.insert(adminAuditLogs).values({
    id: crypto.randomUUID(),
    actorId: admin.id,
    action: "ADMIN_USER_UPDATED",
    targetType: "ADMIN_USER",
    targetId: target.id,
    metadataJson: JSON.stringify({
      email: target.email,
      previousActive: target.isActive,
      nextActive,
      previousRole: target.role,
      nextRole,
    }),
    createdAt: new Date(),
  });

  return NextResponse.json({
    ok: true,
    user: serializeUser({
      id: target.id,
      email: target.email,
      name: target.name,
      role: nextRole,
      isActive: nextActive,
      lastLoginAt: target.lastLoginAt,
      createdAt: target.createdAt,
    }),
  });
}
