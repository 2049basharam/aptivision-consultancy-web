import { getCfEnv } from "@/lib/cloudflare";

export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp?: string | null
): Promise<boolean> {
  const env = await getCfEnv();
  const secret = env?.TURNSTILE_SECRET_KEY || process.env.TURNSTILE_SECRET_KEY;

  // Allow local/test runs when Turnstile secret is not configured
  if (!secret) {
    return true;
  }
  if (!token) {
    return false;
  }

  try {
    const body = new URLSearchParams({ secret, response: token });
    if (remoteIp) body.set("remoteip", remoteIp);

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}
