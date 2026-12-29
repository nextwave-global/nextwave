import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

const ENV_NAMES = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "SUPABASE_SERVICE_ROLE_KEY",
  "ADMIN_USERNAME",
  "ADMIN_PASSWORD",
  "ADMIN_SESSION_SECRET",
  "SEQUENZY_API_KEY",
  "SEQUENZY_FROM_EMAIL",
  "ADMIN_EMAILS",
  "CRON_SECRET",
  "ANTHROPIC_API_KEY",
  "NEXT_PUBLIC_BASE_URL",
  "NEXT_PUBLIC_ACADEMY_URL",
  "NEXT_PUBLIC_WHATSAPP_NUMBER",
] as const;

const TABLES = [
  "events_with_status",
  "events",
  "registrations",
  "applications",
] as const;

export async function GET() {
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  let supabaseHost: string | null = null;
  try {
    supabaseHost = rawUrl ? new URL(rawUrl).hostname : null;
  } catch {
    supabaseHost = "INVALID URL";
  }

  const env = Object.fromEntries(
    ENV_NAMES.map((name) => [name, Boolean(process.env[name]?.trim())]),
  );

  const checks: Record<string, unknown> = {};
  for (const table of TABLES) {
    try {
      const { count, error } = await supabaseAdmin
        .from(table)
        .select("*", { count: "exact", head: true });
      checks[table] = error
        ? { ok: false, error: error.message, code: error.code }
        : { ok: true, rows: count };
    } catch (error) {
      checks[table] = {
        ok: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  return NextResponse.json({
    deployment: process.env.VERCEL_ENV ?? "local",
    supabaseHost,
    env,
    checks,
  });
}
