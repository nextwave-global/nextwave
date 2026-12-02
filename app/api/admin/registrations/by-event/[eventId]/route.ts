import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ eventId: string }> },
) {
  try {
    const { eventId } = await params;

    const [{ data: event }, { data, error }] = await Promise.all([
      supabaseAdmin
        .from("events")
        .select("id,title,starts_at,capacity,registered")
        .eq("id", eventId)
        .single(),
      supabaseAdmin
        .from("registrations")
        .select("id, full_name, email, phone, status, created_at")
        .eq("event_id", eventId)
        .order("created_at", { ascending: false }),
    ]);

    if (error) throw error;

    return NextResponse.json({
      event,
      registrations: (data ?? []).map((r) => ({
        id: r.id,
        fullName: r.full_name,
        email: r.email,
        phone: r.phone,
        status: r.status,
        createdAt: r.created_at,
      })),
    });
  } catch (error) {
    console.error("by-event registrations error:", error);
    return NextResponse.json(
      { error: "Failed to load registrations" },
      { status: 500 },
    );
  }
}
