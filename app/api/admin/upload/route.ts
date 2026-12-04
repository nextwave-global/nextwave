import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { supabaseAdmin } from "@/lib/supabase-server";

const BUCKET = "event-images";
// Vercel rejects request bodies over ~4.5 MB
const MAX_BYTES = 4 * 1024 * 1024;

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

/** Identify the image type from its first bytes. */
function sniffType(b: Uint8Array): string | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) {
    return "image/png";
  }
  if (b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46) return "image/gif";
  if (
    b[0] === 0x52 &&
    b[1] === 0x49 &&
    b[2] === 0x46 &&
    b[3] === 0x46 &&
    b[8] === 0x57 &&
    b[9] === 0x45 &&
    b[10] === 0x42 &&
    b[11] === 0x50
  ) {
    return "image/webp";
  }
  return null;
}

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status });

export async function POST(request: NextRequest) {
  try {
    const form = await request.formData().catch(() => null);
    const file = form?.get("file");

    if (!(file instanceof File)) return fail("No file received.", 400);
    if (file.size === 0) return fail("That file is empty.", 400);
    if (file.size > MAX_BYTES) {
      return fail("Image is too large (4 MB max after resizing).", 413);
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    const type = sniffType(bytes);
    if (!type) {
      return fail("Only JPG, PNG, WebP or GIF images are allowed.", 415);
    }

    const path = `events/${Date.now()}-${randomBytes(4).toString("hex")}.${EXTENSIONS[type]}`;

    const { error } = await supabaseAdmin.storage
      .from(BUCKET)
      .upload(path, bytes, {
        contentType: type,
        cacheControl: "31536000",
        upsert: false,
      });

    if (error) {
      console.error("[upload] storage error:", error);
      return fail(
        "Upload failed. Check that the event-images bucket exists.",
        500,
      );
    }

    const { data } = supabaseAdmin.storage.from(BUCKET).getPublicUrl(path);
    return NextResponse.json({ url: data.publicUrl, path });
  } catch (error) {
    console.error("[upload] fatal:", error);
    return fail("Upload failed. Please try again.", 500);
  }
}
