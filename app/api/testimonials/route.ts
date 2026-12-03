import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status });

const text = (value: unknown) => String(value ?? "").trim();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);

    // Honeypot: real people never fill this hidden field. Pretend success.
    if (body?.website) return NextResponse.json({ success: true });

    const name = text(body?.name);
    const role = text(body?.role);
    const email = text(body?.email).toLowerCase();
    const quote = text(body?.quote);
    const rating = Number(body?.rating);
    const eventId = text(body?.eventId);

    if (name.length < 2 || name.length > 80) {
      return fail("Please enter your name (2 to 80 characters).", 400);
    }
    if (!EMAIL_RE.test(email)) {
      return fail("Enter a valid email address.", 400);
    }
    if (quote.length < 20 || quote.length > 600) {
      return fail("Your testimonial should be 20 to 600 characters.", 400);
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return fail("Choose a rating from 1 to 5.", 400);
    }
    if (role.length > 80) {
      return fail("Role is too long (80 characters max).", 400);
    }

    let validEventId: string | null = null;
    if (eventId) {
      const { data } = await supabaseAdmin
        .from("events")
        .select("id")
        .eq("id", eventId)
        .maybeSingle();
      validEventId = data?.id ?? null;
    }

    const { error } = await supabaseAdmin.from("testimonials").insert({
      name,
      role: role || null,
      email,
      quote,
      rating,
      event_id: validEventId,
      status: "pending",
    });

    if (error) {
      if (error.code === "23505") {
        return fail(
          "A testimonial has already been shared with this email.",
          409,
        );
      }
      console.error("[testimonials] insert failed:", error);
      return fail("Could not save your testimonial. Please try again.", 500);
    }

    return NextResponse.json({
      success: true,
      message: "Thank you! Your testimonial will appear once it's approved.",
    });
  } catch (error) {
    console.error("[testimonials] fatal:", error);
    return fail("Something went wrong. Please try again.", 500);
  }
}
