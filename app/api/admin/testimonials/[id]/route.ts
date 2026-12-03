import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";
import { revalidateTestimonials } from "@/lib/revalidate";

const STATUSES = ["pending", "approved", "rejected"];

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const update: Record<string, unknown> = {};

    if (body.status !== undefined) {
      if (!STATUSES.includes(body.status)) {
        return NextResponse.json({ error: "Invalid status" }, { status: 400 });
      }
      update.status = body.status;
      update.reviewed_at = new Date().toISOString();
      update.reviewed_by = "admin";
      if (body.status !== "approved") update.is_featured = false;
    }

    if (body.is_featured !== undefined) {
      if (typeof body.is_featured !== "boolean") {
        return NextResponse.json({ error: "Invalid value" }, { status: 400 });
      }
      update.is_featured = body.is_featured;
    }

    if (Object.keys(update).length === 0) {
      return NextResponse.json({ error: "Nothing to update" }, { status: 400 });
    }

    let query = supabaseAdmin.from("testimonials").update(update).eq("id", id);
    // Featuring on its own is only allowed for approved testimonials
    if (body.is_featured === true && body.status === undefined) {
      query = query.eq("status", "approved");
    }

    const { data, error } = await query.select("id").maybeSingle();
    if (error) throw error;
    if (!data) {
      return NextResponse.json(
        { error: "Not found, or not approved yet" },
        { status: 409 },
      );
    }

    revalidateTestimonials();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[admin testimonials] update failed:", error);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const { error } = await supabaseAdmin
      .from("testimonials")
      .delete()
      .eq("id", id);
    if (error) throw error;

    revalidateTestimonials();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[admin testimonials] delete failed:", error);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
