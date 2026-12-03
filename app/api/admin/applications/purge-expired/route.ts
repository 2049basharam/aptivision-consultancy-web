import { NextResponse } from "next/server";

import { getDb } from "@/db";
import { getSessionAdmin, verifySameOrigin } from "@/lib/auth";
import { purgeExpiredApplications } from "@/lib/dpdp";

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const admin = await getSessionAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await getDb();
  const result = await purgeExpiredApplications(db, admin.id, new Date());

  return NextResponse.json({
    ok: true,
    purgedCount: result.purgedCount,
  });
}
