import { siteConfig } from "@/config/site";
import { getCfEnv } from "@/lib/cloudflare";

export interface EmailSendResult {
  dispatched: boolean;
  mode: "cloudflare_email" | "resend_api" | "local_simulated";
  messageId?: string;
  error?: string;
}

export async function sendTransactionalEmail(params: {
  to: string | { email: string; name?: string };
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
}): Promise<EmailSendResult> {
  const env = await getCfEnv();
  const fromEmail =
    env?.EMAIL_FROM || process.env.EMAIL_FROM || siteConfig.contact.consultEmail;

  let lastError: string | undefined;

  if (env?.EMAIL) {
    try {
      const res = await env.EMAIL.send({
        from: { email: fromEmail, name: siteConfig.name },
        to: params.to,
        ...(params.replyTo ? { replyTo: params.replyTo } : {}),
        subject: params.subject,
        html: params.html,
        text: params.text,
      });
      return {
        dispatched: true,
        mode: "cloudflare_email",
        messageId: res?.messageId,
      };
    } catch (err) {
      lastError =
        err instanceof Error ? err.message : "Cloudflare Email send failed";
    }
  }

  const resendKey = env?.RESEND_API_KEY || process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const toAddress =
        typeof params.to === "string"
          ? params.to
          : params.to.name
            ? `${params.to.name} <${params.to.email}>`
            : params.to.email;
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `${siteConfig.name} <${fromEmail}>`,
          to: [toAddress],
          ...(params.replyTo ? { reply_to: params.replyTo } : {}),
          subject: params.subject,
          html: params.html,
          text: params.text,
        }),
      });
      if (res.ok) {
        const json = (await res.json().catch(() => ({}))) as { id?: string };
        return {
          dispatched: true,
          mode: "resend_api",
          messageId: json.id,
        };
      }
      lastError = `Resend HTTP ${res.status}`;
    } catch (err) {
      lastError = err instanceof Error ? err.message : "Resend send failed";
    }
  }

  if (env?.EMAIL && lastError) {
    return {
      dispatched: false,
      mode: "cloudflare_email",
      error: lastError,
    };
  }

  // Local Node dev / test environment without Cloudflare send_email binding
  return {
    dispatched: true,
    mode: "local_simulated",
    messageId: `local-${crypto.randomUUID()}`,
  };
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
