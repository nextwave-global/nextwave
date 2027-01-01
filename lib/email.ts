import "server-only";
import Sequenzy from "sequenzy";
import { SITE } from "@/lib/site";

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
  receiptUrl?: string | null;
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

export interface AdminNotificationOptions {
  fullName: string;
  email: string;
  phone?: string | null;
  eventTitle: string;
  eventDate: string;
  requiresPayment: boolean;
  idempotencyKey: string;
}

export interface ApplicationEmailOptions {
  fullName: string;
  email: string;
  roleTitle: string;
  idempotencyKey: string;
}

export interface InterviewEmailOptions extends ApplicationEmailOptions {
  date: string;
  time: string;
  /** A meeting link or a physical place */
  place: string;
  message: string;
}

/* ---------- public API ---------- */

export async function sendRegistrationEmail(
  o: RegistrationEmailOptions,
): Promise<void> {
  const heading = o.requiresPayment
    ? "Registration received"
    : "Registration confirmed";
  const intro = o.requiresPayment
    ? "Your spot is reserved. Complete the payment below to secure it."
    : "You're registered. We can't wait to see you there.";

  const payment = o.requiresPayment
    ? `
      ${section("Payment details", [
        ["Amount", o.paymentAmount],
        ["Bank", o.bankName],
        ["Account name", o.accountName],
        ["Account number", o.accountNumber],
        ["Reference", o.paymentReference],
      ])}
      <p>Use your reference as the transfer description so we can match your payment.</p>
      ${o.paymentInstructions ? `<p>${escapeHtml(o.paymentInstructions)}</p>` : ""}
      ${
        o.receiptUrl
          ? `<p style="text-align:center;margin:24px 0 8px;"><a href="${escapeHtml(o.receiptUrl)}" style="${WHATSAPP_BUTTON}">Send your receipt on WhatsApp</a></p>
             <p style="text-align:center;font-size:12px;color:#6b7280;margin-top:0;">After paying, send us your receipt to get verified faster.</p>`
          : ""
      }
      <p>Once your payment is verified, we'll email your personal meeting link.</p>`
    : meetingButton(o.meetingToken);

  await sendEmail({
    to: o.email,
    subject: `${heading}: ${o.eventTitle}`,
    idempotencyKey: o.idempotencyKey,
    html: shell(`
      <h2>${heading}</h2>
      <p>Hi ${escapeHtml(o.fullName)},</p>
      <p>${intro}</p>
      ${eventBox(o)}
      ${payment}
    `),
  });
}

export async function sendConfirmationEmail(
  o: ConfirmationEmailOptions,
): Promise<void> {
  await sendEmail({
    to: o.email,
    subject: `Payment confirmed: ${o.eventTitle}`,
    idempotencyKey: o.idempotencyKey,
    html: shell(`
      <h2>Payment confirmed 🎉</h2>
      <p>Hi ${escapeHtml(o.fullName)},</p>
      <p>Your payment for <strong>${escapeHtml(o.eventTitle)}</strong> has been verified.</p>
      ${eventBox(o)}
      ${meetingButton(o.meetingToken)}
      <p style="font-size:12px;color:#6b7280">This link is personal to you. Please don't share it.</p>
    `),
  });
}

export async function sendReminderEmail(
  o: ConfirmationEmailOptions,
): Promise<void> {
  await sendEmail({
    to: o.email,
    subject: `Reminder: ${o.eventTitle} starts soon`,
    idempotencyKey: o.idempotencyKey,
    html: shell(`
      <h2>See you soon ⏰</h2>
      <p>Hi ${escapeHtml(o.fullName)},</p>
      <p><strong>${escapeHtml(o.eventTitle)}</strong> starts within the next 24 hours.</p>
      ${eventBox(o)}
      ${meetingButton(o.meetingToken)}
      <p style="font-size:12px;color:#6b7280">This link is personal to you. Please don't share it.</p>
    `),
  });
}

export async function sendAdminNotification(
  o: AdminNotificationOptions,
): Promise<void> {
  const html = shell(`
    <h2>New registration</h2>
    ${section("Attendee", [
      ["Name", o.fullName],
      ["Email", o.email],
      ["Phone", o.phone],
      ["Event", o.eventTitle],
      ["Date", o.eventDate],
      ["Payment", o.requiresPayment ? "Awaiting payment" : "Free event"],
    ])}
    <p><a href="${escapeHtml(appBaseUrl())}/admin" style="${BUTTON}">Open dashboard</a></p>
  `);

  await sendToAdmins({
    subject: `New registration: ${o.fullName} (${o.eventTitle})`,
    idempotencyKey: o.idempotencyKey,
    html,
  });
}

async function sendToAdmins(o: {
  subject: string;
  html: string;
  idempotencyKey: string;
}): Promise<void> {
  const admins = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  // One send per admin so each gets its own idempotency key
  await Promise.all(
    admins.map((admin, i) =>
      sendEmail({ ...o, to: admin, idempotencyKey: `${o.idempotencyKey}:${i}` }),
    ),
  );
}

export async function sendApplicationReceivedEmail(
  o: ApplicationEmailOptions,
): Promise<void> {
  await sendEmail({
    to: o.email,
    subject: `Application received: ${o.roleTitle}`,
    idempotencyKey: o.idempotencyKey,
    html: shell(`
      <h2>We've got your application</h2>
      <p>Hi ${escapeHtml(o.fullName)},</p>
      <p>Thank you for applying to join NextWave Global as <strong>${escapeHtml(o.roleTitle)}</strong>.</p>
      <p>Our team will review your application and contact you using the details you gave us.</p>
    `),
  });
}

export async function sendApplicationAdminNotification(
  o: ApplicationEmailOptions,
): Promise<void> {
  await sendToAdmins({
    subject: `New application: ${o.fullName} (${o.roleTitle})`,
    idempotencyKey: o.idempotencyKey,
    html: shell(`
      <h2>New application</h2>
      ${section("Applicant", [
        ["Name", o.fullName],
        ["Email", o.email],
        ["Role", o.roleTitle],
      ])}
      <p><a href="${escapeHtml(appBaseUrl())}/admin/applications" style="${BUTTON}">Review application</a></p>
    `),
  });
}

export async function sendInterviewEmail(
  o: InterviewEmailOptions,
): Promise<void> {
  const isLink = /^https?:\/\/\S+$/i.test(o.place);
  const message = escapeHtml(o.message).replace(/\r?\n/g, "<br>");

  await sendEmail({
    to: o.email,
    subject: `Interview invitation: ${o.roleTitle}`,
    idempotencyKey: o.idempotencyKey,
    html: shell(`
      <h2>You're invited to an interview</h2>
      <p>Hi ${escapeHtml(o.fullName)},</p>
      <p>Thank you for applying to join NextWave Global as <strong>${escapeHtml(o.roleTitle)}</strong>. We'd like to talk with you.</p>
      ${section("Interview details", [
        ["Date", o.date],
        ["Time", o.time],
        ["Where", isLink ? "Online" : o.place],
      ])}
      ${message ? `<p>${message}</p>` : ""}
      ${
        isLink
          ? `<p style="text-align:center;margin:28px 0;"><a href="${escapeHtml(o.place)}" style="${BUTTON}">Join the interview</a></p>
             <p style="font-size:12px;color:#6b7280;word-break:break-all;">Or open this link: ${escapeHtml(o.place)}</p>`
          : ""
      }
      <p>If you can't make this time or have a question, email us at <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
    `),
  });
}

/* ---------- transport (Sequenzy) ---------- */

let client: Sequenzy | null = null;

function sequenzy(): Sequenzy {
  const apiKey = process.env.SEQUENZY_API_KEY;
  if (!apiKey) throw new Error("SEQUENZY_API_KEY is not configured");
  client ??= new Sequenzy({ apiKey });
  return client;
}

async function sendEmail(o: {
  to: string;
  subject: string;
  html: string;
  idempotencyKey: string;
}): Promise<void> {
  const from = process.env.SEQUENZY_FROM_EMAIL?.trim();

  const result: unknown = await sequenzy().transactional.send({
    to: o.to,
    subject: o.subject,
    body: o.html,
    idempotencyKey: o.idempotencyKey,
    ...(from ? { from } : {}),
  });

  // Some SDKs return a failure object instead of throwing
  const failure = extractFailure(result);
  if (failure) throw new Error(`Sequenzy rejected the email: ${failure}`);
  console.info(`[email] sent "${o.subject}" to ${o.to}`);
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

/* ---------- templates ---------- */

const BUTTON =
  "background:#b08d21;color:#ffffff;padding:12px 24px;text-decoration:none;border-radius:6px;font-weight:600;display:inline-block;";
const WHATSAPP_BUTTON =
  "background:#25D366;color:#ffffff;padding:12px 24px;text-decoration:none;border-radius:6px;font-weight:600;display:inline-block;";

function appBaseUrl(): string {
  return (
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.NEXT_PUBLIC_BASE_URL ||
    "http://localhost:3000"
  ).replace(/\/$/, "");
}

function shell(content: string): string {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:20px;background:#f5f5f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;line-height:1.6;color:#1a1a1a;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;padding:32px;">
    <div style="text-align:center;border-bottom:3px solid #b08d21;padding-bottom:16px;margin-bottom:24px;font-size:26px;font-weight:bold;">
      NextWave <span style="color:#b08d21;">Global</span>
    </div>
    ${content}
    <p style="margin-top:32px;padding-top:16px;border-top:1px solid #e5e5e5;text-align:center;color:#6b7280;font-size:12px;">
      &copy; ${new Date().getFullYear()} NextWave Global
    </p>
  </div>
</body></html>`;
}

function section(title: string, rows: [string, string | null | undefined][]) {
  const body = rows
    .filter(([, value]) => value)
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#4b5563;font-weight:600;font-size:14px;white-space:nowrap;">${escapeHtml(label)}</td><td style="padding:6px 0;font-size:14px;">${escapeHtml(String(value))}</td></tr>`,
    )
    .join("");
  return `<div style="background:#f8f9fa;border-left:4px solid #b08d21;border-radius:8px;padding:16px 20px;margin:20px 0;">
    <h3 style="margin:0 0 8px;color:#b08d21;font-size:16px;">${escapeHtml(title)}</h3>
    <table style="border-collapse:collapse;">${body}</table>
  </div>`;
}

function eventBox(o: {
  eventTitle: string;
  eventDate: string;
  eventVenue: string;
}) {
  return section(o.eventTitle, [
    ["When", o.eventDate],
    ["Where", o.eventVenue],
  ]);
}

function meetingButton(token?: string | null): string {
  if (!token) return "";
  const href = `${appBaseUrl()}/api/meeting/${encodeURIComponent(token)}`;
  return `<p style="text-align:center;margin:28px 0;"><a href="${escapeHtml(href)}" style="${BUTTON}">Join the meeting</a></p>`;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[c];
  });
}
