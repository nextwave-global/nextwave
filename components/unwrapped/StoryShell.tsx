"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import { playTap } from "./sound";

export interface StorySlide {
  id: string;
  durationMs?: number;
  glowRgba: string;
  accentHex: string;
  content: React.ReactNode;
}

interface StoryShellProps {
  slides: StorySlide[];
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  editionLabel: string;
  backHref: string;
  backLabel: string;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onReplayBox: () => void;
  pausedExternally?: boolean;
}

const DEFAULT_DURATION_MS = 9000;

export function StoryShell({
  slides,
  activeIndex,
  onChangeIndex,
  editionLabel,
  backHref,
  backLabel,
  soundEnabled,
  onToggleSound,
  onReplayBox,
  pausedExternally = false,
}: StoryShellProps) {
  const [autoPlay, setAutoPlay] = useState(true);
  const [prevActiveIndex, setPrevActiveIndex] = useState(activeIndex);
  const [progressState, setProgressState] = useState({
    index: activeIndex,
    value: 0,
  });
  const progressRef = useRef({ index: activeIndex, value: 0 });
  const touchStartX = useRef<number | null>(null);

  if (prevActiveIndex !== activeIndex) {
    setPrevActiveIndex(activeIndex);
    setProgressState({ index: activeIndex, value: 0 });
  }

  const progress =
    progressState.index === activeIndex ? progressState.value : 0;

  const currentSlide = slides[activeIndex] ?? slides[0];
  const duration = currentSlide?.durationMs ?? DEFAULT_DURATION_MS;

  const goNext = useCallback(() => {
    if (activeIndex < slides.length - 1) {
      playTap(soundEnabled);
      onChangeIndex(activeIndex + 1);
    }
  }, [activeIndex, onChangeIndex, slides.length, soundEnabled]);

  const goPrev = useCallback(() => {
    if (activeIndex > 0) {
      playTap(soundEnabled);
      onChangeIndex(activeIndex - 1);
    }
  }, [activeIndex, onChangeIndex, soundEnabled]);

  // Keep progress ref synced whenever slide index changes
  useEffect(() => {
    if (progressRef.current.index !== activeIndex) {
      progressRef.current = { index: activeIndex, value: 0 };
    }
  }, [activeIndex]);

  // Auto-advance timer (pauses cleanly on last slide, modal, or hidden tab)
  useEffect(() => {
    if (!autoPlay || pausedExternally || activeIndex >= slides.length - 1) {
      return;
    }
    if (progressRef.current.index !== activeIndex) {
      progressRef.current = { index: activeIndex, value: 0 };
    }
    const tickMs = 60;
    const step = (tickMs / duration) * 100;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      const next = progressRef.current.value + step;
      if (next >= 100) {
        progressRef.current = { index: activeIndex, value: 0 };
        window.clearInterval(id);
        onChangeIndex(Math.min(activeIndex + 1, slides.length - 1));
        return;
      }
      progressRef.current = { index: activeIndex, value: next };
      setProgressState({ index: activeIndex, value: next });
    }, tickMs);

    return () => window.clearInterval(id);
  }, [
    activeIndex,
    autoPlay,
    duration,
    onChangeIndex,
    pausedExternally,
    slides.length,
  ]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (pausedExternally) return;
      if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === " ") {
        const target = e.target;
        if (
          target instanceof HTMLElement &&
          target.closest("button, a, input, textarea, select")
        ) {
          return;
        }
        e.preventDefault();
        setAutoPlay((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, pausedExternally]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta =
      (e.changedTouches[0]?.clientX ?? touchStartX.current) -
      touchStartX.current;
    touchStartX.current = null;
    if (delta < -50) goNext();
    else if (delta > 50) goPrev();
  };

  return (
    <div
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative nw-story-h flex flex-col overflow-hidden bg-[#080808] text-white"
    >
      {/* Dynamic aura matching active slide */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse at 50% 18%, ${currentSlide.glowRgba}, transparent 60%), radial-gradient(ellipse at 85% 90%, rgba(201,168,76,0.09), transparent 55%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
      />

      {/* Top chrome: progress bars + controls */}
      <header className="relative z-30 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-4 pb-2">
        <div className="flex items-center gap-1.5 mb-2">
          {slides.map((s, idx) => {
            const fill =
              idx < activeIndex ? 100 : idx === activeIndex ? progress : 0;
            return (
              <button
                key={s.id}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={idx === activeIndex ? "step" : undefined}
                onClick={() => {
                  playTap(soundEnabled);
                  onChangeIndex(idx);
                }}
                className="flex-1 py-3 flex items-center focus:outline-none group"
              >
                <span className="w-full h-1 rounded-full bg-white/15 overflow-hidden block">
                  <span
                    className="block h-full rounded-full transition-all duration-75"
                    style={{
                      width: `${fill}%`,
                      backgroundColor:
                        idx <= activeIndex
                          ? currentSlide.accentHex
                          : "transparent",
                    }}
                  />
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href={backHref}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-[11px] font-semibold text-[#d7d0c7] hover:border-[#c9a84c]/60 hover:text-[#f0d98c] transition shrink-0"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{backLabel}</span>
            </Link>
            <span
              className="truncate text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em]"
              style={{ color: currentSlide.accentHex }}
            >
              {editionLabel}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              aria-label={autoPlay ? "Pause stories" : "Play stories"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/40 text-[#d7d0c7] hover:border-[#c9a84c]/60 hover:text-[#f0d98c] transition"
            >
              {autoPlay ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? "Mute chimes" : "Enable chimes"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/40 text-[#d7d0c7] hover:border-[#c9a84c]/60 hover:text-[#f0d98c] transition"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={onReplayBox}
              title="Replay gift box"
              aria-label="Replay gift box"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/40 text-[#d7d0c7] hover:border-[#c9a84c]/60 hover:text-[#f0d98c] transition"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main animated stage */}
      <main className="relative z-20 flex-1 flex flex-col px-4 sm:px-6 py-4 overflow-y-auto">
        <div
          key={currentSlide.id}
          className="w-full max-w-4xl mx-auto my-auto nw-slide-enter"
        >
          {currentSlide.content}
        </div>
      </main>

      {/* Bottom prev/next controls */}
      <footer className="relative z-30 w-full max-w-4xl mx-auto px-4 sm:px-6 pb-5 pt-2 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={goPrev}
          disabled={activeIndex === 0}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-4 py-2 text-xs font-bold text-[#d7d0c7] disabled:opacity-25 disabled:pointer-events-none hover:border-[#c9a84c]/60 hover:text-[#f0d98c] transition"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </button>

        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7a7270]">
          {activeIndex + 1} / {slides.length}
        </span>

        <button
          type="button"
          onClick={goNext}
          disabled={activeIndex === slides.length - 1}
          className="inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold text-[#090909] disabled:opacity-25 disabled:pointer-events-none transition hover:scale-105 active:scale-95"
          style={{ backgroundColor: currentSlide.accentHex }}
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </button>
      </footer>
    </div>
  );
}
