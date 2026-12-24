import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap } from "lucide-react";
import {
  HeroHolidayBadge,
  HeroHolidayDecor,
} from "../holiday/HeroHolidayDecor";
import { EventSpotlight } from "../sections/EventSpotlight";
import { SITE } from "@/lib/site";
import type { DbEvent } from "@/types/db";

interface Props {
  event: DbEvent | null;
  stats: { eventsHosted: number; students: number };
}

// Only show the student count once it's a number worth showing
const MIN_STUDENTS_SHOWN = 25;

const fade = (ms: number) => ({ animationDelay: `${ms}ms` });

export default function Hero({ event, stats }: Props) {
  const numbers = [
    stats.eventsHosted > 0 && {
      value: String(stats.eventsHosted),
      label: stats.eventsHosted === 1 ? "event hosted" : "events hosted",
    },
    stats.students >= MIN_STUDENTS_SHOWN && {
      value: new Intl.NumberFormat("en-NG").format(stats.students),
      label: "student registrations",
    },
  ].filter((s): s is { value: string; label: string } => Boolean(s));

  return (
    <section className="relative hero-min-h flex items-center px-4 sm:px-6 pt-28 pb-16 overflow-hidden bg-[#0d0d0d]">
      {/* Backdrop: soft gold glow + faint grid that fades out at the edges */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_25%_20%,rgba(201,168,76,0.12),transparent_55%)]" />
      <div className="absolute inset-0 pointer-events-none opacity-60 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <HeroHolidayDecor />

      <div className="relative z-10 max-w-6xl mx-auto w-full grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
        {/* Left: message */}
        <div className="text-center lg:text-left">
          <div
            className="fade-up flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-5"
            style={fade(0)}
          >
            <p className="inline-flex items-center gap-2 text-[#c9a84c] text-xs font-bold uppercase tracking-[0.25em]">
              <span className="w-8 h-px bg-[#c9a84c]" />
              {SITE.name}
            </p>
            <HeroHolidayBadge />
          </div>

          <h1
            className="fade-up text-6xl sm:text-7xl xl:text-8xl font-black tracking-tighter leading-[0.98] mb-6"
            style={fade(80)}
          >
            <span className="block text-white">LEARN.</span>
            <span className="block text-gold-gradient">EARN.</span>
            <span className="block text-white">LEAD.</span>
          </h1>

          <p
            className="fade-up text-base sm:text-lg text-[#b8b0a8] mb-8 max-w-xl mx-auto lg:mx-0"
            style={fade(160)}
          >
            Empowering students worldwide to thrive beyond the classroom, with
            live events, a free resource library and a skills academy.
          </p>

          <div
            className="fade-up flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
            style={fade(240)}
          >
            <a
              href={SITE.academyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-full transition-all hover:shadow-lg hover:shadow-[#c9a84c]/25 active:scale-95"
            >
              <GraduationCap className="w-5 h-5" />
              Go to the Academy
              <span className="inline-flex items-center gap-1 rounded-full bg-[#0d0d0d]/15 px-2 py-0.5 text-[9px] font-black tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-green-600 animate-pulse" />
                LIVE
              </span>
            </a>
            <Link
              href="/library"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1a1a1a] hover:bg-[#2a2a2a] text-white font-bold rounded-full border border-[#333333] hover:border-[#c9a84c] transition-all active:scale-95"
            >
              <BookOpen className="w-5 h-5 text-[#c9a84c]" />
              Free library
            </Link>
          </div>

          <div
            className="fade-up mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-4"
            style={fade(320)}
          >
            {numbers.map((s) => (
              <div key={s.label} className="text-left">
                <p className="text-2xl font-black text-white leading-none">
                  {s.value}
                </p>
                <p className="text-[11px] uppercase tracking-wider text-[#7a7270] mt-1">
                  {s.label}
                </p>
              </div>
            ))}
            <p className="text-xs text-[#7a7270]">
              🎓 Free certificates &nbsp;·&nbsp; 🌍 Global community
            </p>
          </div>
        </div>

        {/* Right: the one place the featured event is promoted */}
        <div className="fade-up" style={fade(200)}>
          {event ? (
            <EventSpotlight event={event} />
          ) : (
            <div className="rounded-3xl border border-[#333333] bg-[#1a1a1a] p-8 text-center">
              <p className="text-4xl mb-3">📅</p>
              <h2 className="text-xl font-bold text-white mb-2">
                Next event coming soon
              </h2>
              <p className="text-sm text-[#b8b0a8] mb-6">
                Join our community to hear first when registration opens.
              </p>
              <a
                href={SITE.socials.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-full text-sm transition-all active:scale-95"
              >
                Get updates on Telegram <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
