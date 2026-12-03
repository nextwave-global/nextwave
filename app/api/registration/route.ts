import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";
import {
  newPaymentReference,
  newMeetingToken,
  formatEventDate,
  formatMoney,
  isRegistrationOpen,
} from "@/lib/events";
import { sendRegistrationEmail, sendAdminNotification } from "@/lib/email";
import { revalidateEventPages } from "@/lib/revalidate";
import { regIsPaid, type DbEvent } from "@/types/db";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type RegistrationRow = {
  id: string;
  status: string;
  payment_status: string;
  payment_reference: string | null;
  meeting_access_token: string | null;
};

const publicRegistration = (r: RegistrationRow) => ({
  id: r.id,
  payment_status: r.payment_status,
  payment_reference: r.payment_reference,
  // The join token is only handed out once the registrant is cleared to attend
  meeting_access_token: regIsPaid(r.payment_status)
    ? r.meeting_access_token
    : null,
});

const paymentDetails = (event: DbEvent) =>
  event.payment_required
    ? {
        amount: event.payment_amount ?? null,
        bankName: event.payment_bank_name ?? null,
        accountName: event.payment_account_name ?? null,
        accountNumber: event.payment_account_number ?? null,
        currency: event.payment_currency ?? "NGN",
        instructions: event.payment_instructions ?? null,
      }
    : null;

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status });

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const fullName = String(body?.fullName ?? "").trim();
    const email = String(body?.email ?? "")
      .trim()
      .toLowerCase();
    const phone = body?.phone ? String(body.phone).trim() : null;
    const eventId = String(body?.eventId ?? "");

    if (!fullName || !email || !eventId) return fail("Missing fields", 400);
    if (!EMAIL_RE.test(email)) return fail("Enter a valid email address", 400);

    const { data: event, error: eventErr } = await supabaseAdmin
      .from("events_with_status")
      .select("*")
      .eq("id", eventId)
      .maybeSingle<DbEvent>();

    if (eventErr) {
      console.error("[registration] event fetch failed:", eventErr);
      return fail("Could not load the event", 500);
    }
    if (!event) return fail("Event not found", 404);

    const requiresPayment = !!event.payment_required;

    // Already registered? Make retries idempotent.
    const { data: existing } = await supabaseAdmin
      .from("registrations")
      .select(
        "id, status, payment_status, payment_reference, meeting_access_token",
      )
      .eq("event_id", eventId)
      .eq("email", email)
      .maybeSingle<RegistrationRow>();

    if (existing) {
      if (existing.status === "cancelled") {
        return fail(
          "Your earlier registration was cancelled. Please contact us.",
          409,
        );
      }
      return NextResponse.json({
        success: true,
        alreadyRegistered: true,
        registration: publicRegistration(existing),
        requiresPayment,
        emailSent: false,
        paymentDetails: paymentDetails(event),
        message: "You're already registered for this event.",
      });
    }

    // Capacity check against the real count, not a cached counter
    const { count } = await supabaseAdmin
      .from("registrations")
      .select("id", { count: "exact", head: true })
      .eq("event_id", eventId)
      .eq("status", "confirmed");

    if (!isRegistrationOpen({ ...event, registered: count ?? 0 })) {
      return fail("Registration is closed for this event.", 409);
    }

    const reference = requiresPayment ? newPaymentReference(event.slug) : null;
    const meetingToken = newMeetingToken();

    const { data: registration, error: insertErr } = await supabaseAdmin
      .from("registrations")
      .insert({
        full_name: fullName,
        email,
        phone,
        event_id: eventId,
        status: "confirmed",
        payment_status: requiresPayment ? "pending" : "not_required",
        payment_reference: reference,
        meeting_access_token: meetingToken,
      })
      .select(
        "id, status, payment_status, payment_reference, meeting_access_token",
      )
      .single<RegistrationRow>();

    if (insertErr) {
      if (insertErr.code === "23505") {
        return fail("You're already registered for this event.", 409);
      }
      console.error("[registration] insert failed:", insertErr);
      return fail("Could not save your registration. Please try again.", 500);
    }

    revalidateEventPages(event.slug);

    // The registration is saved at this point; email problems must not undo it
    let emailSent = false;
    try {
      await sendRegistrationEmail({
        email,
        fullName,
        eventTitle: event.title,
        eventDate: formatEventDate(
          event.starts_at,
          event.timezone ?? undefined,
        ),
        eventVenue: event.venue,
        meetingToken: requiresPayment ? null : meetingToken,
        idempotencyKey: `registration-confirmation:${registration.id}`,
        requiresPayment,
        paymentAmount:
          event.payment_amount != null
            ? formatMoney(event.payment_amount, event.payment_currency ?? "NGN")
            : event.price,
        paymentReference: reference,
        bankName: event.payment_bank_name,
        accountName: event.payment_account_name,
        accountNumber: event.payment_account_number,
        paymentInstructions: event.payment_instructions,
      });
      emailSent = true;
    } catch (error) {
      console.error(
        `[registration] email failed for ${email} (registration ${registration.id}):`,
        error,
      );
    }

    // Best-effort heads-up to the team; never blocks the registrant
    try {
      await sendAdminNotification({
        fullName,
        email,
        phone,
        eventTitle: event.title,
        eventDate: formatEventDate(
          event.starts_at,
          event.timezone ?? undefined,
        ),
        requiresPayment,
        idempotencyKey: `admin-notification:${registration.id}`,
      });
    } catch (error) {
      console.error("[registration] admin notification failed:", error);
    }

    return NextResponse.json({
      success: true,
      alreadyRegistered: false,
      registration: publicRegistration(registration),
      requiresPayment,
      emailSent,
      paymentDetails: paymentDetails(event),
      message: requiresPayment
        ? "Registration received! Payment instructions have been emailed to you."
        : "Registration confirmed! Check your email for details.",
    });
  } catch (error) {
    console.error("[registration] fatal:", error);
    return fail("Something went wrong. Please try again.", 500);
  }
}
