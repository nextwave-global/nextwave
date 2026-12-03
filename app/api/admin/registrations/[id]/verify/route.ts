import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";
import { sendConfirmationEmail } from "@/lib/email";
import { formatEventDate, newMeetingToken } from "@/lib/events";

type RegWithEvent = {
  id: string;
  email: string;
  full_name: string;
  status: string;
  payment_status: string;
  meeting_access_token: string | null;
  events: {
    title: string;
    starts_at: string | null;
    timezone: string | null;
    venue: string;
  } | null;
};

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const { data, error } = await supabaseAdmin
      .from("registrations")
      .select("*, events ( title, starts_at, timezone, venue )")
      .eq("id", id)
      .maybeSingle();

    if (error) throw error;
    const reg = data as unknown as RegWithEvent | null;
    if (!reg || !reg.events) {
      return NextResponse.json(
        { error: "Registration not found" },
        { status: 404 },
      );
    }
    if (reg.status === "cancelled") {
      return NextResponse.json(
        { error: "This registration is cancelled" },
        { status: 409 },
      );
    }

    const token = reg.meeting_access_token ?? newMeetingToken();

    const { error: updateErr } = await supabaseAdmin
      .from("registrations")
      .update({
        payment_status: "verified",
        payment_verified_at: new Date().toISOString(),
        meeting_access_token: token,
      })
      .eq("id", id);
    if (updateErr) throw updateErr;

    let emailSent = false;
    let emailError: string | null = null;
    try {
      await sendConfirmationEmail({
        email: reg.email,
        fullName: reg.full_name,
        eventTitle: reg.events.title,
        eventDate: formatEventDate(
          reg.events.starts_at,
          reg.events.timezone ?? undefined,
        ),
        eventVenue: reg.events.venue,
        meetingToken: token,
        idempotencyKey: `payment-confirmation:${id}`,
      });
      emailSent = true;
    } catch (err) {
      emailError = err instanceof Error ? err.message : String(err);
      console.error(`[verify] email failed for registration ${id}:`, err);
    }

    return NextResponse.json({ success: true, emailSent, emailError });
  } catch (error) {
    console.error("[verify] failed:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Verification failed" },
      { status: 500 },
    );
  }
}
