import { NextRequest, NextResponse } from "next/server";
import { isValidScore, MAX_NOTE, SCORE_CRITERIA } from "@/lib/scoring";
import { supabaseAdmin } from "@/lib/supabase-server";

const STATUSES = ["new", "shortlisted", "accepted", "rejected"];

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, { params }: Context) {
  try {
    const { id } = await params;
    const body = await request.json().catch(() => null);
    const update: Record<string, unknown> = {};

    if (body?.status !== undefined) {
      if (!STATUSES.includes(body.status)) {
        return NextResponse.json({ error: "Invalid status" }, { status: 400 });
      }
      update.status = body.status;
      update.reviewed_at =
        body.status === "new" ? null : new Date().toISOString();
    }

    for (const { key, label } of SCORE_CRITERIA) {
      const score = body?.scores?.[key];
      if (score === undefined) continue;
      if (!isValidScore(score)) {
        return NextResponse.json(
          { error: `Invalid score for ${label}` },
          { status: 400 },
        );
      }
      update[`score_${key}`] = score;
    }

    if (body?.reviewNote !== undefined) {
      if (
        typeof body.reviewNote !== "string" ||
        body.reviewNote.length > MAX_NOTE
      ) {
        return NextResponse.json({ error: "Invalid note" }, { status: 400 });
      }
      update.review_note = body.reviewNote.trim() || null;
    }

    if (Object.keys(update).length === 0) {
      return NextResponse.json({ error: "Nothing to update" }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin
      .from("applications")
      .update(update)
      .eq("id", id)
      .select("id")
      .maybeSingle();
    if (error) throw error;
    if (!data) {
      return NextResponse.json(
        { error: "Application not found" },
        { status: 404 },
      );
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[admin applications] update failed:", error);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, { params }: Context) {
  try {
    const { id } = await params;
    const { error } = await supabaseAdmin
      .from("applications")
      .delete()
      .eq("id", id);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[admin applications] delete failed:", error);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
