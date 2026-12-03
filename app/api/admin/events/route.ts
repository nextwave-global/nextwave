import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";
import { slugify, sortEvents } from "@/lib/events";
import type { Speaker } from "@/types/db";
import { revalidateEventPages } from "@/lib/revalidate";

function isSpeakerInput(
  value: unknown,
): value is Record<string, unknown> & { name: string } {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    "name" in value &&
    typeof value.name === "string" &&
    value.name.trim().length > 0
  );
}

function normalizeSocials(value: unknown): Speaker["socials"] {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return {};
  }

  const socials: NonNullable<Speaker["socials"]> = {};
  for (const key of ["linkedin", "x", "whatsapp", "website"] as const) {
    const url = Reflect.get(value, key);
    if (typeof url === "string") socials[key] = url;
  }
  return socials;
}

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("events_with_status")
      .select("*");
    if (error) throw error;
    return NextResponse.json({ events: sortEvents(data ?? []) });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      id,
      title,
      tagline,
      description,
      category,
      starts_at,
      ends_at,
      venue,
      price,
      capacity,
      flyer_url,
      flyers,
      speakers_data,
      is_featured,
      whatsapp_url,
      tags,
      timezone,
      override_status,
      registration_open,
      slug: bodySlug,
      payment_required,
      payment_bank_name,
      payment_account_name,
      payment_account_number,
      payment_amount,
      payment_currency,
      payment_instructions,
      meeting_url,
      meeting_notes,
    } = body;

    if (!title || !starts_at) {
      return NextResponse.json(
        { error: "Title and starts_at are required" },
        { status: 400 },
      );
    }

    const startDate = new Date(starts_at);
    const endDate = ends_at ? new Date(ends_at) : null;

    if (endDate && endDate <= startDate) {
      return NextResponse.json(
        { error: "ends_at must be after starts_at" },
        { status: 400 },
      );
    }

    // Normalize speakers → objects
    const normalizedSpeakers: Speaker[] = Array.isArray(speakers_data)
      ? speakers_data.filter(isSpeakerInput).map((speaker) => ({
          name: speaker.name.trim(),
          title: typeof speaker.title === "string" ? speaker.title.trim() : "",
          bio: typeof speaker.bio === "string" ? speaker.bio.trim() : "",
          photo: typeof speaker.photo === "string" ? speaker.photo : null,
          socials: normalizeSocials(speaker.socials),
        }))
      : [];

    // Normalize flyers array: strings only, no empty
    const normalizedFlyers: string[] = Array.isArray(flyers)
      ? flyers.map((f) => String(f).trim()).filter(Boolean)
      : flyer_url
        ? [flyer_url]
        : [];

    const primaryFlyer = flyer_url || normalizedFlyers[0] || null;

    const slug = bodySlug || slugify(title);
    const finalId = id || slug;

    const { data, error } = await supabaseAdmin
      .from("events")
      .upsert(
        {
          id: finalId,
          slug,
          title,
          tagline: tagline || null,
          description: description ?? "",
          category: category ?? "Learn",
          date: startDate.toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          }),
          time: startDate.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          }),
          starts_at: startDate.toISOString(),
          ends_at: endDate ? endDate.toISOString() : null,
          timezone: timezone ?? "Africa/Lagos",
          venue: venue ?? "TBA",
          price: price ?? "Free",
          capacity: capacity ?? 500,
          flyer_url: primaryFlyer,
          image: primaryFlyer,
          flyers: normalizedFlyers,
          speakers_data: normalizedSpeakers,
          // legacy strings for backward compat
          speakers: normalizedSpeakers.map((s) => s.name),
          is_featured: is_featured ?? false,
          whatsapp_url: whatsapp_url || null,
          tags: Array.isArray(tags) ? tags : [],
          override_status: override_status || null,
          registration_open: registration_open ?? true,
          status: "Upcoming",
          payment_required: !!payment_required,
          payment_bank_name: payment_bank_name || null,
          payment_account_name: payment_account_name || null,
          payment_account_number: payment_account_number || null,
          payment_amount:
            payment_amount == null || payment_amount === ""
              ? null
              : Number(payment_amount),
          payment_currency: payment_currency || "NGN",
          payment_instructions: payment_instructions || null,
          meeting_url: meeting_url || null,
          meeting_notes: meeting_notes || null,
        },
        { onConflict: "id" },
      )
      .select()
      .single();

    if (error) throw error;
    revalidateEventPages(slug);
    return NextResponse.json({ success: true, event: data });
  } catch (error) {
    console.error("Admin upsert event error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "id required" }, { status: 400 });
    }

    const { error } = await supabaseAdmin.from("events").delete().eq("id", id);
    if (error) throw error;
    revalidateEventPages();
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed" },
      { status: 500 },
    );
  }
}
