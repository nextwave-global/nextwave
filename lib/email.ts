import Sequenzy from "sequenzy";

export interface RegistrationEmailOptions {
  email: string;
  fullName: string;
  eventTitle: string;
  eventDate: string;
  eventVenue: string;
  meetingToken?: string | null;
  idempotencyKey: string;
  requiresPayment: boolean;
  paymentAmount?: string | null;
  paymentReference?: string | null;
  bankName?: string | null;
  accountName?: string | null;
  accountNumber?: string | null;
  paymentInstructions?: string | null;
}

export interface ConfirmationEmailOptions {
  email: string;
  fullName: string;
  eventTitle: string;
  eventDate: string;
  eventVenue: string;
  meetingToken?: string | null;
  idempotencyKey: string;
}

export async function sendRegistrationEmail(
  options: RegistrationEmailOptions,
): Promise<void> {
  const paymentDetails = options.requiresPayment
    ? `
      <h3>Payment instructions</h3>
      ${emailRow("Amount", options.paymentAmount)}
      ${emailRow("Bank", options.bankName)}
      ${emailRow("Account name", options.accountName)}
      ${emailRow("Account number", options.accountNumber)}
      ${emailRow("Payment reference", options.paymentReference)}
      ${options.paymentInstructions ? `<p>${escapeHtml(options.paymentInstructions)}</p>` : ""}
      <p>Your meeting access link will be sent after your payment is verified.</p>
    `
    : meetingLink(options.meetingToken);

  const heading = options.requiresPayment
    ? "Registration received"
    : "Registration confirmed";
  const statusText = options.requiresPayment
    ? "Your registration is saved. Complete the payment details below to secure your spot."
    : "You're registered. Use the link below to join the meeting.";

  await sendEmail({
    to: options.email,
    subject: `${heading}: ${options.eventTitle}`,
    idempotencyKey: options.idempotencyKey,
    body: `
      <h2>${heading}</h2>
      <p>Hi ${escapeHtml(options.fullName)},</p>
      <p>${statusText}</p>
      ${eventDetails(options)}
      ${paymentDetails}
      <p>— NextWave Global</p>
    `,
  });
}

export async function sendConfirmationEmail(
  options: ConfirmationEmailOptions,
): Promise<void> {
  await sendEmail({
    to: options.email,
    subject: `Payment Confirmed: ${options.eventTitle}`,
    idempotencyKey: options.idempotencyKey,
    body: `
      <h2>Payment confirmed!</h2>
      <p>Hi ${escapeHtml(options.fullName)},</p>
      <p>Your payment for <strong>${escapeHtml(options.eventTitle)}</strong> has been verified.</p>
      ${eventDetails(options)}
      ${meetingLink(options.meetingToken)}
      <p>See you there!</p>
      <p>— NextWave Global</p>
    `,
  });
}

async function sendEmail(options: {
  to: string;
  subject: string;
  idempotencyKey: string;
  body: string;
}): Promise<void> {
  const apiKey = process.env.SEQUENZY_API_KEY;
  if (!apiKey) throw new Error("SEQUENZY_API_KEY is not configured");

  const from = process.env.SEQUENZY_FROM_EMAIL?.trim();
  const client = new Sequenzy({ apiKey });

  const result: unknown = await client.transactional.send({
    to: options.to,
    subject: options.subject,
    body: emailShell(options.body),
    idempotencyKey: options.idempotencyKey,
    ...(from ? { from } : {}),
  });

  const failure = extractFailure(result);
  if (failure) throw new Error(`Sequenzy rejected the email: ${failure}`);
  console.info(`[email] sent "${options.subject}" to ${options.to}`);
}

function extractFailure(result: unknown): string | null {
  if (typeof result !== "object" || result === null) return null;
  const r = result as Record<string, unknown>;
  if (r.error) {
    return typeof r.error === "string" ? r.error : JSON.stringify(r.error);
  }
  if (r.success === false) return JSON.stringify(r);
  return null;
}

function appBaseUrl(): string {
  return (
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.NEXT_PUBLIC_BASE_URL ||
    "https://nextwaveglobal.vercel.app"
  ).replace(/\/$/, "");
}

function eventDetails(options: {
  eventTitle: string;
  eventDate: string;
  eventVenue: string;
}): string {
  return `
    <div style="background:#f4f4f4;padding:15px;border-radius:8px;margin:20px 0;">
      <p><strong>Event:</strong> ${escapeHtml(options.eventTitle)}</p>
      <p><strong>When:</strong> ${escapeHtml(options.eventDate)}</p>
      <p><strong>Where:</strong> ${escapeHtml(options.eventVenue)}</p>
    </div>
  `;
}

function meetingLink(meetingToken?: string | null): string {
  if (!meetingToken) return "";
  // Points at the gated API route (the old /meeting/<token> page never existed)
  const href = `${appBaseUrl()}/api/meeting/${encodeURIComponent(meetingToken)}`;
  return `<p><a href="${escapeHtml(href)}" style="background:#c9a84c;color:#000;padding:10px 20px;text-decoration:none;border-radius:5px;font-weight:bold;display:inline-block;">Join Meeting</a></p>`;
}

function emailRow(label: string, value?: string | null): string {
  if (!value) return "";
  return `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`;
}

function emailShell(content: string): string {
  return `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#333;">
      ${content}
    </div>
  `;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}
