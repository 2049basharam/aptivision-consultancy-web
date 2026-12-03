import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { adminAuditLogs, internalJobs, jobApplications } from "@/db/schema";
import { careerApplySchema, validateUploadedDocument } from "@/lib/validators";
import { storePrivateDocument } from "@/lib/storage";
import { sendTransactionalEmail, escapeHtml } from "@/lib/email";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { checkPersistentRateLimit, getClientIp } from "@/lib/rate-limit";
import { siteConfig } from "@/config/site";
import { getCfEnv } from "@/lib/cloudflare";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    // Honeypot check
    const honeypot = String(formData.get("website") || "");
    if (honeypot.trim().length > 0) {
      return NextResponse.json({ success: true, id: "accepted" }, { status: 201 });
    }

    const rateOk = await checkPersistentRateLimit({
      scope: "career_apply",
      identifier: getClientIp(request),
      maxRequests: 6,
      windowMs: 60 * 60 * 1000,
    });
    if (!rateOk) {
      return NextResponse.json(
        { error: "Too many applications submitted recently. Please try again later." },
        { status: 429 }
      );
    }

    const rawJobId = String(formData.get("jobId") || "").trim();
    const rawPayload = {
      jobId: rawJobId || null,
      fullName: String(formData.get("fullName") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      city: String(formData.get("city") || ""),
      linkedinUrl: String(formData.get("linkedinUrl") || ""),
      coverNote: String(formData.get("coverNote") || ""),
      consentRoleEval: formData.get("consentRoleEval") === "true",
      consentTalentPool: formData.get("consentTalentPool") === "true",
      turnstileToken: String(formData.get("turnstileToken") || ""),
    };

    const parsed = careerApplySchema.safeParse(rawPayload);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid application fields." },
        { status: 400 }
      );
    }

    const turnstileOk = await verifyTurnstileToken(
      parsed.data.turnstileToken,
      request.headers.get("cf-connecting-ip")
    );
    if (!turnstileOk) {
      return NextResponse.json({ error: "Bot verification failed." }, { status: 400 });
    }

    const fileEntry = formData.get("resume");
    if (!(fileEntry instanceof File)) {
      return NextResponse.json({ error: "Resume file is required." }, { status: 400 });
    }

    const docCheck = await validateUploadedDocument(fileEntry);
    if (!docCheck.ok) {
      return NextResponse.json({ error: docCheck.error }, { status: 400 });
    }

    const db = await getDb();
    let roleTitle = "General Talent Expression";

    if (parsed.data.jobId) {
      const jobRows = await db
        .select()
        .from(internalJobs)
        .where(
          and(
            eq(internalJobs.id, parsed.data.jobId),
            eq(internalJobs.status, "PUBLISHED")
          )
        )
        .limit(1);
      if (!jobRows[0]) {
        return NextResponse.json(
          { error: "This internal position is no longer accepting applications." },
          { status: 404 }
        );
      }
      roleTitle = jobRows[0].title;
    }

    const stored = await storePrivateDocument({
      folder: "resumes",
      extension: docCheck.data.extension,
      bytes: docCheck.data.bytes,
      mimeType: docCheck.data.mimeType,
      originalFilename: docCheck.data.safeFilename,
    });

    const applicationId = crypto.randomUUID();
    const now = new Date();
    const retentionDays = parsed.data.consentTalentPool ? 365 : 180;
    const retentionExpiresAt = new Date(
      now.getTime() + retentionDays * 24 * 60 * 60 * 1000
    );

    await db.insert(jobApplications).values({
      id: applicationId,
      jobId: parsed.data.jobId ?? null,
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      city: parsed.data.city,
      linkedinUrl: parsed.data.linkedinUrl || null,
      coverNote: parsed.data.coverNote || null,
      resumeObjectKey: stored.objectKey,
      resumeFilename: docCheck.data.safeFilename,
      resumeMime: docCheck.data.mimeType,
      resumeSizeBytes: docCheck.data.bytes.length,
      consentRoleEval: true,
      consentTalentPool: parsed.data.consentTalentPool,
      consentNoticeVersion: siteConfig.dpdpNoticeVersion,
      retentionExpiresAt,
      status: "NEW",
      createdAt: now,
    });

    const env = await getCfEnv();
    const notifyTo =
      env?.EMAIL_NOTIFY_TO || process.env.EMAIL_NOTIFY_TO || siteConfig.contact.email;
    const notifyName =
      notifyTo.toLowerCase() === siteConfig.contact.email.toLowerCase()
        ? siteConfig.contact.founderName
        : "Aptivision Careers Desk";

    await sendTransactionalEmail({
      to: { email: notifyTo, name: notifyName },
      replyTo: parsed.data.email,
      subject: `[Internal Career Application] ${roleTitle} — ${parsed.data.fullName}`,
      text: `Internal application received (${applicationId})\nRole: ${roleTitle}\nCandidate: ${parsed.data.fullName}\nEmail: ${parsed.data.email}\nPhone: ${parsed.data.phone}\nCity: ${parsed.data.city}`,
      html: `<h2>New Internal Application</h2><p><strong>Role:</strong> ${escapeHtml(roleTitle)}</p><p><strong>Candidate:</strong> ${escapeHtml(parsed.data.fullName)} (${escapeHtml(parsed.data.email)}, ${escapeHtml(parsed.data.phone)}, ${escapeHtml(parsed.data.city)})</p>`,
    });

    await sendTransactionalEmail({
      to: { email: parsed.data.email, name: parsed.data.fullName },
      subject: `Application received: ${roleTitle} — Aptivision Consultancy`,
      text: `Hello ${parsed.data.fullName},\n\nThank you for applying for ${roleTitle} at Aptivision Consultancy. Our hiring team will review your profile.\n\nNote: Aptivision Consultancy never charges candidates any fee.`,
      html: `<p>Hello ${escapeHtml(parsed.data.fullName)},</p><p>Thank you for applying for <strong>${escapeHtml(roleTitle)}</strong> at Aptivision Consultancy. Our internal hiring team will review your application.</p><p>Note: Aptivision Consultancy never charges candidates any fee.</p>`,
    });

    await db.insert(adminAuditLogs).values({
      id: crypto.randomUUID(),
      actorId: null,
      action: "CAREER_APPLICATION_SUBMITTED",
      targetType: "job_applications",
      targetId: applicationId,
      metadataJson: JSON.stringify({
        jobId: parsed.data.jobId ?? null,
        retentionDays,
      }),
      createdAt: now,
    });

    return NextResponse.json(
      { success: true, id: applicationId },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Unable to submit application right now.",
      },
      { status: 500 }
    );
  }
}
