import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ eventId: string }> },
) {
  try {
    const { eventId } = await params;
    const { data, error } = await supabaseAdmin
      .from("events")
      .select("id, title, starts_at, capacity, registered")
      .eq("id", eventId)
      .maybeSingle();

    if (error) throw error;
    if (!data) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 });
    }
    return NextResponse.json({ event: data });
  } catch (error) {
    console.error("by-event summary error:", error);
    return NextResponse.json(
      { error: "Failed to load event" },
      { status: 500 },
    );
  }
}
