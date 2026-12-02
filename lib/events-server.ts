import "server-only";
import { supabaseAdmin } from "@/lib/supabase-server";
import type { DbEvent } from "@/types/db";
import { sortEvents } from "@/lib/events";

function stripMeetingUrl<T extends { meeting_url?: string | null }>(e: T): T {
  return { ...e, meeting_url: null };
}

export async function getAllEvents(): Promise<DbEvent[]> {
  const { data, error } = await supabaseAdmin
    .from("events_with_status")
    .select("*");
  if (error) throw error;
  return sortEvents((data ?? []).map(stripMeetingUrl) as DbEvent[]);
}

export async function getEventBySlug(slug: string): Promise<DbEvent | null> {
  const { data, error } = await supabaseAdmin
    .from("events_with_status")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  return data ? stripMeetingUrl(data as DbEvent) : null;
}
