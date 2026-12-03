import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const adminUsers = sqliteTable("admin_users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: text("role", { enum: ["SUPER_ADMIN", "HR_EDITOR"] })
    .notNull()
    .default("HR_EDITOR"),
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  lastLoginAt: integer("last_login_at", { mode: "timestamp_ms" }),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
});

export const adminSessions = sqliteTable("admin_sessions", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => adminUsers.id, { onDelete: "cascade" }),
  tokenHash: text("token_hash").notNull().unique(),
  ipHash: text("ip_hash"),
  userAgent: text("user_agent"),
  expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
});

export const internalJobs = sqliteTable("internal_jobs", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  department: text("department").notNull(),
  location: text("location").notNull(),
  workMode: text("work_mode", { enum: ["ONSITE", "HYBRID", "REMOTE"] })
    .notNull()
    .default("HYBRID"),
  employmentType: text("employment_type", {
    enum: ["FULL_TIME", "CONTRACT", "INTERNSHIP"],
  })
    .notNull()
    .default("FULL_TIME"),
  compensationBand: text("compensation_band"),
  summary: text("summary").notNull(),
  descriptionMd: text("description_md").notNull(),
  requirementsMd: text("requirements_md").notNull(),
  status: text("status", {
    enum: ["DRAFT", "PUBLISHED", "UNPUBLISHED", "ARCHIVED"],
  })
    .notNull()
    .default("DRAFT"),
  publishedAt: integer("published_at", { mode: "timestamp_ms" }),
  closesAt: integer("closes_at", { mode: "timestamp_ms" }),
  createdBy: text("created_by").references(() => adminUsers.id, {
    onDelete: "set null",
  }),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
});

export const jobApplications = sqliteTable("job_applications", {
  id: text("id").primaryKey(),
  jobId: text("job_id").references(() => internalJobs.id, {
    onDelete: "restrict",
  }),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  city: text("city").notNull(),
  linkedinUrl: text("linkedin_url"),
  coverNote: text("cover_note"),
  resumeObjectKey: text("resume_object_key").notNull(),
  resumeFilename: text("resume_filename").notNull(),
  resumeMime: text("resume_mime").notNull(),
  resumeSizeBytes: integer("resume_size_bytes").notNull(),
  consentRoleEval: integer("consent_role_eval", { mode: "boolean" }).notNull(),
  consentTalentPool: integer("consent_talent_pool", { mode: "boolean" })
    .notNull()
    .default(false),
  consentNoticeVersion: text("consent_notice_version").notNull(),
  retentionExpiresAt: integer("retention_expires_at", {
    mode: "timestamp_ms",
  }).notNull(),
  status: text("status", {
    enum: ["NEW", "REVIEWING", "SHORTLISTED", "REJECTED", "HIRED"],
  })
    .notNull()
    .default("NEW"),
  internalNotes: text("internal_notes"),
  anonymizedAt: integer("anonymized_at", { mode: "timestamp_ms" }),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
});

export const businessEnquiries = sqliteTable("business_enquiries", {
  id: text("id").primaryKey(),
  serviceIntent: text("service_intent", {
    enum: [
      "TALENT_ACQUISITION",
      "RPO_GCC",
      "CONTRACT_STAFFING",
      "HR_ADVISORY",
      "GENERAL",
    ],
  }).notNull(),
  geography: text("geography", {
    enum: ["INDIA", "INTERNATIONAL", "BOTH"],
  }).notNull(),
  fullName: text("full_name").notNull(),
  workEmail: text("work_email").notNull(),
  isCorporateEmail: integer("is_corporate_email", {
    mode: "boolean",
  }).notNull(),
  companyName: text("company_name").notNull(),
  jobTitle: text("job_title"),
  phone: text("phone"),
  projectScope: text("project_scope").notNull(),
  attachmentObjectKey: text("attachment_object_key"),
  attachmentFilename: text("attachment_filename"),
  sourcePage: text("source_page").notNull(),
  utmSource: text("utm_source"),
  utmMedium: text("utm_medium"),
  utmCampaign: text("utm_campaign"),
  privacyConsent: integer("privacy_consent", { mode: "boolean" }).notNull(),
  status: text("status", {
    enum: ["NEW", "QUALIFIED", "CONTACTED", "ARCHIVED"],
  })
    .notNull()
    .default("NEW"),
  emailDispatchedAt: integer("email_dispatched_at", { mode: "timestamp_ms" }),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
});

export const adminAuditLogs = sqliteTable("admin_audit_logs", {
  id: text("id").primaryKey(),
  actorId: text("actor_id").references(() => adminUsers.id, {
    onDelete: "set null",
  }),
  action: text("action").notNull(),
  targetType: text("target_type").notNull(),
  targetId: text("target_id").notNull(),
  metadataJson: text("metadata_json"),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
});

export const rateLimits = sqliteTable("rate_limits", {
  key: text("key").primaryKey(),
  windowStartMs: integer("window_start_ms").notNull(),
  count: integer("count").notNull(),
});

export type AdminUser = typeof adminUsers.$inferSelect;
export type InternalJob = typeof internalJobs.$inferSelect;
export type JobApplication = typeof jobApplications.$inferSelect;
export type BusinessEnquiry = typeof businessEnquiries.$inferSelect;
