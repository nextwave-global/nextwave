import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";

export async function GET(request: NextRequest) {
  try {
    const status = new URL(request.url).searchParams.get("status");

    let query = supabaseAdmin
      .from("testimonials")
      .select(
        "id, name, role, email, quote, rating, status, is_featured, created_at, reviewed_at, event:events(title)",
      )
      .order("created_at", { ascending: false });
    if (status && status !== "all") query = query.eq("status", status);

    const { data, error } = await query;
    if (error) throw error;

    const testimonials = (data ?? []).map((r) => {
      const event = Array.isArray(r.event) ? r.event[0] : r.event;
      return {
        id: r.id,
        name: r.name,
        role: r.role,
        email: r.email,
        quote: r.quote,
        rating: r.rating,
        status: r.status,
        isFeatured: r.is_featured,
        createdAt: r.created_at,
        reviewedAt: r.reviewed_at,
        eventTitle: event?.title ?? null,
      };
    });

    return NextResponse.json({ testimonials });
  } catch (error) {
    console.error("[admin testimonials] list failed:", error);
    return NextResponse.json(
      { error: "Failed to load testimonials" },
      { status: 500 },
    );
  }
}
