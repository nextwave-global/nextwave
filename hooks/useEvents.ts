"use client";
import { useCallback, useEffect, useState } from "react";
import type { DbEvent } from "@/types/db";

export function useEvents() {
  const [events, setEvents] = useState<DbEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const requestEvents = useCallback(async () => {
    const res = await fetch("/api/events", { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch events");
    const data = await res.json();
    return data.events ?? [];
  }, []);

  const fetchEvents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setEvents(await requestEvents());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [requestEvents]);

  useEffect(() => {
    let active = true;
    requestEvents()
      .then((nextEvents) => {
        if (active) {
          setEvents(nextEvents);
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
  }, [requestEvents]);

  return { events, loading, error, refetch: fetchEvents, setEvents };
}
