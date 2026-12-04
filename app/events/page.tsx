import type { Metadata } from "next";
import EventsClient from "./EventsClient";
import { getAllEvents } from "@/lib/events-server";
import type { DbEvent } from "@/types/db";

export const metadata: Metadata = {
  title: "Events | NextWave Global",
  description:
    "Browse upcoming and past events from NextWave Global. Register for free events that help students learn, earn, and lead.",
  openGraph: {
    title: "Events | NextWave Global",
    description: "Upcoming and past events from NextWave Global.",
    url: "/events",
  },
  alternates: { canonical: "/events" },
};

export const revalidate = 60; // ISR

export default async function EventsPage() {
  let events: DbEvent[] = [];
  let loadFailed = false;
  try {
    events = await getAllEvents();
  } catch (error) {
    loadFailed = true;
    console.error("Events page: failed to load events", error);
  }
  return <EventsClient initialEvents={events} loadFailed={loadFailed} />;
}
