import { after, NextRequest, NextResponse } from "next/server";
import { getRole } from "@/data/careers";
import { autoScoreApplication, autoScoreEnabled } from "@/lib/auto-score";
import { parseApplication, validateApplication } from "@/lib/applications";
import {
  sendApplicationAdminNotification,
  sendApplicationReceivedEmail,
} from "@/lib/email";
import { supabaseAdmin } from "@/lib/supabase-server";

// Leaves time for automatic scoring after the applicant has their answer
export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);

    // Honeypot: real people never fill this hidden field. Pretend success.
    if (body?.website) return NextResponse.json({ success: true });

    const input = parseApplication(body);
    const errors = validateApplication(input);
    const role = getRole(input.roleSlug);
    if (!role || Object.keys(errors).length > 0) {
      return NextResponse.json(
        { error: "Please check the highlighted fields.", fields: errors },
        { status: 400 },
      );
    }

    const { data, error } = await supabaseAdmin
      .from("applications")
      .insert({
        role_slug: role.slug,
        full_name: input.fullName,
        email: input.email,
        phone: input.phone,
        university: input.university,
        course: input.course,
        level: input.level,
        experience: input.experience || null,
        motivation: input.motivation,
        assessment: input.assessment,
        portfolio: input.portfolio || null,
        availability: input.availability,
      })
      .select("id")
      .single<{ id: string }>();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          {
            error: `You've already applied for ${role.title} with this email. You can still apply for another role.`,
          },
          { status: 409 },
        );
      }
      console.error("[applications] insert failed:", error);
      return NextResponse.json(
        { error: "Could not save your application. Please try again." },
        { status: 500 },
      );
    }

    // The application is saved, so answer now and email and score afterwards. Making
    // people wait invites a reload, which left a sent form filled in.
    const details = {
      fullName: input.fullName,
      email: input.email,
      roleTitle: role.title,
    };
    after(async () => {
      const results = await Promise.allSettled([
        sendApplicationReceivedEmail({
          ...details,
          idempotencyKey: `application-received:${data.id}`,
        }),
        sendApplicationAdminNotification({
          ...details,
          idempotencyKey: `application-admin:${data.id}`,
        }),
        autoScoreEnabled() ? autoScoreApplication(data.id) : null,
      ]);
      for (const result of results) {
        if (result.status === "rejected") {
          console.error(
            `[applications] follow-up failed for application ${data.id}:`,
            result.reason,
          );
        }
      }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[applications] fatal:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
