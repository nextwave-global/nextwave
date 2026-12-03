import "server-only";
import { supabaseAdmin } from "@/lib/supabase-server";
import type { PublicTestimonial } from "@/types/db";

export async function getApprovedTestimonials(
  limit = 12,
): Promise<PublicTestimonial[]> {
  const { data, error } = await supabaseAdmin
    .from("testimonials")
    .select("id, name, role, quote, rating, is_featured, event:events(title)")
    .eq("status", "approved")
    .order("is_featured", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;

  return (data ?? []).map((r) => {
    const event = Array.isArray(r.event) ? r.event[0] : r.event;
    return {
      id: r.id,
      name: r.name,
      role: r.role,
      quote: r.quote,
      rating: r.rating,
      isFeatured: r.is_featured,
      eventTitle: event?.title ?? null,
    };
  });
}
