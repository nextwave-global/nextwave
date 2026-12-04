import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";
import { sendReminderEmail } from "@/lib/email";
import { formatEventDate, formatEventRange } from "@/lib/events";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const WINDOW_MS = 24 * 60 * 60 * 1000;
const BATCH_SIZE = 5;
const MAX_PER_RUN = 150;

type EventRow = {
  id: string;
  title: string;
  starts_at: string;
  ends_at: string | null;
  timezone: string | null;
  venue: string;
};

type RegRow = {
  id: string;
  full_name: string;
  email: string;
  meeting_access_token: string | null;
};

export async function GET(request: NextRequest) {
  // Vercel sends "Authorization: Bearer <CRON_SECRET>" on scheduled runs
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    console.error("[reminders] CRON_SECRET is not set");
    return NextResponse.json(
      { error: "CRON_SECRET is not configured on the server" },
      { status: 500 },
    );
  }
  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const now = new Date();
  const until = new Date(now.getTime() + WINDOW_MS);

  const { data: events, error } = await supabaseAdmin
    .from("events_with_status")
    .select("id, title, starts_at, ends_at, timezone, venue")
    .eq("computed_status", "upcoming")
    .gte("starts_at", now.toISOString())
    .lte("starts_at", until.toISOString())
    .returns<EventRow[]>();

  if (error) {
    console.error("[reminders] events query failed:", error);
    return NextResponse.json({ error: "Query failed" }, { status: 500 });
  }

  let sent = 0;
  let failed = 0;

  for (const event of events ?? []) {
    const remaining = MAX_PER_RUN - sent - failed;
    if (remaining <= 0) break;

    const { data: regs, error: regErr } = await supabaseAdmin
      .from("registrations")
      .select("id, full_name, email, meeting_access_token")
      .eq("event_id", event.id)
      .eq("status", "confirmed")
      .in("payment_status", ["not_required", "verified"])
      .is("reminder_sent_at", null)
      .limit(remaining)
      .returns<RegRow[]>();

    if (regErr) {
      console.error(
        `[reminders] registrations query failed (${event.id}):`,
        regErr,
      );
      continue;
    }

    const tz = event.timezone ?? undefined;
    const eventDate = `${formatEventDate(event.starts_at, tz)}, ${formatEventRange(event.starts_at, event.ends_at, tz)}`;

    for (let i = 0; i < (regs ?? []).length; i += BATCH_SIZE) {
      const batch = (regs ?? []).slice(i, i + BATCH_SIZE);
      const results = await Promise.allSettled(
        batch.map((reg) =>
          sendReminderEmail({
            email: reg.email,
            fullName: reg.full_name,
            eventTitle: event.title,
            eventDate,
            eventVenue: event.venue,
            meetingToken: reg.meeting_access_token,
            idempotencyKey: `reminder:${reg.id}`,
          }),
        ),
      );

      const delivered: string[] = [];
      results.forEach((result, idx) => {
        if (result.status === "fulfilled") {
          delivered.push(batch[idx].id);
        } else {
          failed += 1;
          console.error(
            `[reminders] failed for ${batch[idx].email}:`,
            result.reason,
          );
        }
      });

      if (delivered.length > 0) {
        sent += delivered.length;
        await supabaseAdmin
          .from("registrations")
          .update({ reminder_sent_at: new Date().toISOString() })
          .in("id", delivered);
      }
    }
  }

  return NextResponse.json({ events: events?.length ?? 0, sent, failed });
}
