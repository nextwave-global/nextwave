import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";
import { revalidateEventPages } from "@/lib/revalidate";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const eventId = searchParams.get("eventId");

    let query = supabaseAdmin
      .from("registrations")
      .select(
        "id, full_name, email, phone, event_id, status, payment_status, payment_reference, created_at, event:events(id,title,date,slug)",
      )
      .order("created_at", { ascending: false });
    if (status && status !== "all") query = query.eq("status", status);
    if (eventId) query = query.eq("event_id", eventId);

    const { data, error } = await query;
    if (error) throw error;

    const registrations = (data ?? []).map((r) => {
      const event = Array.isArray(r.event) ? r.event[0] : r.event;
      return {
        id: r.id,
        fullName: r.full_name,
        email: r.email,
        phone: r.phone,
        status: r.status,
        payment_status: r.payment_status,
        payment_reference: r.payment_reference,
        createdAt: r.created_at,
        event: {
          id: event?.id ?? r.event_id,
          title: event?.title ?? "Unknown",
          date: event?.date ?? "",
        },
      };
    });

    return NextResponse.json({ registrations });
  } catch (error) {
    console.error("Error fetching registrations:", error);
    return NextResponse.json(
      { registrations: [], error: "Failed to fetch registrations" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { error: "Registration ID required" },
        { status: 400 },
      );
    }

    // The DB trigger frees the slot automatically
    const { data, error } = await supabaseAdmin
      .from("registrations")
      .delete()
      .eq("id", id)
      .select("id, event:events(slug)")
      .maybeSingle();
    if (error) throw error;
    if (!data) {
      return NextResponse.json(
        { error: "Registration not found" },
        { status: 404 },
      );
    }

    const event = Array.isArray(data.event) ? data.event[0] : data.event;
    revalidateEventPages(event?.slug);

    return NextResponse.json({
      success: true,
      message: "Registration deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting registration:", error);
    return NextResponse.json(
      { error: "Failed to delete registration" },
      { status: 500 },
    );
  }
}
