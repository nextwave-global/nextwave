"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { DbEvent } from "@/types/db";

export function useAdminEvents() {
  const router = useRouter();
  const [events, setEvents] = useState<DbEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const request = useCallback(async () => {
    // The admin endpoint keeps meeting_url; the public one strips it
    const res = await fetch("/api/admin/events", { cache: "no-store" });
    if (res.status === 401) {
      router.replace("/admin/login");
      return null;
    }
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to load events");
    return data.events as DbEvent[];
  }, [router]);

  useEffect(() => {
    let active = true;
    request()
      .then((next) => {
        if (active && next) {
          setEvents(next);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load events",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [request]);

  const refresh = useCallback(async () => {
    try {
      const next = await request();
      if (next) {
        setEvents(next);
        setError(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load events");
    }
  }, [request]);

  return { events, loading, error, refresh };
}
