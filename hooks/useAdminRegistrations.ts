"use client";
import { useCallback, useEffect, useState } from "react";
import type { AdminRegistration } from "@/types/admin";

export function useAdminRegistrations(eventId?: string) {
  const [rows, setRows] = useState<AdminRegistration[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const request = useCallback(async () => {
    const query = eventId ? `?eventId=${encodeURIComponent(eventId)}` : "";
    const res = await fetch(`/api/admin/registrations${query}`, {
      cache: "no-store",
    });
    if (res.status === 401) {
      window.location.assign("/admin/login");
      return [];
    }
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to load registrations");
    return data.registrations as AdminRegistration[];
  }, [eventId]);

  useEffect(() => {
    let active = true;
    request()
      .then((next) => {
        if (active) {
          setRows(next);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(err instanceof Error ? err.message : "Unknown error");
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
      setRows(await request());
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    }
  }, [request]);

  return { rows, setRows, loading, error, refresh };
}
