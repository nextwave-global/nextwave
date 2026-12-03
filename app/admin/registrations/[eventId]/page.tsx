"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { RegistrationsTable } from "@/components/admin/RegistrationsTable";

interface EventSummary {
  id: string;
  title: string;
  capacity: number;
  registered: number;
}

export default function EventRegistrationsPage() {
  const { eventId } = useParams<{ eventId: string }>();
  const [event, setEvent] = useState<EventSummary | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`/api/admin/registrations/by-event/${encodeURIComponent(eventId)}`, {
      cache: "no-store",
    })
      .then((res) => res.json())
      .then((data) => active && setEvent(data.event ?? null))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [eventId]);

  return (
    <AdminShell
      title={event?.title ?? "Event registrations"}
      subtitle={
        event
          ? `${event.registered} of ${event.capacity} seats taken`
          : undefined
      }
    >
      <Link
        href="/admin/events"
        className="inline-flex items-center gap-2 text-sm text-[#b8b0a8] hover:text-[#c9a84c] mb-5"
      >
        <ArrowLeft size={15} /> All events
      </Link>
      <RegistrationsTable eventId={eventId} />
    </AdminShell>
  );
}
