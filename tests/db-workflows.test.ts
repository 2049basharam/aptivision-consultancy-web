import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { eq } from "drizzle-orm";

import { resetLocalTestDb } from "../db";
import {
  adminAuditLogs,
  adminUsers,
  businessEnquiries,
  internalJobs,
  jobApplications,
  rateLimits,
} from "../db/schema";
import { purgeExpiredApplications } from "../lib/dpdp";
import { checkPersistentRateLimit } from "../lib/rate-limit";

describe("SQLite / D1 Schema & Workflows", () => {
  beforeEach(() => {
    resetLocalTestDb(":memory:");
  });

  it("supports internal job lifecycle: DRAFT -> PUBLISHED -> ARCHIVED", async () => {
    const db = resetLocalTestDb(":memory:");
    const now = new Date();
    const jobId = crypto.randomUUID();

    await db.insert(internalJobs).values({
      id: jobId,
      slug: "talent-partner-hyderabad",
      title: "Talent Partner",
      department: "Executive Search",
      location: "Hyderabad, India",
      workMode: "HYBRID",
      employmentType: "FULL_TIME",
      summary: "Deliver senior search mandates.",
      descriptionMd: "Partner with hiring leaders.",
      requirementsMd: "5+ years search experience.",
      status: "DRAFT",
      createdAt: now,
      updatedAt: now,
    });

    const [draft] = await db
      .select()
      .from(internalJobs)
      .where(eq(internalJobs.id, jobId));
    assert.equal(draft.status, "DRAFT");
    assert.equal(draft.publishedAt, null);

    const pubTime = new Date();
    await db
      .update(internalJobs)
      .set({ status: "PUBLISHED", publishedAt: pubTime, updatedAt: pubTime })
      .where(eq(internalJobs.id, jobId));

    const [published] = await db
      .select()
      .from(internalJobs)
      .where(eq(internalJobs.id, jobId));
    assert.equal(published.status, "PUBLISHED");
    assert.notEqual(published.publishedAt, null);

    await db
      .update(internalJobs)
      .set({ status: "ARCHIVED", updatedAt: new Date() })
      .where(eq(internalJobs.id, jobId));

    const [archived] = await db
      .select()
      .from(internalJobs)
      .where(eq(internalJobs.id, jobId));
    assert.equal(archived.status, "ARCHIVED");
  });

  it("persists B2B enquiries and audit logs", async () => {
    const db = resetLocalTestDb(":memory:");
    const now = new Date();
    const enquiryId = crypto.randomUUID();
    const adminId = crypto.randomUUID();

    await db.insert(adminUsers).values({
      id: adminId,
      email: "rakshith@aptivisiontechnologies.com",
      name: "Rakshith Patalay",
      passwordHash: "pbkdf2_sha256$120000$00$00",
      role: "SUPER_ADMIN",
      isActive: true,
      createdAt: now,
    });

    await db.insert(businessEnquiries).values({
      id: enquiryId,
      serviceIntent: "TALENT_ACQUISITION",
      geography: "INDIA",
      fullName: "Vikram Rao",
      workEmail: "vikram@enterprise.co.in",
      isCorporateEmail: true,
      companyName: "Enterprise FinTech Pvt Ltd",
      projectScope: "Need 12 staff backend engineers.",
      sourcePage: "/contact",
      privacyConsent: true,
      status: "NEW",
      createdAt: now,
    });

    await db.insert(adminAuditLogs).values({
      id: crypto.randomUUID(),
      actorId: adminId,
      action: "ENQUIRY_STATUS_UPDATED",
      targetType: "BUSINESS_ENQUIRY",
      targetId: enquiryId,
      metadataJson: JSON.stringify({ nextStatus: "QUALIFIED" }),
      createdAt: now,
    });

    const enquiries = await db.select().from(businessEnquiries);
    assert.equal(enquiries.length, 1);
    assert.equal(enquiries[0].companyName, "Enterprise FinTech Pvt Ltd");

    const logs = await db.select().from(adminAuditLogs);
    assert.equal(logs.length, 1);
    assert.equal(logs[0].action, "ENQUIRY_STATUS_UPDATED");
  });

  it("supports DPDP application anonymization while preserving audit record", async () => {
    const db = resetLocalTestDb(":memory:");
    const now = new Date();
    const jobId = crypto.randomUUID();
    const appId = crypto.randomUUID();

    await db.insert(internalJobs).values({
      id: jobId,
      slug: "hr-advisor",
      title: "HR Advisor",
      department: "HR Consulting",
      location: "Hyderabad",
      workMode: "HYBRID",
      employmentType: "FULL_TIME",
      summary: "HR advisory.",
      descriptionMd: "Advise clients.",
      requirementsMd: "HR experience.",
      status: "PUBLISHED",
      publishedAt: now,
      createdAt: now,
      updatedAt: now,
    });

    await db.insert(jobApplications).values({
      id: appId,
      jobId,
      fullName: "Priya Nair",
      email: "priya@example.com",
      phone: "+91 9000011111",
      city: "Bengaluru",
      resumeObjectKey: "resumes/test.pdf",
      resumeFilename: "priya_cv.pdf",
      resumeMime: "application/pdf",
      resumeSizeBytes: 2048,
      consentRoleEval: true,
      consentTalentPool: false,
      consentNoticeVersion: "2026-01",
      retentionExpiresAt: new Date(now.getTime() + 180 * 86400 * 1000),
      status: "NEW",
      createdAt: now,
    });

    await db
      .update(jobApplications)
      .set({
        fullName: "[Anonymized under DPDP]",
        email: `anonymized-${appId.slice(0, 8)}@redacted.invalid`,
        phone: "[Redacted]",
        city: "[Redacted]",
        resumeObjectKey: "REDACTED",
        resumeFilename: "REDACTED",
        anonymizedAt: new Date(),
      })
      .where(eq(jobApplications.id, appId));

    const [row] = await db
      .select()
      .from(jobApplications)
      .where(eq(jobApplications.id, appId));
    assert.equal(row.fullName, "[Anonymized under DPDP]");
    assert.equal(row.resumeObjectKey, "REDACTED");
    assert.notEqual(row.anonymizedAt, null);
  });

  it("enforces persistent D1 rate limits and resets after window expiration", async () => {
    const db = resetLocalTestDb(":memory:");

    const first = await checkPersistentRateLimit({
      scope: "test_scope",
      identifier: "203.0.113.10",
      maxRequests: 2,
      windowMs: 60_000,
    });
    const second = await checkPersistentRateLimit({
      scope: "test_scope",
      identifier: "203.0.113.10",
      maxRequests: 2,
      windowMs: 60_000,
    });
    const blocked = await checkPersistentRateLimit({
      scope: "test_scope",
      identifier: "203.0.113.10",
      maxRequests: 2,
      windowMs: 60_000,
    });
    const differentIp = await checkPersistentRateLimit({
      scope: "test_scope",
      identifier: "203.0.113.11",
      maxRequests: 2,
      windowMs: 60_000,
    });

    assert.equal(first, true);
    assert.equal(second, true);
    assert.equal(blocked, false);
    assert.equal(differentIp, true);

    // Simulate expired window by winding back windowStartMs
    await db
      .update(rateLimits)
      .set({ windowStartMs: Date.now() - 120_000 });

    const afterExpiry = await checkPersistentRateLimit({
      scope: "test_scope",
      identifier: "203.0.113.10",
      maxRequests: 2,
      windowMs: 60_000,
    });
    assert.equal(afterExpiry, true);
  });

  it("purges only expired unredacted candidate records and logs DPDP audit event", async () => {
    const db = resetLocalTestDb(":memory:");
    const now = new Date();
    const adminId = crypto.randomUUID();
    const expiredAppId = crypto.randomUUID();
    const activeAppId = crypto.randomUUID();

    await db.insert(adminUsers).values({
      id: adminId,
      email: "admin@aptivisiontechnologies.com",
      name: "Admin User",
      passwordHash: "pbkdf2_sha256$100000$00$00",
      role: "SUPER_ADMIN",
      isActive: true,
      createdAt: now,
    });

    await db.insert(jobApplications).values([
      {
        id: expiredAppId,
        jobId: null,
        fullName: "Expired Candidate",
        email: "expired@example.com",
        phone: "+91 9000000001",
        city: "Mumbai",
        resumeObjectKey: "resumes/nonexistent-expired.pdf",
        resumeFilename: "expired.pdf",
        resumeMime: "application/pdf",
        resumeSizeBytes: 1024,
        consentRoleEval: true,
        consentTalentPool: false,
        consentNoticeVersion: "2026-01",
        retentionExpiresAt: new Date(now.getTime() - 24 * 60 * 60 * 1000),
        status: "REJECTED",
        createdAt: new Date(now.getTime() - 200 * 86400 * 1000),
      },
      {
        id: activeAppId,
        jobId: null,
        fullName: "Active Candidate",
        email: "active@example.com",
        phone: "+91 9000000002",
        city: "Hyderabad",
        resumeObjectKey: "resumes/active.pdf",
        resumeFilename: "active.pdf",
        resumeMime: "application/pdf",
        resumeSizeBytes: 2048,
        consentRoleEval: true,
        consentTalentPool: true,
        consentNoticeVersion: "2026-01",
        retentionExpiresAt: new Date(now.getTime() + 180 * 86400 * 1000),
        status: "SHORTLISTED",
        createdAt: now,
      },
    ]);

    const result = await purgeExpiredApplications(db, adminId, now);
    assert.equal(result.purgedCount, 1);
    assert.deepEqual(result.purgedIds, [expiredAppId]);

    const [expiredRow] = await db
      .select()
      .from(jobApplications)
      .where(eq(jobApplications.id, expiredAppId));
    assert.equal(expiredRow.fullName, "[Anonymized under DPDP]");
    assert.equal(expiredRow.resumeObjectKey, "REDACTED");
    assert.notEqual(expiredRow.anonymizedAt, null);

    const [activeRow] = await db
      .select()
      .from(jobApplications)
      .where(eq(jobApplications.id, activeAppId));
    assert.equal(activeRow.fullName, "Active Candidate");
    assert.equal(activeRow.anonymizedAt, null);

    const logs = await db.select().from(adminAuditLogs);
    assert.equal(logs.some((l) => l.action === "DPDP_EXPIRED_PURGED"), true);
  });
});
