import { siteConfig } from "@/config/site";
import { getCfEnv } from "@/lib/cloudflare";

export interface EmailSendResult {
  dispatched: boolean;
  mode: "cloudflare_email" | "local_simulated";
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
  const fromEmail = env?.EMAIL_FROM || process.env.EMAIL_FROM || siteConfig.contact.consultEmail;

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
      return {
        dispatched: false,
        mode: "cloudflare_email",
        error: err instanceof Error ? err.message : "Cloudflare Email send failed",
      };
    }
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
