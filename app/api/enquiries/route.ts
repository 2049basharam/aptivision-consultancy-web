import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { adminAuditLogs, businessEnquiries } from "@/db/schema";
import {
  enquirySchema,
  isCorporateEmail,
  validateUploadedDocument,
} from "@/lib/validators";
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
      scope: "public_enquiry",
      identifier: getClientIp(request),
      maxRequests: 6,
      windowMs: 60 * 60 * 1000,
    });
    if (!rateOk) {
      return NextResponse.json(
        { error: "Too many consultation requests from this network. Please email us directly." },
        { status: 429 }
      );
    }

    const rawPayload = {
      serviceIntent: String(formData.get("serviceIntent") || ""),
      geography: String(formData.get("geography") || ""),
      fullName: String(formData.get("fullName") || ""),
      workEmail: String(formData.get("workEmail") || ""),
      companyName: String(formData.get("companyName") || ""),
      jobTitle: String(formData.get("jobTitle") || ""),
      phone: String(formData.get("phone") || ""),
      projectScope: String(formData.get("projectScope") || ""),
      sourcePage: String(formData.get("sourcePage") || "/contact"),
      utmSource: String(formData.get("utmSource") || ""),
      utmMedium: String(formData.get("utmMedium") || ""),
      utmCampaign: String(formData.get("utmCampaign") || ""),
      privacyConsent: formData.get("privacyConsent") === "true",
      turnstileToken: String(formData.get("turnstileToken") || ""),
    };

    const parsed = enquirySchema.safeParse(rawPayload);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Invalid enquiry input.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const turnstileOk = await verifyTurnstileToken(
      parsed.data.turnstileToken,
      request.headers.get("cf-connecting-ip")
    );
    if (!turnstileOk) {
      return NextResponse.json(
        { error: "Bot verification failed. Please retry." },
        { status: 400 }
      );
    }

    let attachmentObjectKey: string | null = null;
    let attachmentFilename: string | null = null;
    const fileEntry = formData.get("attachment");
    if (fileEntry instanceof File && fileEntry.size > 0) {
      const docCheck = await validateUploadedDocument(fileEntry);
      if (!docCheck.ok) {
        return NextResponse.json({ error: docCheck.error }, { status: 400 });
      }
      const stored = await storePrivateDocument({
        folder: "enquiries",
        extension: docCheck.data.extension,
        bytes: docCheck.data.bytes,
        mimeType: docCheck.data.mimeType,
        originalFilename: docCheck.data.safeFilename,
      });
      attachmentObjectKey = stored.objectKey;
      attachmentFilename = docCheck.data.safeFilename;
    }

    const db = await getDb();
    const enquiryId = crypto.randomUUID();
    const now = new Date();
    const corporate = isCorporateEmail(parsed.data.workEmail);

    await db.insert(businessEnquiries).values({
      id: enquiryId,
      serviceIntent: parsed.data.serviceIntent,
      geography: parsed.data.geography,
      fullName: parsed.data.fullName,
      workEmail: parsed.data.workEmail,
      isCorporateEmail: corporate,
      companyName: parsed.data.companyName,
      jobTitle: parsed.data.jobTitle || null,
      phone: parsed.data.phone || null,
      projectScope: parsed.data.projectScope,
      attachmentObjectKey,
      attachmentFilename,
      sourcePage: parsed.data.sourcePage,
      utmSource: parsed.data.utmSource || null,
      utmMedium: parsed.data.utmMedium || null,
      utmCampaign: parsed.data.utmCampaign || null,
      privacyConsent: true,
      status: "NEW",
      emailDispatchedAt: null,
      createdAt: now,
    });

    const env = await getCfEnv();
    const notifyTo =
      env?.EMAIL_NOTIFY_TO || process.env.EMAIL_NOTIFY_TO || siteConfig.contact.email;
    const notifyName =
      notifyTo.toLowerCase() === siteConfig.contact.email.toLowerCase()
        ? siteConfig.contact.founderName
        : "Aptivision Advisory Desk";

    const internalMail = await sendTransactionalEmail({
      to: { email: notifyTo, name: notifyName },
      replyTo: parsed.data.workEmail,
      subject: `[B2B Enquiry] ${parsed.data.serviceIntent} — ${parsed.data.companyName}`,
      text: [
        `New B2B Consultation Enquiry (${enquiryId})`,
        `Practice: ${parsed.data.serviceIntent} | Geography: ${parsed.data.geography}`,
        `Contact: ${parsed.data.fullName} (${parsed.data.jobTitle || "Role not specified"})`,
        `Company: ${parsed.data.companyName}`,
        `Email: ${parsed.data.workEmail} (${corporate ? "Corporate" : "Personal/Free"})`,
        `Phone: ${parsed.data.phone || "N/A"}`,
        `Source: ${parsed.data.sourcePage}`,
        "",
        "Project Scope:",
        parsed.data.projectScope,
      ].join("\n"),
      html: `<h2>New B2B Consultation Enquiry</h2>
        <p><strong>Practice:</strong> ${escapeHtml(parsed.data.serviceIntent)} &bull; <strong>Geography:</strong> ${escapeHtml(parsed.data.geography)}</p>
        <p><strong>Contact:</strong> ${escapeHtml(parsed.data.fullName)} (${escapeHtml(parsed.data.jobTitle || "N/A")})</p>
        <p><strong>Company:</strong> ${escapeHtml(parsed.data.companyName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(parsed.data.workEmail)} (${corporate ? "Corporate" : "Personal/Free"})</p>
        <p><strong>Phone:</strong> ${escapeHtml(parsed.data.phone || "N/A")}</p>
        <p><strong>Scope:</strong><br/>${escapeHtml(parsed.data.projectScope).replace(/\n/g, "<br/>")}</p>`,
    });

    await sendTransactionalEmail({
      to: { email: parsed.data.workEmail, name: parsed.data.fullName },
      subject: "We received your consultation request — Aptivision Consultancy",
      text: `Hello ${parsed.data.fullName},\n\nThank you for contacting Aptivision Consultancy regarding ${parsed.data.serviceIntent}. A practice lead will review your brief and respond within one business day.\n\nBest regards,\nAptivision Consultancy\n${siteConfig.contact.phoneDisplay}`,
      html: `<p>Hello ${escapeHtml(parsed.data.fullName)},</p>
        <p>Thank you for contacting <strong>Aptivision Consultancy</strong> regarding <strong>${escapeHtml(parsed.data.serviceIntent)}</strong>. A practice lead will review your brief and respond within one business day.</p>
        <p>Best regards,<br/>Aptivision Consultancy<br/>${siteConfig.contact.phoneDisplay}</p>`,
    });

    if (internalMail.dispatched) {
      await db
        .update(businessEnquiries)
        .set({ emailDispatchedAt: new Date() })
        .where(eq(businessEnquiries.id, enquiryId));
    }

    await db.insert(adminAuditLogs).values({
      id: crypto.randomUUID(),
      actorId: null,
      action: "ENQUIRY_SUBMITTED",
      targetType: "business_enquiries",
      targetId: enquiryId,
      metadataJson: JSON.stringify({
        serviceIntent: parsed.data.serviceIntent,
        emailMode: internalMail.mode,
      }),
      createdAt: new Date(),
    });

    return NextResponse.json(
      {
        success: true,
        id: enquiryId,
        message: "Consultation request received. We will respond within one business day.",
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Unable to submit consultation request right now.",
      },
      { status: 500 }
    );
  }
}
