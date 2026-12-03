import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";
import { regIsPaid } from "@/types/db";

export const dynamic = "force-dynamic";

type Row = {
  status: string;
  payment_status: string;
  events: { meeting_url: string | null } | null;
};

const page = (message: string, status: number) =>
  new NextResponse(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:sans-serif;background:#0d0d0d;color:#fff;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center;padding:24px"><div><h2>${message}</h2><p><a style="color:#c9a84c" href="/">Back to NextWave Global</a></p></div>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8" } },
  );

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ token: string }> },
) {
  const { token } = await params;
  if (!/^[a-f0-9]{48}$/.test(token)) return page("Invalid meeting link", 404);

  const { data } = await supabaseAdmin
    .from("registrations")
    .select("status, payment_status, events ( meeting_url )")
    .eq("meeting_access_token", token)
    .maybeSingle();

  const reg = data as unknown as Row | null;
  if (!reg || reg.status === "cancelled") {
    return page("Invalid meeting link", 404);
  }
  if (!regIsPaid(reg.payment_status)) {
    return page("Your payment hasn't been verified yet", 403);
  }

  const url = reg.events?.meeting_url;
  if (!url)
    return page("The meeting link isn't available yet. Check back soon.", 404);

  return NextResponse.redirect(url);
}
