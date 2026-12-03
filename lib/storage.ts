import { getCfEnv, type AptivisionCloudflareEnv } from "@/lib/cloudflare";

function getBuiltinModule<T>(id: string): T | null {
  const proc = (
    globalThis as { process?: { getBuiltinModule?: (m: string) => T } }
  ).process;
  return proc?.getBuiltinModule ? proc.getBuiltinModule(id) : null;
}

function getSupabaseStorageConfig(env: AptivisionCloudflareEnv | null) {
  const url = (env?.SUPABASE_URL || process.env.SUPABASE_URL || "").replace(
    /\/+$/,
    ""
  );
  const serviceKey =
    env?.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  const bucket =
    env?.SUPABASE_STORAGE_BUCKET ||
    process.env.SUPABASE_STORAGE_BUCKET ||
    "aptivision-uploads";

  if (!url || !serviceKey) return null;
  return { url, serviceKey, bucket };
}

export async function storePrivateDocument(params: {
  folder: "resumes" | "enquiries";
  extension: string;
  bytes: Uint8Array;
  mimeType: string;
  originalFilename: string;
}): Promise<{ objectKey: string; storageMode: "supabase" | "r2" | "local" }> {
  const objectKey = `${params.folder}/${crypto.randomUUID()}.${params.extension}`;
  const env = await getCfEnv();

  const supabase = getSupabaseStorageConfig(env);
  if (supabase) {
    const endpoint = `${supabase.url}/storage/v1/object/${supabase.bucket}/${objectKey}`;
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${supabase.serviceKey}`,
        apikey: supabase.serviceKey,
        "Content-Type": params.mimeType,
        "x-upsert": "true",
      },
      body: new Blob([new Uint8Array(params.bytes)], { type: params.mimeType }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(
        `Supabase Storage upload failed (${res.status}): ${errText.slice(0, 200)}`
      );
    }
    return { objectKey, storageMode: "supabase" };
  }

  if (env?.R2_UPLOADS) {
    await env.R2_UPLOADS.put(objectKey, params.bytes, {
      httpMetadata: {
        contentType: params.mimeType,
        contentDisposition: `attachment; filename="${params.originalFilename}"`,
      },
    });
    return { objectKey, storageMode: "r2" };
  }

  const fs = getBuiltinModule<typeof import("node:fs")>("node:fs");
  const path = getBuiltinModule<typeof import("node:path")>("node:path");
  if (!fs || !path) {
    throw new Error(
      "No remote storage configured (SUPABASE_URL/SUPABASE_SERVICE_ROLE_KEY or R2_UPLOADS) and Node filesystem not accessible."
    );
  }

  const baseDir = path.resolve(process.env.LOCAL_UPLOAD_DIR || ".data/uploads");
  const targetPath = path.join(baseDir, objectKey);
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, params.bytes);
  return { objectKey, storageMode: "local" };
}

export async function readPrivateDocument(
  objectKey: string
): Promise<{ bytes: Uint8Array; contentType?: string } | null> {
  // Prevent path traversal
  if (!objectKey || objectKey.includes("..") || objectKey.startsWith("/")) {
    return null;
  }

  const env = await getCfEnv();

  const supabase = getSupabaseStorageConfig(env);
  if (supabase) {
    const endpoint = `${supabase.url}/storage/v1/object/authenticated/${supabase.bucket}/${objectKey}`;
    const res = await fetch(endpoint, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${supabase.serviceKey}`,
        apikey: supabase.serviceKey,
      },
    });
    if (!res.ok) return null;
    return {
      bytes: new Uint8Array(await res.arrayBuffer()),
      contentType: res.headers.get("content-type") ?? undefined,
    };
  }

  if (env?.R2_UPLOADS) {
    const obj = await env.R2_UPLOADS.get(objectKey);
    if (!obj) return null;
    return {
      bytes: new Uint8Array(await obj.arrayBuffer()),
      contentType: obj.httpMetadata?.contentType,
    };
  }

  const fs = getBuiltinModule<typeof import("node:fs")>("node:fs");
  const path = getBuiltinModule<typeof import("node:path")>("node:path");
  if (!fs || !path) return null;

  const baseDir = path.resolve(process.env.LOCAL_UPLOAD_DIR || ".data/uploads");
  const targetPath = path.resolve(baseDir, objectKey);
  if (!targetPath.startsWith(baseDir) || !fs.existsSync(targetPath)) {
    return null;
  }
  return { bytes: new Uint8Array(fs.readFileSync(targetPath)) };
}

export async function deletePrivateDocument(objectKey: string): Promise<void> {
  if (!objectKey || objectKey.includes("..")) return;
  const env = await getCfEnv();

  const supabase = getSupabaseStorageConfig(env);
  if (supabase) {
    const endpoint = `${supabase.url}/storage/v1/object/${supabase.bucket}/${objectKey}`;
    await fetch(endpoint, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${supabase.serviceKey}`,
        apikey: supabase.serviceKey,
      },
    }).catch(() => undefined);
    return;
  }

  if (env?.R2_UPLOADS) {
    await env.R2_UPLOADS.delete(objectKey);
    return;
  }

  const fs = getBuiltinModule<typeof import("node:fs")>("node:fs");
  const path = getBuiltinModule<typeof import("node:path")>("node:path");
  if (!fs || !path) return;
  const baseDir = path.resolve(process.env.LOCAL_UPLOAD_DIR || ".data/uploads");
  const targetPath = path.resolve(baseDir, objectKey);
  if (targetPath.startsWith(baseDir) && fs.existsSync(targetPath)) {
    fs.unlinkSync(targetPath);
  }
}
