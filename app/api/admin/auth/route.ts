import { NextRequest, NextResponse } from "next/server";
import { createHash, timingSafeEqual } from "node:crypto";
import {
  ADMIN_COOKIE,
  ADMIN_HINT_COOKIE,
  ADMIN_SESSION_SECONDS,
  createAdminSession,
} from "@/lib/admin-session";

const attempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

const digest = (value: string) => createHash("sha256").update(value).digest();
const safeEqual = (a: string, b: string) =>
  timingSafeEqual(digest(a), digest(b));

const cookieBase = {
  secure: process.env.NODE_ENV === "production",
  maxAge: ADMIN_SESSION_SECONDS,
  path: "/",
  sameSite: "lax" as const,
};

function redirectTarget(destination: unknown, next: unknown): string {
  if (destination === "site") return "/";
  if (
    typeof next === "string" &&
    next.startsWith("/admin") &&
    !next.startsWith("//")
  ) {
    return next;
  }
  return "/admin";
}

export async function POST(request: NextRequest) {
  try {
    const expectedUser = process.env.ADMIN_USERNAME;
    const expectedPass = process.env.ADMIN_PASSWORD;
    const secret = process.env.ADMIN_SESSION_SECRET;
    if (!expectedUser || !expectedPass || !secret || secret.length < 32) {
      console.error(
        "[admin auth] ADMIN_USERNAME, ADMIN_PASSWORD or ADMIN_SESSION_SECRET (32+ chars) is missing",
      );
      return NextResponse.json(
        { error: "Admin login is not configured on the server" },
        { status: 500 },
      );
    }

    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";
    const now = Date.now();
    const entry = attempts.get(ip);
    const active = entry && entry.resetAt > now ? entry : null;

    if (active && active.count >= MAX_ATTEMPTS) {
      return NextResponse.json(
        { error: "Too many attempts. Try again in 15 minutes." },
        { status: 429 },
      );
    }

    const { username, password, destination, next } = await request.json();

    const valid =
      typeof username === "string" &&
      typeof password === "string" &&
      safeEqual(username, expectedUser) &&
      safeEqual(password, expectedPass);

    if (!valid) {
      attempts.set(ip, {
        count: (active?.count ?? 0) + 1,
        resetAt: active?.resetAt ?? now + WINDOW_MS,
      });
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 },
      );
    }

    attempts.delete(ip);
    const res = NextResponse.json({
      success: true,
      redirectTo: redirectTarget(destination, next),
    });
    res.cookies.set(ADMIN_COOKIE, await createAdminSession(), {
      ...cookieBase,
      httpOnly: true,
    });
    res.cookies.set(ADMIN_HINT_COOKIE, "1", {
      ...cookieBase,
      httpOnly: false,
    });
    return res;
  } catch (error) {
    console.error("[admin auth] error:", error);
    return NextResponse.json(
      { error: "Authentication failed" },
      { status: 500 },
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({ success: true });
  res.cookies.delete(ADMIN_COOKIE);
  res.cookies.delete(ADMIN_HINT_COOKIE);
  return res;
}
