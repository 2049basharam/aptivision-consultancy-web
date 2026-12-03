import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { rateLimits } from "@/db/schema";
import { sha256Hex } from "@/lib/auth";

export function getClientIp(request: Request): string {
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "local"
  );
}

/**
 * Persists request counters in D1 / SQLite so rate limits apply globally
 * across Cloudflare Workers isolates without exposing raw client IPs.
 */
export async function checkPersistentRateLimit(params: {
  scope: string;
  identifier: string;
  maxRequests: number;
  windowMs: number;
}): Promise<boolean> {
  const hashedKey = await sha256Hex(`${params.scope}:${params.identifier}`);
  const db = await getDb();
  const now = Date.now();

  const [existing] = await db
    .select()
    .from(rateLimits)
    .where(eq(rateLimits.key, hashedKey))
    .limit(1);

  if (!existing || now - existing.windowStartMs >= params.windowMs) {
    await db
      .insert(rateLimits)
      .values({ key: hashedKey, windowStartMs: now, count: 1 })
      .onConflictDoUpdate({
        target: rateLimits.key,
        set: { windowStartMs: now, count: 1 },
      });
    return true;
  }

  if (existing.count >= params.maxRequests) {
    return false;
  }

  await db
    .update(rateLimits)
    .set({ count: existing.count + 1 })
    .where(eq(rateLimits.key, hashedKey));

  return true;
}
