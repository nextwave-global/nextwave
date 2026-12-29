import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";
import type { AdminApplication } from "@/types/admin";

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("applications")
      .select(
        "id, role_slug, full_name, email, phone, university, course, level, experience, motivation, assessment, portfolio, availability, status, score_assessment, score_experience, score_motivation, review_note, auto_assessment, auto_experience, auto_motivation, auto_summary, auto_scored_at, created_at",
      )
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
      autoScore: r.auto_scored_at
        ? {
            scores: {
              assessment: r.auto_assessment,
              experience: r.auto_experience,
              motivation: r.auto_motivation,
            },
            summary: r.auto_summary ?? "",
            scoredAt: r.auto_scored_at,
          }
        : null,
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
