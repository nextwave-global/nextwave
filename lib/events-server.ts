import "server-only";
import { supabaseAdmin } from "@/lib/supabase-server";
import type { DbEvent } from "@/types/db";
import { computedStatus, sortEvents } from "@/lib/events";

function stripMeetingUrl<T extends { meeting_url?: string | null }>(e: T): T {
  return { ...e, meeting_url: null };
}

/** Drafts are admin-only; never expose them publicly. */
const isPublic = (e: DbEvent) => computedStatus(e) !== "draft";

export async function getAllEvents(): Promise<DbEvent[]> {
  const { data, error } = await supabaseAdmin
    .from("events_with_status")
    .select("*");
  if (error) throw error;
  const events = (data ?? []).map(stripMeetingUrl) as DbEvent[];
  return sortEvents(events.filter(isPublic));
}

export async function getEventBySlug(slug: string): Promise<DbEvent | null> {
  const { data, error } = await supabaseAdmin
    .from("events_with_status")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  const event = stripMeetingUrl(data as DbEvent);
  return isPublic(event) ? event : null;
}

export async function getRegistrationCount(): Promise<number> {
  const { count, error } = await supabaseAdmin
    .from("registrations")
    .select("id", { count: "exact", head: true })
    .eq("status", "confirmed");
  if (error) throw error;
  return count ?? 0;
}
