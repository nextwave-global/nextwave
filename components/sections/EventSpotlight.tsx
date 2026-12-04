import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  Radio,
  Users,
} from "lucide-react";
import { EventCountdown } from "@/components/ui/EventCountdown";
import type { DbEvent } from "@/types/db";
import {
  computedStatus,
  formatEventDate,
  formatEventRange,
  isRegistrationOpen,
  statusColor,
  statusLabel,
} from "@/lib/events";

const LOW_SEATS = 100;

export function EventSpotlight({ event }: { event: DbEvent }) {
  const status = computedStatus(event);
  const open = isRegistrationOpen(event);
  const seatsLeft = Math.max(0, event.capacity - event.registered);
  const image = event.flyer_url || event.image;
  const tz = event.timezone ?? undefined;
  const cta =
    open && status === "live"
      ? "Join now"
      : open
        ? "Reserve your spot"
        : "View details";

  return (
    <article className="rounded-3xl border border-[#c9a84c]/30 bg-[#1a1a1a] overflow-hidden shadow-2xl shadow-[#c9a84c]/10">
      <div className="relative aspect-[16/10] bg-[#0d0d0d]">
        {image ? (
          <Image
            src={image}
            alt={event.title}
            fill
            priority
            className="object-cover object-top"
            sizes="(max-width: 1024px) 100vw, 520px"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#c9a84c]/15 to-transparent text-6xl">
            📅
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent" />

        <span
          className={`absolute top-3 left-3 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border bg-black/50 ${statusColor(status)}`}
        >
          {status === "live" && <Radio className="w-2.5 h-2.5 animate-pulse" />}
          {statusLabel(status)}
        </span>
        <span className="absolute top-3 right-3 bg-[#c9a84c] text-[#0d0d0d] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {event.price}
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <p className="text-[10px] font-bold uppercase tracking-widest text-[#c9a84c] mb-2">
          Featured event · {event.category}
        </p>
        <h2 className="text-xl sm:text-2xl font-bold text-white leading-tight">
          {event.title}
        </h2>
        {event.tagline && (
          <p className="text-sm text-[#b8b0a8] mt-1 line-clamp-2">
            {event.tagline}
          </p>
        )}

        <ul className="mt-4 space-y-2 text-sm text-[#b8b0a8]">
          <li className="flex items-center gap-2.5">
            <Calendar size={15} className="text-[#c9a84c] shrink-0" />
            {formatEventDate(event.starts_at, tz)}
          </li>
          <li className="flex items-center gap-2.5">
            <Clock size={15} className="text-[#c9a84c] shrink-0" />
            {formatEventRange(event.starts_at, event.ends_at, tz)}
          </li>
          <li className="flex items-center gap-2.5">
            <MapPin size={15} className="text-[#c9a84c] shrink-0" />
            <span className="truncate">{event.venue}</span>
          </li>
          {open && event.capacity > 0 && seatsLeft <= LOW_SEATS && (
            <li className="flex items-center gap-2.5 text-[#c9a84c] font-semibold">
              <Users size={15} className="shrink-0" />
              Only {seatsLeft} seats left
            </li>
          )}
        </ul>

        {event.starts_at && status === "upcoming" && (
          <div className="mt-5">
            <EventCountdown target={event.starts_at} />
          </div>
        )}

        <Link
          href={`/events/${event.slug}`}
          className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-xl transition-all active:scale-95 group"
        >
          {cta}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </article>
  );
}
