import { z } from "zod";

const FREE_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "outlook.com",
  "hotmail.com",
  "live.com",
  "yahoo.com",
  "yahoo.co.in",
  "icloud.com",
  "proton.me",
  "protonmail.com",
  "rediffmail.com",
]);

export function isCorporateEmail(email: string): boolean {
  const domain = email.trim().toLowerCase().split("@")[1] ?? "";
  return Boolean(domain) && !FREE_EMAIL_DOMAINS.has(domain);
}

export const enquirySchema = z.object({
  serviceIntent: z.enum([
    "TALENT_ACQUISITION",
    "RPO_GCC",
    "CONTRACT_STAFFING",
    "HR_ADVISORY",
    "GENERAL",
  ]),
  geography: z.enum(["INDIA", "INTERNATIONAL", "BOTH"]),
  fullName: z.string().trim().min(2, "Please enter your full name").max(120),
  workEmail: z.string().trim().email("Please enter a valid email address").max(180),
  companyName: z.string().trim().min(2, "Please enter your company name").max(160),
  jobTitle: z.string().trim().max(120).optional().or(z.literal("")),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  projectScope: z
    .string()
    .trim()
    .min(15, "Please share a brief overview (at least 15 characters)")
    .max(3000),
  sourcePage: z.string().trim().max(255).default("/contact"),
  utmSource: z.string().trim().max(120).optional().or(z.literal("")),
  utmMedium: z.string().trim().max(120).optional().or(z.literal("")),
  utmCampaign: z.string().trim().max(120).optional().or(z.literal("")),
  privacyConsent: z.literal(true, {
    errorMap: () => ({ message: "Consent is required to process your enquiry." }),
  }),
  website: z.string().max(0).optional(), // honeypot
  turnstileToken: z.string().optional(),
});

export const careerApplySchema = z.object({
  jobId: z.string().trim().min(1).optional().nullable(),
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Valid email address is required").max(180),
  phone: z.string().trim().min(7, "Phone number is required").max(40),
  city: z.string().trim().min(2, "Current city is required").max(120),
  linkedinUrl: z
    .string()
    .trim()
    .url("Please enter a valid URL (including https://)")
    .max(255)
    .optional()
    .or(z.literal("")),
  coverNote: z.string().trim().max(2000).optional().or(z.literal("")),
  consentRoleEval: z.literal(true, {
    errorMap: () => ({
      message: "You must consent to application processing for this role.",
    }),
  }),
  consentTalentPool: z.boolean().default(false),
  website: z.string().max(0).optional(), // honeypot
  turnstileToken: z.string().optional(),
});

export const jobInputSchema = z.object({
  title: z.string().trim().min(3, "Job title is required").max(140),
  slug: z
    .string()
    .trim()
    .min(3)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens"),
  department: z.string().trim().min(2).max(80),
  location: z.string().trim().min(2).max(120),
  workMode: z.enum(["ONSITE", "HYBRID", "REMOTE"]),
  employmentType: z.enum(["FULL_TIME", "CONTRACT", "INTERNSHIP"]),
  compensationBand: z.string().trim().max(120).optional().or(z.literal("")),
  summary: z.string().trim().min(20).max(500),
  descriptionMd: z.string().trim().min(30).max(15000),
  requirementsMd: z.string().trim().min(20).max(10000),
  status: z.enum(["DRAFT", "PUBLISHED", "UNPUBLISHED", "ARCHIVED"]).default("DRAFT"),
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8).max(128),
});

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export interface ValidatedDocument {
  bytes: Uint8Array;
  mimeType: string;
  extension: "pdf" | "docx";
  safeFilename: string;
}

export async function validateUploadedDocument(
  file: File
): Promise<{ ok: true; data: ValidatedDocument } | { ok: false; error: string }> {
  if (!file || file.size === 0) {
    return { ok: false, error: "Uploaded file is empty." };
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return { ok: false, error: "File exceeds the 5 MB maximum limit." };
  }

  const originalName = (file.name || "document").toLowerCase();
  if (originalName.endsWith(".docm") || originalName.endsWith(".exe") || originalName.endsWith(".js")) {
    return { ok: false, error: "Unsupported or macro-enabled file format." };
  }

  const buffer = new Uint8Array(await file.arrayBuffer());

  // PDF magic bytes: %PDF-
  const isPdfMagic =
    buffer.length >= 5 &&
    buffer[0] === 0x25 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x44 &&
    buffer[3] === 0x46 &&
    buffer[4] === 0x2d;

  if (originalName.endsWith(".pdf") && isPdfMagic) {
    return {
      ok: true,
      data: {
        bytes: buffer,
        mimeType: "application/pdf",
        extension: "pdf",
        safeFilename: sanitizeFilename(file.name, "pdf"),
      },
    };
  }

  // DOCX magic bytes: PK\x03\x04 ZIP header + word/ entry marker
  const isZipMagic =
    buffer.length >= 4 &&
    buffer[0] === 0x50 &&
    buffer[1] === 0x4b &&
    buffer[2] === 0x03 &&
    buffer[3] === 0x04;

  if (originalName.endsWith(".docx") && isZipMagic) {
    const asciiPreview = new TextDecoder("latin1").decode(buffer.subarray(0, Math.min(buffer.length, 65536)));
    if (asciiPreview.includes("word/") || asciiPreview.includes("[Content_Types].xml")) {
      return {
        ok: true,
        data: {
          bytes: buffer,
          mimeType:
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          extension: "docx",
          safeFilename: sanitizeFilename(file.name, "docx"),
        },
      };
    }
  }

  return {
    ok: false,
    error: "Invalid file. Please upload a genuine PDF or DOCX document (max 5 MB).",
  };
}

function sanitizeFilename(name: string, ext: string): string {
  const base = name
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-zA-Z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "document"}.${ext}`;
}
