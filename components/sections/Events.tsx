import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { EventCard } from "@/components/EventCard";
import { computedStatus } from "@/lib/events";
import type { DbEvent } from "@/types/db";

const MAX_CARDS = 3;

interface Props {
  /** Public events, already sorted. Pass them without the featured one. */
  events: DbEvent[];
  hasFeatured: boolean;
}

export default function Events({ events, hasFeatured }: Props) {
  const active = events.filter((e) =>
    ["live", "upcoming"].includes(computedStatus(e)),
  );
  const past = events.filter((e) => computedStatus(e) === "past");
  const shown = [...active, ...past].slice(0, MAX_CARDS);

  // The hero already links to the featured event; nothing else to show
  if (shown.length === 0 && hasFeatured) return null;

  return (
    <section id="events" className="py-16 md:py-24 px-4 sm:px-6 bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 text-[#c9a84c] text-xs font-bold uppercase tracking-widest bg-[#c9a84c]/10 px-4 py-2 rounded-full mb-4 border border-[#c9a84c]/20">
            <CalendarDays className="w-4 h-4" />
            <span>Events</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            {hasFeatured ? "More from " : "What's "}
            <span className="text-[#c9a84c]">
              {hasFeatured ? "NextWave" : "happening"}
            </span>
          </h2>
          <p className="text-[#7a7270] mt-3 max-w-2xl mx-auto text-sm md:text-base">
            Register for upcoming events or explore what we&apos;ve already
            done.
          </p>
        </div>

        {shown.length === 0 ? (
          <div className="bg-[#1a1a1a] rounded-2xl p-8 border border-[#333333] max-w-md mx-auto text-center">
            <h3 className="text-lg font-bold text-white mb-2">No events yet</h3>
            <p className="text-sm text-[#7a7270]">Check back soon.</p>
          </div>
        ) : (
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible">
            {shown.map((event) => (
              <div
                key={event.id}
                className="w-[82%] sm:w-[60%] shrink-0 snap-center md:w-auto"
              >
                <EventCard event={event} />
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-[#333333] hover:border-[#c9a84c] text-[#b8b0a8] hover:text-[#c9a84c] font-semibold rounded-full text-sm transition-all"
          >
            View all events <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
