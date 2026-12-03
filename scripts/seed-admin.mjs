import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const sqliteModule = process.getBuiltinModule("node:sqlite");
if (!sqliteModule) {
  throw new Error("Node 22+ built-in node:sqlite module is required.");
}

const { DatabaseSync } = sqliteModule;

function toHex(bytes) {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function hashPassword(password) {
  const iterations = 120_000;
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const derived = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
    keyMaterial,
    256
  );
  return `pbkdf2_sha256$${iterations}$${toHex(salt)}$${toHex(new Uint8Array(derived))}`;
}

async function main() {
  const dbPath =
    process.env.LOCAL_SQLITE_PATH ||
    process.env.LOCAL_DB_PATH ||
    path.join(process.cwd(), ".data", "aptivision.db");
  const email = (
    process.env.ADMIN_SEED_EMAIL || "Rakshith@aptivisiontechnologies.com"
  )
    .trim()
    .toLowerCase();
  const name = (process.env.ADMIN_SEED_NAME || "Rakshith Patalay").trim();
  const password = process.env.ADMIN_SEED_PASSWORD;

  if (!password || password.length < 10) {
    console.error(
      "Error: ADMIN_SEED_PASSWORD env var must be set (minimum 10 characters)."
    );
    process.exit(1);
  }

  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  const initSqlPath = path.join(
    process.cwd(),
    "drizzle",
    "migrations",
    "0000_init.sql"
  );
  if (fs.existsSync(initSqlPath)) {
    db.exec(fs.readFileSync(initSqlPath, "utf8"));
  }

  const passwordHash = await hashPassword(password);
  const now = Date.now();
  const existing = db
    .prepare("SELECT id FROM admin_users WHERE email = ? LIMIT 1")
    .get(email);

  if (existing) {
    db.prepare(
      "UPDATE admin_users SET name = ?, password_hash = ?, role = 'SUPER_ADMIN', is_active = 1 WHERE id = ?"
    ).run(name, passwordHash, existing.id);
    console.log(`Updated SUPER_ADMIN user: ${email}`);
  } else {
    db.prepare(
      "INSERT INTO admin_users (id, email, name, password_hash, role, is_active, created_at) VALUES (?, ?, ?, ?, 'SUPER_ADMIN', 1, ?)"
    ).run(crypto.randomUUID(), email, name, passwordHash, now);
    console.log(`Created SUPER_ADMIN user: ${email}`);
  }

  if (process.argv.includes("--with-sample-jobs")) {
    const sampleSlug = "senior-talent-partner-gcc";
    const existingJob = db
      .prepare("SELECT id FROM internal_jobs WHERE slug = ? LIMIT 1")
      .get(sampleSlug);
    if (!existingJob) {
      db.prepare(
        `INSERT INTO internal_jobs (
          id, slug, title, department, location, work_mode, employment_type,
          compensation_band, summary, description_md, requirements_md,
          status, published_at, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PUBLISHED', ?, ?, ?)`
      ).run(
        crypto.randomUUID(),
        sampleSlug,
        "Senior Talent Partner — Technology & GCC Practice",
        "Executive Search & GCC Hiring",
        "Hyderabad, India",
        "HYBRID",
        "FULL_TIME",
        "Competitive + Performance Incentives",
        "Lead senior engineering and leadership mandates for global capability centres expanding across India.",
        "Partner directly with CTOs, VP Engineering leaders, and HR heads to scope technical mandates, calibrate market benchmarks, and deliver structured shortlists.",
        "5+ years in technical executive search or GCC hiring; strong stakeholder communication; proven track record closing Staff/Principal and Director-level mandates.",
        now,
        now,
        now
      );
      console.log(`Seeded sample published vacancy: ${sampleSlug}`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
