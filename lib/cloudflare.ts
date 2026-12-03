export interface CloudflareSendEmailMessage {
  from: string | { email: string; name?: string };
  to:
    | string
    | { email: string; name?: string }
    | Array<string | { email: string; name?: string }>;
  replyTo?: string | { email: string; name?: string };
  subject: string;
  html?: string;
  text?: string;
}

export interface CloudflareEmailBinding {
  send(message: CloudflareSendEmailMessage): Promise<{ messageId?: string }>;
}

export interface CloudflareR2Object {
  arrayBuffer(): Promise<ArrayBuffer>;
  httpMetadata?: { contentType?: string };
}

export interface CloudflareR2Binding {
  put(
    key: string,
    value: ArrayBuffer | Uint8Array | ReadableStream | string,
    options?: {
      httpMetadata?: { contentType?: string; contentDisposition?: string };
    }
  ): Promise<unknown>;
  get(key: string): Promise<CloudflareR2Object | null>;
  delete(key: string): Promise<void>;
}

export interface AptivisionCloudflareEnv {
  DB?: Parameters<typeof import("drizzle-orm/d1").drizzle>[0];
  R2_UPLOADS?: CloudflareR2Binding;
  EMAIL?: CloudflareEmailBinding;
  NEXT_PUBLIC_SITE_URL?: string;
  EMAIL_FROM?: string;
  EMAIL_NOTIFY_TO?: string;
  TURNSTILE_SECRET_KEY?: string;
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
  SUPABASE_STORAGE_BUCKET?: string;
  RESEND_API_KEY?: string;
}

export async function getCfEnv(): Promise<AptivisionCloudflareEnv | null> {
  if (process.env.LOCAL_SQLITE_PATH) {
    return null;
  }
  try {
    const mod = await import("@opennextjs/cloudflare");
    const ctx = await mod.getCloudflareContext({ async: true });
    return (ctx?.env as unknown as AptivisionCloudflareEnv) ?? null;
  } catch {
    return null;
  }
}
