import { and, eq, ne } from "drizzle-orm";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";

import { getDb } from "@/db";
import { adminAuditLogs, adminSessions, adminUsers } from "@/db/schema";
import {
  getSessionAdmin,
  hashPassword,
  SESSION_COOKIE_NAME,
  sha256Hex,
  verifyPassword,
  verifySameOrigin,
} from "@/lib/auth";

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required."),
  newPassword: z
    .string()
    .min(10, "New password must be at least 10 characters long.")
    .max(128, "New password cannot exceed 128 characters."),
});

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

  const parsed = passwordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid password input." },
      { status: 400 }
    );
  }

  if (parsed.data.currentPassword === parsed.data.newPassword) {
    return NextResponse.json(
      { error: "New password must differ from your current password." },
      { status: 400 }
    );
  }

  const db = await getDb();
  const [user] = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.id, admin.id))
    .limit(1);

  if (!user || !user.isActive) {
    return NextResponse.json({ error: "Account not found or inactive." }, { status: 404 });
  }

  const valid = await verifyPassword(parsed.data.currentPassword, user.passwordHash);
  if (!valid) {
    return NextResponse.json(
      { error: "Current password is incorrect." },
      { status: 400 }
    );
  }

  const newHash = await hashPassword(parsed.data.newPassword);
  await db
    .update(adminUsers)
    .set({ passwordHash: newHash })
    .where(eq(adminUsers.id, admin.id));

  // Invalidate any other active sessions for this user while keeping the current session intact.
  try {
    const cookieStore = await cookies();
    const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (rawToken) {
      const currentHash = await sha256Hex(rawToken);
      await db
        .delete(adminSessions)
        .where(
          and(
            eq(adminSessions.userId, admin.id),
            ne(adminSessions.tokenHash, currentHash)
          )
        );
    }
  } catch {
    // Non-fatal if invoked without Next request cookie store context
  }

  await db.insert(adminAuditLogs).values({
    id: crypto.randomUUID(),
    actorId: admin.id,
    action: "ADMIN_PASSWORD_CHANGED",
    targetType: "ADMIN_USER",
    targetId: admin.id,
    metadataJson: JSON.stringify({ email: admin.email }),
    createdAt: new Date(),
  });

  return NextResponse.json({ ok: true });
}
