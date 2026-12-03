import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import { getDb } from "@/db";
import { adminAuditLogs, adminUsers } from "@/db/schema";
import {
  createAdminSession,
  SESSION_COOKIE_NAME,
  verifyPassword,
  verifySameOrigin,
} from "@/lib/auth";
import { checkPersistentRateLimit, getClientIp } from "@/lib/rate-limit";
import { loginSchema } from "@/lib/validators";

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Valid email and password are required." },
      { status: 400 }
    );
  }

  const email = parsed.data.email.trim().toLowerCase();
  const ip = getClientIp(request);

  const allowed = await checkPersistentRateLimit({
    scope: "admin_login",
    identifier: `${ip}:${email}`,
    maxRequests: 10,
    windowMs: 15 * 60 * 1000,
  });

  if (!allowed) {
    return NextResponse.json(
      { error: "Too many login attempts. Please wait 15 minutes and try again." },
      { status: 429 }
    );
  }

  const db = await getDb();
  const [user] = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.email, email))
    .limit(1);

  if (!user || !user.isActive) {
    return NextResponse.json(
      { error: "Invalid email or password." },
      { status: 401 }
    );
  }

  const valid = await verifyPassword(parsed.data.password, user.passwordHash);
  if (!valid) {
    await db.insert(adminAuditLogs).values({
      id: crypto.randomUUID(),
      actorId: user.id,
      action: "ADMIN_LOGIN_FAILED",
      targetType: "ADMIN_USER",
      targetId: user.id,
      metadataJson: JSON.stringify({ email: user.email }),
      createdAt: new Date(),
    });
    return NextResponse.json(
      { error: "Invalid email or password." },
      { status: 401 }
    );
  }

  const { rawToken, expiresAt } = await createAdminSession(user.id, {
    ip,
    userAgent: request.headers.get("user-agent"),
  });

  const now = new Date();
  await db
    .update(adminUsers)
    .set({ lastLoginAt: now })
    .where(eq(adminUsers.id, user.id));

  await db.insert(adminAuditLogs).values({
    id: crypto.randomUUID(),
    actorId: user.id,
    action: "ADMIN_LOGIN",
    targetType: "ADMIN_USER",
    targetId: user.id,
    metadataJson: JSON.stringify({ email: user.email }),
    createdAt: now,
  });

  const isHttps =
    request.url.startsWith("https://") ||
    request.headers.get("x-forwarded-proto") === "https";

  const response = NextResponse.json({
    ok: true,
    user: { id: user.id, email: user.email, name: user.name, role: user.role },
  });

  response.cookies.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    expires: expiresAt,
  });

  return response;
}
