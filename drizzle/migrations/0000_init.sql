-- Initial D1 (SQLite) schema for Aptivision Consultancy
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS admin_users (
  id TEXT PRIMARY KEY NOT NULL,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'HR_EDITOR' CHECK (role IN ('SUPER_ADMIN', 'HR_EDITOR')),
  is_active INTEGER NOT NULL DEFAULT 1,
  last_login_at INTEGER,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS admin_sessions (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  ip_hash TEXT,
  user_agent TEXT,
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS internal_jobs (
  id TEXT PRIMARY KEY NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  department TEXT NOT NULL,
  location TEXT NOT NULL,
  work_mode TEXT NOT NULL DEFAULT 'HYBRID' CHECK (work_mode IN ('ONSITE', 'HYBRID', 'REMOTE')),
  employment_type TEXT NOT NULL DEFAULT 'FULL_TIME' CHECK (employment_type IN ('FULL_TIME', 'CONTRACT', 'INTERNSHIP')),
  compensation_band TEXT,
  summary TEXT NOT NULL,
  description_md TEXT NOT NULL,
  requirements_md TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'PUBLISHED', 'UNPUBLISHED', 'ARCHIVED')),
  published_at INTEGER,
  closes_at INTEGER,
  created_by TEXT REFERENCES admin_users(id) ON DELETE SET NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS job_applications (
  id TEXT PRIMARY KEY NOT NULL,
  job_id TEXT REFERENCES internal_jobs(id) ON DELETE RESTRICT,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  city TEXT NOT NULL,
  linkedin_url TEXT,
  cover_note TEXT,
  resume_object_key TEXT NOT NULL,
  resume_filename TEXT NOT NULL,
  resume_mime TEXT NOT NULL,
  resume_size_bytes INTEGER NOT NULL,
  consent_role_eval INTEGER NOT NULL,
  consent_talent_pool INTEGER NOT NULL DEFAULT 0,
  consent_notice_version TEXT NOT NULL,
  retention_expires_at INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW', 'REVIEWING', 'SHORTLISTED', 'REJECTED', 'HIRED')),
  internal_notes TEXT,
  anonymized_at INTEGER,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS business_enquiries (
  id TEXT PRIMARY KEY NOT NULL,
  service_intent TEXT NOT NULL CHECK (service_intent IN ('TALENT_ACQUISITION', 'RPO_GCC', 'CONTRACT_STAFFING', 'HR_ADVISORY', 'GENERAL')),
  geography TEXT NOT NULL CHECK (geography IN ('INDIA', 'INTERNATIONAL', 'BOTH')),
  full_name TEXT NOT NULL,
  work_email TEXT NOT NULL,
  is_corporate_email INTEGER NOT NULL,
  company_name TEXT NOT NULL,
  job_title TEXT,
  phone TEXT,
  project_scope TEXT NOT NULL,
  attachment_object_key TEXT,
  attachment_filename TEXT,
  source_page TEXT NOT NULL,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  privacy_consent INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW', 'QUALIFIED', 'CONTACTED', 'ARCHIVED')),
  email_dispatched_at INTEGER,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS admin_audit_logs (
  id TEXT PRIMARY KEY NOT NULL,
  actor_id TEXT REFERENCES admin_users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_id TEXT NOT NULL,
  metadata_json TEXT,
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_internal_jobs_status_pub ON internal_jobs(status, published_at);
CREATE INDEX IF NOT EXISTS idx_job_applications_job_id ON job_applications(job_id, created_at);
CREATE INDEX IF NOT EXISTS idx_business_enquiries_status ON business_enquiries(status, created_at);
CREATE INDEX IF NOT EXISTS idx_admin_sessions_expires ON admin_sessions(expires_at);
