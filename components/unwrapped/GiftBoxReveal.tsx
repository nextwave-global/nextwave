"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Volume2, VolumeX } from "lucide-react";
import {
  playBoxShake,
  playRevealChord,
  startBackgroundMusic,
  triggerHaptic,
} from "./sound";

interface GiftBoxRevealProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  accentHex: string;
  glowRgba: string;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onTriggerBurst: (palette?: string[]) => void;
  onOpened: () => void;
  burstPalette?: string[];
  tagLabel?: string;
}

const TAP_PROMPTS = [
  "Tap the box to open",
  "Nice, it's glowing. Tap again",
  "One last tap",
];

export function GiftBoxReveal({
  eyebrow,
  title,
  subtitle,
  accentHex,
  glowRgba,
  soundEnabled,
  onToggleSound,
  onTriggerBurst,
  onOpened,
  burstPalette,
  tagLabel = "2026",
}: GiftBoxRevealProps) {
  const [taps, setTaps] = useState(0);
  const [opening, setOpening] = useState(false);
  const openTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const triggerOpen = () => {
    if (opening) return;
    setOpening(true);
    setTaps(3);
    startBackgroundMusic(soundEnabled);
    playRevealChord(soundEnabled);
    triggerHaptic([20, 40, 60]);
    onTriggerBurst(burstPalette);

    openTimerRef.current = window.setTimeout(() => {
      onOpened();
    }, 1050);
  };

  const handleTap = () => {
    if (opening) return;
    startBackgroundMusic(soundEnabled);
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      triggerOpen();
      return;
    }

    const next = taps + 1;
    if (next >= 3) {
      triggerOpen();
      return;
    }
    setTaps(next);
    playBoxShake(soundEnabled, next === 1 ? 1 : 2);
    triggerHaptic(next === 1 ? 18 : [18, 25, 25]);
  };

  const wobbleClass =
    taps === 1
      ? "nw-box-wobble-1"
      : taps === 2
        ? "nw-box-wobble-2"
        : !opening
          ? "nw-float-soft"
          : "";

  const glowIntensity = opening
    ? 1
    : taps === 2
      ? 0.72
      : taps === 1
        ? 0.45
        : 0.28;

  return (
    <div className="relative nw-story-h flex flex-col items-center justify-center px-6 py-12 overflow-hidden bg-[#080808] text-white transition-opacity duration-500 opacity-100">
      {/* Animated ambient aurora spotlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          background: `radial-gradient(ellipse at 50% 44%, ${glowRgba}, transparent 58%)`,
          opacity: glowIntensity,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
      />

      {/* Rotating sunburst rays appearing on tap/open */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute h-[520px] w-[520px] sm:h-[680px] sm:w-[680px] rounded-full transition-all duration-700 ${
          taps > 0 || opening ? "nw-rays-spin opacity-100" : "opacity-0"
        }`}
        style={{
          background: `conic-gradient(from 0deg, transparent 0deg, ${glowRgba} 18deg, transparent 36deg, transparent 90deg, ${glowRgba} 108deg, transparent 126deg, transparent 180deg, ${glowRgba} 198deg, transparent 216deg, transparent 270deg, ${glowRgba} 288deg, transparent 306deg)`,
          transform: opening
            ? "scale(1.6)"
            : taps === 2
              ? "scale(1.1)"
              : "scale(0.85)",
          filter: "blur(8px)",
        }}
      />

      {/* Sound toggle */}
      <button
        type="button"
        onClick={onToggleSound}
        aria-label={soundEnabled ? "Mute audio" : "Enable audio"}
        className="absolute top-5 right-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-3.5 py-2 text-xs font-semibold text-[#d7d0c7] hover:border-[#c9a84c]/60 hover:text-[#f0d98c] transition"
      >
        {soundEnabled ? (
          <Volume2 className="h-3.5 w-3.5" />
        ) : (
          <VolumeX className="h-3.5 w-3.5" />
        )}
        <span>{soundEnabled ? "Sound on" : "Muted"}</span>
      </button>

      {/* Top label */}
      <div
        className={`relative z-20 text-center max-w-md mb-10 transition-all duration-500 ${
          opening ? "-translate-y-6 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <p
          className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.26em] mb-3"
          style={{ color: accentHex }}
        >
          <Image
            src="/logo.png"
            alt="NextWave Global"
            width={16}
            height={16}
            className="h-4 w-4 rounded-sm object-contain"
          />
          {eyebrow}
        </p>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-tight">
          {title}
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#b8b0a8] leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* Tactile Luxury Gift Box */}
      <button
        type="button"
        onClick={handleTap}
        aria-label={`Open gift box (${3 - taps} ${3 - taps === 1 ? "tap" : "taps"} remaining)`}
        className="group relative z-20 flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f0d98c] focus-visible:ring-offset-8 focus-visible:ring-offset-[#080808] rounded-3xl"
      >
        {/* Floor glow */}
        <div
          aria-hidden="true"
          className="absolute -bottom-6 h-12 w-56 sm:w-64 rounded-full blur-2xl transition-all duration-500"
          style={{
            backgroundColor: glowRgba,
            transform: opening ? "scale(2.2)" : `scale(${1 + taps * 0.22})`,
          }}
        />

        {/* Box assembly */}
        <div
          className={`relative w-52 h-52 sm:w-60 sm:h-60 select-none ${wobbleClass}`}
        >
          {/* Radiant beam pouring out of the box once cracked/opened */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-28 w-44 sm:w-52 rounded-full blur-xl transition-all duration-700 ${
              opening
                ? "h-[360px] opacity-95 -translate-y-12"
                : taps === 2
                  ? "h-24 opacity-80"
                  : taps === 1
                    ? "h-12 opacity-50"
                    : "h-4 opacity-0"
            }`}
            style={{
              background: `linear-gradient(to top, ${accentHex}, rgba(255,250,235,0.85), transparent)`,
            }}
          />

          {/* Ribbon bow + lid */}
          <div
            className={`absolute left-1/2 -translate-x-1/2 top-4 z-30 w-52 sm:w-60 transition-all duration-700 ${
              opening
                ? "nw-box-lid-pop"
                : taps === 2
                  ? "-translate-y-4 -rotate-3"
                  : taps === 1
                    ? "-translate-y-1.5 rotate-2"
                    : "group-hover:-translate-y-1.5"
            }`}
          >
            {/* Sculpted satin double bow */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 70"
              className="mx-auto w-36 sm:w-40 h-14 sm:h-16 -mb-3 relative z-10 drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)]"
              fill="none"
            >
              {/* Left loop */}
              <path
                d="M90 48C68 10 20 6 18 32C16 54 62 56 90 48Z"
                fill={accentHex}
                fillOpacity="0.92"
              />
              <path
                d="M84 44C66 20 34 18 30 33C28 45 60 47 84 44Z"
                fill="#0d0d0d"
                fillOpacity="0.24"
              />
              {/* Right loop */}
              <path
                d="M90 48C112 10 160 6 162 32C164 54 118 56 90 48Z"
                fill={accentHex}
                fillOpacity="0.92"
              />
              <path
                d="M96 44C114 20 146 18 150 33C152 45 120 47 96 44Z"
                fill="#0d0d0d"
                fillOpacity="0.24"
              />
              {/* Ribbon tails */}
              <path
                d="M82 48L58 68L69 65L74 70L89 52"
                fill={accentHex}
                fillOpacity="0.82"
              />
              <path
                d="M98 48L122 68L111 65L106 70L91 52"
                fill={accentHex}
                fillOpacity="0.82"
              />
              {/* Center knot */}
              <rect
                x="78"
                y="34"
                width="24"
                height="20"
                rx="7"
                fill="#fff6e0"
                fillOpacity="0.92"
                stroke={accentHex}
                strokeWidth="2.5"
              />
            </svg>

            {/* Box lid */}
            <div
              className="relative mx-auto h-12 sm:h-14 w-[96%] rounded-xl border bg-gradient-to-b from-[#23201b] via-[#171512] to-[#0f0e0c] shadow-[0_14px_30px_rgba(0,0,0,0.65)] overflow-hidden"
              style={{ borderColor: `${accentHex}88` }}
            >
              {/* Satin shimmer sweep */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-25 bg-[linear-gradient(115deg,transparent_25%,rgba(255,255,255,0.6)_48%,transparent_65%)]"
              />
              {/* Vertical ribbon across lid */}
              <div
                className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 sm:w-9 shadow-inner"
                style={{
                  background: `linear-gradient(90deg, ${accentHex}aa, ${accentHex}, #fff6e0dd, ${accentHex}, ${accentHex}aa)`,
                }}
              />
              {/* Top specular lip */}
              <div
                className="absolute inset-x-0 top-0 h-px opacity-80"
                style={{ backgroundColor: accentHex }}
              />
            </div>
          </div>

          {/* Inner bright seam leaking light */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2 top-[116px] sm:top-[132px] z-20 h-2.5 w-40 sm:w-48 rounded-full blur-sm transition-all duration-500"
            style={{
              backgroundColor: accentHex,
              opacity: opening ? 1 : taps === 2 ? 0.9 : taps === 1 ? 0.55 : 0.2,
            }}
          />

          {/* Box body */}
          <div
            className={`absolute left-1/2 -translate-x-1/2 bottom-2 z-10 w-[84%] h-28 sm:h-32 rounded-b-2xl rounded-t-sm border border-t-0 bg-gradient-to-b from-[#1a1814] via-[#12110e] to-[#0b0a08] shadow-[0_28px_60px_rgba(0,0,0,0.85)] overflow-hidden transition-transform duration-700 ${
              opening
                ? "scale-95 opacity-0 translate-y-6"
                : "scale-100 opacity-100"
            }`}
            style={{ borderColor: `${accentHex}66` }}
          >
            {/* Vertical gold ribbon */}
            <div
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 sm:w-9"
              style={{
                background: `linear-gradient(90deg, ${accentHex}99, ${accentHex}, #fff6e0cc, ${accentHex}, ${accentHex}99)`,
              }}
            />
            {/* Horizontal ribbon */}
            <div
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-6 sm:h-7 opacity-95"
              style={{
                background: `linear-gradient(180deg, ${accentHex}aa, ${accentHex}, ${accentHex}88)`,
              }}
            />
            {/* Embossed gift tag */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="rounded-full border bg-[#0d0d0d]/95 px-3.5 py-1.5 shadow-xl"
                style={{ borderColor: `${accentHex}bb` }}
              >
                <span
                  className="text-[11px] font-black uppercase tracking-[0.22em]"
                  style={{ color: accentHex }}
                >
                  {tagLabel}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Anticipation indicator */}
        <div
          className={`mt-10 flex flex-col items-center gap-3 transition-all duration-500 ${
            opening ? "opacity-0 translate-y-4" : "opacity-100"
          }`}
        >
          <span
            className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] transition-all group-hover:scale-105"
            style={{
              borderColor: `${accentHex}66`,
              backgroundColor: `${accentHex}18`,
              color: accentHex,
            }}
          >
            {TAP_PROMPTS[Math.min(taps, TAP_PROMPTS.length - 1)]}
          </span>

          {/* Three seal dots */}
          <div className="flex items-center gap-2" aria-hidden="true">
            {[0, 1, 2].map((idx) => (
              <span
                key={idx}
                className="h-2 rounded-full transition-all duration-300"
                style={{
                  width: idx < taps ? "22px" : "8px",
                  backgroundColor:
                    idx < taps ? accentHex : "rgba(255,255,255,0.22)",
                }}
              />
            ))}
          </div>
        </div>
      </button>

      {/* Subtle instant skip */}
      <button
        type="button"
        onClick={triggerOpen}
        className={`relative z-20 mt-6 text-[11px] font-medium uppercase tracking-[0.2em] text-[#7a7270] hover:text-[#f0d98c] transition-opacity duration-300 ${
          opening ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        Open immediately
      </button>

      {/* White-gold flash boom right before transitioning */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-50 transition-opacity duration-700 ${
          opening ? "opacity-90" : "opacity-0"
        }`}
        style={{
          background: `radial-gradient(circle at 50% 50%, #fffaf0 0%, ${accentHex} 32%, transparent 72%)`,
        }}
      />
    </div>
  );
}
