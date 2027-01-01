import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getRole } from "@/data/careers";
import { sendInterviewEmail } from "@/lib/email";
import { formatEventDate, formatEventTime } from "@/lib/events";
import { parseInterview } from "@/lib/interviews";
import { supabaseAdmin } from "@/lib/supabase-server";

/** Emails one applicant an interview invitation. */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const parsed = parseInterview(await request.json().catch(() => null));
    if ("error" in parsed) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }
    const { interviewAt, place, message } = parsed.input;

    const { data, error } = await supabaseAdmin
      .from("applications")
      .select("full_name, email, role_slug")
      .eq("id", id)
      .maybeSingle<{ full_name: string; email: string; role_slug: string }>();
    if (error) throw error;
    if (!data) {
      return NextResponse.json(
        { error: "Application not found" },
        { status: 404 },
      );
    }

    try {
      await sendInterviewEmail({
        email: data.email,
        fullName: data.full_name,
        roleTitle: getRole(data.role_slug)?.title ?? "your chosen role",
        date: formatEventDate(interviewAt),
        time: `${formatEventTime(interviewAt)} (Lagos time)`,
        place,
        message,
        // A new key each time, so an admin can send a correction
        idempotencyKey: `application-interview:${id}:${randomUUID()}`,
      });
    } catch (emailError) {
      console.error("[admin applications] interview email failed:", emailError);
      return NextResponse.json(
        { error: "The email couldn't be sent. Please try again." },
        { status: 502 },
      );
    }

    // The email has gone, so failing to record it must not look like a failure
    const interviewSentAt = new Date().toISOString();
    const { error: saveError } = await supabaseAdmin
      .from("applications")
      .update({ interview_at: interviewAt, interview_sent_at: interviewSentAt })
      .eq("id", id);
    if (saveError) {
      console.error("[admin applications] invite not recorded:", saveError);
    }

    return NextResponse.json({ interviewAt, interviewSentAt });
  } catch (error) {
    console.error("[admin applications] interview invite failed:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
