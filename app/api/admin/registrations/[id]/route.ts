import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";
import { revalidateEventPages } from "@/lib/revalidate";

const STATUSES = ["confirmed", "cancelled", "waitlisted"];
// "verified" is only set through the /verify route so the email always goes out
const PAYMENT_STATUSES = ["pending", "rejected", "not_required"];

const slugOf = (row: unknown): string | null =>
  (row as { events?: { slug?: string } | null } | null)?.events?.slug ?? null;

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const update: Record<string, string> = {};

    if (body.status !== undefined) {
      if (!STATUSES.includes(body.status)) {
        return NextResponse.json({ error: "Invalid status" }, { status: 400 });
      }
      update.status = body.status;
    }
    if (body.payment_status !== undefined) {
      if (!PAYMENT_STATUSES.includes(body.payment_status)) {
        return NextResponse.json(
          { error: "Invalid payment status" },
          { status: 400 },
        );
      }
      update.payment_status = body.payment_status;
    }
    if (Object.keys(update).length === 0) {
      return NextResponse.json(
        { error: "No fields to update" },
        { status: 400 },
      );
    }

    const { data, error } = await supabaseAdmin
      .from("registrations")
      .update(update)
      .eq("id", id)
      .select("*, events ( slug )")
      .single();
    if (error) throw error;

    revalidateEventPages(slugOf(data));
    return NextResponse.json({ success: true, registration: data });
  } catch (error) {
    console.error("[admin] PATCH registration failed:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Update failed" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const { data, error } = await supabaseAdmin
      .from("registrations")
      .delete()
      .eq("id", id)
      .select("id, events ( slug )")
      .maybeSingle();
    if (error) throw error;

    revalidateEventPages(slugOf(data));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to delete" },
      { status: 500 },
    );
  }
}
