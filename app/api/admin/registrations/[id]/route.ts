import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";
import { getEmailService } from "@/lib/resend";
import { formatEventDate, newMeetingToken } from "@/lib/events";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status, payment_status } = body;

    if (!status && !payment_status) {
      return NextResponse.json(
        { error: "Status or payment_status is required" },
        { status: 400 },
      );
    }

    // Handle payment status update
    if (payment_status) {
      const validPayment = ["pending", "verified", "rejected"];
      if (!validPayment.includes(payment_status)) {
        return NextResponse.json(
          { error: "Invalid payment status" },
          { status: 400 },
        );
      }

      const { data: full, error: fetchErr } = await supabaseAdmin
        .from("registrations")
        .select(
          "id, full_name, email, phone, meeting_access_token, event:events(id,title,venue,meeting_url,meeting_notes,starts_at,timezone)",
        )
        .eq("id", id)
        .single();

      if (fetchErr || !full) throw fetchErr ?? new Error("Not found");

      const ev = Array.isArray(full.event) ? full.event[0] : full.event;

      const update: Record<string, unknown> = { payment_status };
      if (payment_status === "verified") {
        update.payment_verified_at = new Date().toISOString();
        const token = full.meeting_access_token ?? newMeetingToken();
        update.meeting_access_token = token;

        if (ev?.meeting_url) {
          const baseUrl =
            process.env.NEXT_PUBLIC_BASE_URL ||
            process.env.NEXT_PUBLIC_APP_URL ||
            "";
          try {
            const emailService = getEmailService();
            await emailService.sendMeetingAccess({
              email: full.email,
              fullName: full.full_name,
              eventTitle: ev.title,
              eventDate: formatEventDate(
                ev.starts_at,
                ev.timezone ?? undefined,
              ),
              eventVenue: ev.venue,
              joinUrl: `${baseUrl}/api/meeting/${token}`,
              notes: ev.meeting_notes ?? undefined,
            });
          } catch (err) {
            console.error("Meeting access email failed:", err);
          }
        }
      }

      const { error: updateErr } = await supabaseAdmin
        .from("registrations")
        .update(update)
        .eq("id", id);

      if (updateErr) throw updateErr;

      if (!status) {
        return NextResponse.json({ success: true, payment_status });
      }
    }

    // Handle registration status update
    const valid = ["confirmed", "cancelled", "waitlisted"];
    if (!valid.includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const { data: registration, error } = await supabaseAdmin
      .from("registrations")
      .update({ status })
      .eq("id", id)
      .select(
        "id, full_name, email, phone, status, event_id, event:events(id,title,date,venue)",
      )
      .single();

    if (error || !registration) throw error ?? new Error("Not found");

    if (status === "confirmed" || status === "cancelled") {
      try {
        const emailService = getEmailService();
        const event = Array.isArray(registration.event)
          ? registration.event[0]
          : registration.event;
        await emailService.sendConfirmationEmail({
          email: registration.email,
          fullName: registration.full_name,
          eventTitle: event?.title ?? "Event",
          eventDate: event?.date ?? "",
          eventVenue: event?.venue ?? "",
        });
      } catch (err) {
        console.error("⚠️ Status email failed:", err);
      }
    }

    return NextResponse.json({
      success: true,
      registration,
      ...(payment_status ? { payment_status } : {}),
      message: "Status updated successfully",
    });
  } catch (error) {
    console.error("Error updating registration status:", error);
    return NextResponse.json(
      { error: "Failed to update registration status" },
      { status: 500 },
    );
  }
}
