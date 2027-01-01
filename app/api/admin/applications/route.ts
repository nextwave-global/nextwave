import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";
import type { AdminApplication } from "@/types/admin";

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("applications")
      // "*" keeps this page working when a migration hasn't been run yet
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;

    const applications: AdminApplication[] = (data ?? []).map((r) => ({
      id: r.id,
      roleSlug: r.role_slug,
      fullName: r.full_name,
      email: r.email,
      phone: r.phone,
      university: r.university,
      course: r.course,
      level: r.level,
      experience: r.experience,
      motivation: r.motivation,
      assessment: r.assessment,
      portfolio: r.portfolio,
      availability: r.availability,
      status: r.status,
      scores: {
        assessment: r.score_assessment,
        experience: r.score_experience,
        motivation: r.score_motivation,
      },
      reviewNote: r.review_note,
      interviewAt: r.interview_at ?? null,
      interviewSentAt: r.interview_sent_at ?? null,
      createdAt: r.created_at,
    }));

    return NextResponse.json({ applications });
  } catch (error) {
    console.error("[admin applications] list failed:", error);
    return NextResponse.json(
      { error: "Failed to load applications" },
      { status: 500 },
    );
  }
}
