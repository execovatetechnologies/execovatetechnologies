import "server-only";

/**
 * Outbound email for consultation enquiries.
 *
 * Delivery goes through Resend's HTTP API, which needs no SDK — one `fetch` is
 * fewer moving parts than a dependency. Every value comes from the environment;
 * nothing about the account lives in this repository.
 *
 * Required environment variables:
 *   RESEND_API_KEY     server-side API key
 *   CONTACT_TO_EMAIL   inbox that receives enquiries
 *   CONTACT_FROM_EMAIL verified sender on the Resend account
 */

const RESEND_ENDPOINT = "https://api.resend.com/emails";

export type MailResult =
  | { status: "sent" }
  /** Delivery is not configured on this deployment. */
  | { status: "unconfigured"; missing: string[] }
  | { status: "failed"; detail: string };

type Enquiry = {
  name: string;
  email: string;
  company: string;
  message: string;
  /** Set from the request when available, used for triage only. */
  submittedAt: string;
};

function readConfig() {
  const config = {
    apiKey: process.env.RESEND_API_KEY,
    to: process.env.CONTACT_TO_EMAIL,
    from: process.env.CONTACT_FROM_EMAIL,
  };

  const missing = Object.entries(config)
    .filter(([, value]) => !value)
    .map(([key]) => key);

  return { config, missing };
}

/** True when this deployment can actually deliver an enquiry. */
export function mailerConfigured() {
  return readConfig().missing.length === 0;
}

export async function sendEnquiry(enquiry: Enquiry): Promise<MailResult> {
  const { config, missing } = readConfig();

  if (missing.length || !config.apiKey || !config.to || !config.from) {
    console.warn(
      `[contact] Email delivery is not configured. Missing: ${missing.join(", ")}`,
    );
    return { status: "unconfigured", missing };
  }

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        reply_to: enquiry.email,
        subject: `Consultation enquiry — ${enquiry.company || enquiry.name}`,
        text: asPlainText(enquiry),
      }),
      // Enquiries must never be served from a cache layer.
      cache: "no-store",
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error(`[contact] Resend rejected the request: ${response.status} ${detail}`);
      return { status: "failed", detail: `Provider responded ${response.status}` };
    }

    return { status: "sent" };
  } catch (error) {
    console.error("[contact] Enquiry delivery threw", error);
    return {
      status: "failed",
      detail: error instanceof Error ? error.message : "Unknown transport error",
    };
  }
}

function asPlainText({ name, email, company, message, submittedAt }: Enquiry) {
  return [
    `Name:     ${name}`,
    `Email:    ${email}`,
    `Company:  ${company || "—"}`,
    `Received: ${submittedAt}`,
    "",
    "What they need help with:",
    message,
  ].join("\n");
}
