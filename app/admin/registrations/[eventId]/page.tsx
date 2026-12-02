import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ eventId: string }> },
) {
  try {
    const { eventId } = await params;

    const [{ data: event, error: eventErr }, { data: rows, error: regErr }] =
      await Promise.all([
        supabaseAdmin
          .from("events")
          .select("id, title")
          .eq("id", eventId)
          .maybeSingle(),
        supabaseAdmin
          .from("registrations")
          .select(
            "id, full_name, email, phone, status, created_at, payment_status, payment_reference",
          )
          .eq("event_id", eventId)
          .order("created_at", { ascending: false }),
      ]);

    if (eventErr) throw eventErr;
    if (regErr) throw regErr;

    const registrations = (rows ?? []).map((r) => ({
      id: r.id,
      fullName: r.full_name,
      email: r.email,
      phone: r.phone,
      status: r.status,
      paymentStatus: r.payment_status ?? "not_required",
      paymentReference: r.payment_reference ?? null,
      createdAt: r.created_at,
    }));

    return NextResponse.json({
      event: event ?? null,
      registrations,
    });
  } catch (error) {
    console.error("Error fetching event registrations:", error);
    return NextResponse.json(
      { error: "Failed to load registrations" },
      { status: 500 },
    );
  }
}
