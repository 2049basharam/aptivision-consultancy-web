import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { hashPassword, verifyPassword } from "../lib/auth";
import {
  careerApplySchema,
  enquirySchema,
  isCorporateEmail,
  jobInputSchema,
  validateUploadedDocument,
} from "../lib/validators";

describe("Validators & Security", () => {
  it("flags freemail vs corporate domains accurately", () => {
    assert.equal(isCorporateEmail("cto@acme-enterprise.com"), true);
    assert.equal(isCorporateEmail("Rakshith@aptivisiontechnologies.com"), true);
    assert.equal(isCorporateEmail("candidate@gmail.com"), false);
    assert.equal(isCorporateEmail("user@yahoo.co.in"), false);
  });

  it("validates B2B consultation enquiry schema", () => {
    const valid = enquirySchema.safeParse({
      serviceIntent: "RPO_GCC",
      geography: "BOTH",
      fullName: "Ananya Sharma",
      workEmail: "ananya@acme.io",
      companyName: "Acme Global Systems",
      jobTitle: "VP Talent Acquisition",
      phone: "+91 9876543210",
      projectScope: "Hiring 25 senior platform engineers in Hyderabad over Q3.",
      sourcePage: "/contact",
      privacyConsent: true,
    });
    assert.equal(valid.success, true);

    const missingConsent = enquirySchema.safeParse({
      serviceIntent: "TALENT_ACQUISITION",
      geography: "INDIA",
      fullName: "Test User",
      workEmail: "test@company.com",
      companyName: "Company",
      projectScope: "Hiring 3 staff engineers.",
      sourcePage: "/contact",
      privacyConsent: false,
    });
    assert.equal(missingConsent.success, false);
  });

  it("requires explicit DPDP role evaluation consent on career applications", () => {
    const noConsent = careerApplySchema.safeParse({
      jobId: "job-1",
      fullName: "Rahul Verma",
      email: "rahul@example.com",
      phone: "+91 9811122233",
      city: "Hyderabad",
      consentRoleEval: false,
      consentTalentPool: false,
    });
    assert.equal(noConsent.success, false);
  });

  it("rejects spoofed executable or invalid bytes disguised as PDF", async () => {
    const fakePdf = new File(
      [new TextEncoder().encode("MZ\x90\x00not-a-pdf")],
      "resume.pdf",
      { type: "application/pdf" }
    );
    const res = await validateUploadedDocument(fakePdf);
    assert.equal(res.ok, false);
  });

  it("accepts valid PDF magic-byte header", async () => {
    const validPdf = new File(
      [new TextEncoder().encode("%PDF-1.7\n1 0 obj\n<<>>\nendobj\n")],
      "candidate_cv.pdf",
      { type: "application/pdf" }
    );
    const res = await validateUploadedDocument(validPdf);
    assert.equal(res.ok, true);
    if (res.ok) {
      assert.equal(res.data.mimeType, "application/pdf");
    }
  });

  it("accepts valid DOCX (PK zip magic-byte + word/ marker) header", async () => {
    const header = new Uint8Array([0x50, 0x4b, 0x03, 0x04]);
    const body = new TextEncoder().encode("word/document.xml");
    const pkBytes = new Uint8Array(header.length + body.length);
    pkBytes.set(header, 0);
    pkBytes.set(body, header.length);
    const validDocx = new File([pkBytes], "profile.docx", {
      type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    });
    const res = await validateUploadedDocument(validDocx);
    assert.equal(res.ok, true);
  });

  it("validates internal job slug formatting", () => {
    const ok = jobInputSchema.safeParse({
      title: "Principal HR Advisor",
      slug: "principal-hr-advisor",
      department: "HR Advisory",
      location: "Hyderabad",
      workMode: "HYBRID",
      employmentType: "FULL_TIME",
      summary: "Lead client HR transformation mandates across India and MENA.",
      descriptionMd: "Detailed role responsibilities for client advisory engagements.",
      requirementsMd: "8+ years in HR consulting and compliance architecture.",
      status: "DRAFT",
    });
    assert.equal(ok.success, true);
  });

  it("hashes and verifies passwords with Web Crypto PBKDF2", async () => {
    const hash = await hashPassword("StrongEnterprisePass!2026");
    assert.equal(hash.startsWith("pbkdf2_sha256$100000$"), true);
    assert.equal(await verifyPassword("StrongEnterprisePass!2026", hash), true);
    assert.equal(await verifyPassword("WrongPassword", hash), false);
  });
});
