"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  GraduationCap,
  Heart,
  Layers,
  Share2,
  Trophy,
} from "lucide-react";
import type { PublicUnwrappedData } from "@/lib/unwrapped-data";
import { CelebrationCanvas, type CelebrationHandle } from "./CelebrationCanvas";
import { GiftBoxReveal } from "./GiftBoxReveal";
import { KeepsakeCard, type KeepsakeCardPayload } from "./KeepsakeCard";
import {
  disposeBackgroundMusic,
  playBlushChime,
  setBackgroundMusicEnabled,
  triggerHaptic,
} from "./sound";
import { StoryShell, type StorySlide } from "./StoryShell";

function CountUp({ target }: { target: number }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const start = performance.now();
    const duration = reduced ? 0 : 950;
    let raf = 0;

    const step = (now: number) => {
      if (duration === 0) {
        setValue(target);
        return;
      }
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return <span>{value}</span>;
}

export function PublicUnwrappedClient({ data }: { data: PublicUnwrappedData }) {
  const [opened, setOpened] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [cheers, setCheers] = useState(0);
  const [copied, setCopied] = useState(false);
  const copiedTimerRef = useRef<number | null>(null);
  const fxRef = useRef<CelebrationHandle>(null);

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
      disposeBackgroundMusic();
    };
  }, []);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    setBackgroundMusicEnabled(next);
  };

  const posterCard: KeepsakeCardPayload = {
    eyebrow: "NextWave Global · Unwrapped",
    monogram: "NW",
    title: `${data.year} Wrapped`,
    subtitle: "Learn · Earn · Lead",
    badge: `${data.eventsHosted} Events · Academy & Library`,
    quote: data.tagline,
    statValue: String(data.eventsHosted),
    statLabel: `Events hosted, plus 2 builds`,
    accentHex: "#f0d98c",
    glowRgba: "rgba(201, 168, 76, 0.28)",
    fileName: `nextwave-global-${data.year}-unwrapped`,
  };

  const handleCheer = () => {
    setCheers((c) => c + 1);
    playBlushChime(soundEnabled);
    triggerHaptic(20);
    fxRef.current?.burst("hearts", 0.5, 0.65, [
      "#f0d98c",
      "#c9a84c",
      "#49c991",
      "#fff6e0",
    ]);
  };

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const shareText = `NextWave Global ${data.year} Unwrapped: ${data.eventsHosted} events hosted, plus the NextWave Academy and Library built.`;
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      try {
        await navigator.share({
          title: `NextWave Global ${data.year} Unwrapped`,
          text: shareText,
          url,
        });
        return;
      } catch {
        // User cancelled or share unavailable, fall through to copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
      copiedTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  const slides: StorySlide[] = [
    {
      id: "cover",
      durationMs: 7500,
      accentHex: "#f0d98c",
      glowRgba: "rgba(201, 168, 76, 0.28)",
      content: (
        <div className="text-center py-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#c9a84c]/40 bg-[#c9a84c]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.24em] text-[#f0d98c] mb-6 nw-badge-pop">
            <Image
              src="/logo.png"
              alt="NextWave Global"
              width={16}
              height={16}
              className="h-4 w-4 rounded-sm object-contain"
            />
            NextWave Global · Year in Review
          </p>
          <h1 className="text-7xl sm:text-8xl md:text-9xl font-black tracking-tighter leading-none nw-shimmer-text">
            {data.year}
          </h1>
          <h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-tight text-white">
            What a year.
          </h2>
          <p className="mt-5 max-w-xl mx-auto text-sm sm:text-base text-[#b8b0a8] leading-relaxed">
            {data.heroSubline}
          </p>
        </div>
      ),
    },
    {
      id: "numbers",
      durationMs: 8500,
      accentHex: "#c9a84c",
      glowRgba: "rgba(201, 168, 76, 0.24)",
      content: (
        <div className="text-center py-4">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#c9a84c] mb-4">
            The Scoreboard
          </p>
          <div className="inline-flex flex-col items-center">
            <span className="text-[110px] sm:text-[148px] font-black leading-none tracking-tighter text-white drop-shadow-[0_0_40px_rgba(201,168,76,0.3)]">
              <CountUp target={data.eventsHosted} />
            </span>
            <span className="text-sm sm:text-base font-bold uppercase tracking-[0.26em] text-[#f0d98c] mt-2">
              {data.eventsHosted === 1 ? "Event Hosted" : "Events Hosted"} in{" "}
              {data.year}
            </span>
          </div>

          <div className="mt-9 grid sm:grid-cols-3 gap-3.5 max-w-3xl mx-auto">
            {data.communityHighlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-[#141311]/90 p-5 text-left"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9b938a]">
                  {item.label}
                </p>
                <p className="mt-1.5 text-2xl font-black text-[#f0d98c]">
                  {item.value}
                </p>
                <p className="mt-1.5 text-xs text-[#b8b0a8] leading-relaxed">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "events",
      durationMs: 12000,
      accentHex: "#49c991",
      glowRgba: "rgba(73, 201, 145, 0.2)",
      content: (
        <div className="py-2">
          <div className="text-center mb-6">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.24em] text-[#49c991]">
              <Calendar className="h-3.5 w-3.5" />
              Every Stop of {data.year}
            </p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-black tracking-tight text-white">
              The four events of {data.year}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-3.5 max-w-3xl mx-auto">
            {data.events.map((ev, idx) => (
              <div
                key={ev.id}
                className="rounded-2xl border border-white/10 bg-[#131312]/90 p-5 flex flex-col gap-2 transition hover:border-[#c9a84c]/45"
                style={{ animationDelay: `${idx * 70}ms` }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f0d98c]">
                    {ev.month}
                    {ev.format ? `, ${ev.format}` : ""}
                  </span>
                  <span className="rounded-full bg-[#49c991]/15 border border-[#49c991]/35 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-[#49c991]">
                    {ev.category}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                  {ev.title}
                </h3>
                <p className="text-xs text-[#a59d94] leading-relaxed">
                  {ev.highlight}
                </p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "built",
      durationMs: 10000,
      accentHex: "#7db4ff",
      glowRgba: "rgba(125, 180, 255, 0.22)",
      content: (
        <div className="py-4 max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.24em] text-[#7db4ff]">
              <Layers className="h-3.5 w-3.5" />
              What We Built in {data.year}
            </p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-black tracking-tight text-white">
              Academy built. Library built.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {data.builds.map((item) => {
              const Icon = item.id === "academy" ? GraduationCap : BookOpen;
              return (
                <div
                  key={item.id}
                  className="rounded-3xl border border-[#7db4ff]/30 bg-[#121316]/90 p-6 flex flex-col gap-3 shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="h-12 w-12 rounded-2xl border border-[#7db4ff]/45 bg-[#7db4ff]/15 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-[#7db4ff]" />
                    </div>
                    <span className="rounded-full border border-[#7db4ff]/40 bg-[#7db4ff]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#7db4ff]">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f0d98c] mt-1">
                    {item.label}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#b8b0a8] leading-relaxed">
                    {item.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      ),
    },
    {
      id: "peak",
      durationMs: 8500,
      accentHex: "#f0d98c",
      glowRgba: "rgba(240, 217, 140, 0.25)",
      content: (
        <div className="text-center max-w-2xl mx-auto py-8">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#f0d98c]/45 bg-[#f0d98c]/10 shadow-[0_0_40px_rgba(240,217,140,0.25)]">
            <Trophy className="h-8 w-8 text-[#f0d98c]" />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#c9a84c]">
            {data.peakMoment.month}
          </p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            {data.peakMoment.title}
          </h2>
          <p className="mt-5 text-sm sm:text-base text-[#b8b0a8] leading-relaxed">
            {data.peakMoment.caption}
          </p>
        </div>
      ),
    },
    {
      id: "pillars",
      durationMs: 9000,
      accentHex: "#f0b059",
      glowRgba: "rgba(240, 176, 89, 0.2)",
      content: (
        <div className="max-w-2xl mx-auto py-4">
          <div className="text-center mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#f0b059]">
              Our {data.year} Focus
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight text-white">
              Learn · Earn · Lead
            </h2>
          </div>

          <div className="space-y-5">
            {data.pillarSplit.map((p) => (
              <div
                key={p.pillar}
                className="rounded-2xl border border-white/10 bg-[#141311]/90 p-5"
              >
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <span className="text-lg font-black text-white">
                    {p.pillar}
                  </span>
                  <span
                    className="text-2xl font-black"
                    style={{ color: p.accent }}
                  >
                    {p.percent}%
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full nw-bar-grow"
                    style={{
                      width: `${p.percent}%`,
                      backgroundColor: p.accent,
                    }}
                  />
                </div>
                <p className="mt-2.5 text-xs text-[#a59d94]">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "community",
      durationMs: 9500,
      accentHex: "#f0a0b8",
      glowRgba: "rgba(240, 160, 184, 0.22)",
      content: (
        <div className="text-center max-w-xl mx-auto py-6">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#f0a0b8]">
            To Every Student Who Showed Up
          </p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            You made this worth building.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#b8b0a8] leading-relaxed">
            {data.closingMessage}
          </p>

          <button
            type="button"
            onClick={handleCheer}
            className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-[#f0a0b8]/50 bg-[#f0a0b8]/15 px-7 py-3.5 text-sm font-bold text-[#ffd6e2] transition hover:scale-105 hover:bg-[#f0a0b8]/25 active:scale-95"
          >
            <Heart className="h-4 w-4 fill-current" />
            Toast to {data.year}
            {cheers > 0 && (
              <span className="rounded-full bg-black/40 px-2 py-0.5 text-xs">
                {cheers}
              </span>
            )}
          </button>
        </div>
      ),
    },
    {
      id: "keepsake",
      durationMs: 14000,
      accentHex: "#f0d98c",
      glowRgba: "rgba(201, 168, 76, 0.28)",
      content: (
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 py-2">
          <KeepsakeCard card={posterCard} />

          <div className="text-center lg:text-left max-w-sm">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#c9a84c]">
              Ready for {data.year + 1}?
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-black text-white leading-tight">
              Share your recap and keep going.
            </h2>
            <p className="mt-3 text-sm text-[#b8b0a8] leading-relaxed">
              Tilt the card, save the Story PNG, and check out what is live on
              NextWave.
            </p>

            <div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-2.5">
              <button
                type="button"
                onClick={() => void handleShare()}
                className="inline-flex items-center gap-2 rounded-full bg-[#c9a84c] hover:bg-[#a8873a] px-5 py-2.5 text-xs font-bold text-[#0d0d0d] transition active:scale-95"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Share2 className="h-3.5 w-3.5" />
                )}
                {copied ? "Link copied" : "Share Unwrapped"}
              </button>
              <Link
                href="/events"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#c9a84c] px-4 py-2.5 text-xs font-bold text-white transition"
              >
                Events <ArrowRight className="h-3.5 w-3.5 text-[#c9a84c]" />
              </Link>
              <Link
                href="/library"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#c9a84c] px-4 py-2.5 text-xs font-bold text-white transition"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#c9a84c]" /> Library
              </Link>
              <Link
                href="/#about"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#c9a84c] px-4 py-2.5 text-xs font-bold text-white transition"
              >
                <GraduationCap className="h-3.5 w-3.5 text-[#c9a84c]" /> About
              </Link>
            </div>

            <p className="mt-7 text-sm font-semibold text-[#f0d98c]">
              {data.nextYearTeaser}
            </p>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="relative bg-[#080808] min-h-screen">
      <CelebrationCanvas ref={fxRef} />
      {!opened ? (
        <GiftBoxReveal
          eyebrow="NextWave Global · Year in Review"
          title={`Your ${data.year} Unwrapped`}
          subtitle="Four events, the Academy and Library built, and a full year of showing up. Tap the box three times to open your recap."
          accentHex="#f0d98c"
          glowRgba="rgba(201, 168, 76, 0.34)"
          tagLabel={String(data.year)}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          onTriggerBurst={(p) => fxRef.current?.burst("confetti", 0.5, 0.48, p)}
          onOpened={() => setOpened(true)}
        />
      ) : (
        <StoryShell
          slides={slides}
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
          editionLabel={`NextWave · ${data.year} Unwrapped`}
          backHref="/"
          backLabel="Home"
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          onReplayBox={() => {
            setActiveIndex(0);
            setOpened(false);
          }}
        />
      )}
    </div>
  );
}
