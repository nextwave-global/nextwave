import { NextRequest, NextResponse } from "next/server";
import { autoScoreApplication, autoScoreEnabled } from "@/lib/auto-score";

export const maxDuration = 60;

/** Scores (or re-scores) one application on demand. */
export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!autoScoreEnabled()) {
    return NextResponse.json(
      { error: "Automatic scoring is off. Add ANTHROPIC_API_KEY to use it." },
      { status: 503 },
    );
  }
  try {
    const { id } = await params;
    const autoScore = await autoScoreApplication(id);
    if (!autoScore) {
      return NextResponse.json(
        { error: "Application or role not found" },
        { status: 404 },
      );
    }
    return NextResponse.json({ autoScore });
  } catch (error) {
    console.error("[admin applications] automatic scoring failed:", error);
    return NextResponse.json(
      { error: "Automatic scoring failed. Please try again." },
      { status: 502 },
    );
  }
}
