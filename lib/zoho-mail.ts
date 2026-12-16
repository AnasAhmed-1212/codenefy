import nodemailer from "nodemailer";

export function getZohoMailConfig() {
  const host = process.env.ZOHO_SMTP_HOST?.trim();
  const user = process.env.ZOHO_SMTP_USER?.trim();
  const password = process.env.ZOHO_SMTP_PASSWORD?.trim();
  const port = Number(process.env.ZOHO_SMTP_PORT?.trim() || "465");

  if (!host || !user || !password || (port !== 465 && port !== 587)) return;

  const to = process.env.CONTACT_TO_EMAIL?.trim() || user;
  return { host, port, user, password, to };
}

type ZohoMailConfig = NonNullable<ReturnType<typeof getZohoMailConfig>>;

export async function sendZohoMail(
  config: ZohoMailConfig,
  message: { replyTo: string; subject: string; text: string },
) {
  const transport = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    requireTLS: config.port === 587,
    auth: { user: config.user, pass: config.password },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 10_000,
  });

  const result = await transport.sendMail({
    from: { name: "Codenefy", address: config.user },
    to: config.to,
    ...message,
  });
  if (result.accepted.length === 0 || result.rejected.length > 0) {
    throw new Error("Zoho SMTP did not accept the enquiry for every recipient.");
  }
}
