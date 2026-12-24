"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  Award,
  Check,
  Copy,
  Crown,
  Gift,
  Heart,
  PartyPopper,
  X,
} from "lucide-react";
import {
  ADMIN_TEAM_2026,
  findAdminBySlug,
  type AdminHonoree,
} from "@/lib/unwrapped-data";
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

const APPLAUSE_KEY = "nw_team_unwrapped_applause_v1";
const listeners = new Set<() => void>();

const subscribeApplause = (cb: () => void) => {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === APPLAUSE_KEY || e.key === null) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
};

const getServerSnapshot = () => "{}";
const readRawApplause = () => {
  try {
    return localStorage.getItem(APPLAUSE_KEY) ?? "{}";
  } catch {
    return "{}";
  }
};

function addApplause(slug: string): void {
  try {
    const parsed = JSON.parse(readRawApplause()) as Record<string, number>;
    parsed[slug] = (parsed[slug] ?? 0) + 1;
    localStorage.setItem(APPLAUSE_KEY, JSON.stringify(parsed));
  } catch {
    // Ignore storage issues in private browsing
  }
  listeners.forEach((cb) => cb());
}

function toKeepsakePayload(admin: AdminHonoree): KeepsakeCardPayload {
  return {
    eyebrow: "NextWave Global · Admin Honors",
    monogram: admin.monogram,
    title: admin.name,
    subtitle: admin.displayTitle,
    badge: admin.crownLabel,
    quote: admin.blushHeadline,
    statValue: admin.signatureStat.value,
    statLabel: admin.signatureStat.label,
    accentHex: admin.accentHex,
    glowRgba: admin.glowRgba,
    isRoyal: admin.isRoyal,
    fileName: `nextwave-2026-honor-${admin.slug}`,
  };
}

export function AdminUnwrappedClient() {
  const searchParams = useSearchParams();
  const focusAdmin = useMemo(
    () => findAdminBySlug(searchParams.get("for")),
    [searchParams],
  );

  // If opened with ?for=slug, put that honoree first right after the intro
  const orderedTeam = useMemo(() => {
    if (!focusAdmin) return ADMIN_TEAM_2026;
    return [
      focusAdmin,
      ...ADMIN_TEAM_2026.filter((a) => a.slug !== focusAdmin.slug),
    ];
  }, [focusAdmin]);

  const [opened, setOpened] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [cardModalAdmin, setCardModalAdmin] = useState<AdminHonoree | null>(
    null,
  );
  const [toast, setToast] = useState<{ text: string; color: string } | null>(
    null,
  );
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const fxRef = useRef<CelebrationHandle>(null);

  const rawApplause = useSyncExternalStore(
    subscribeApplause,
    readRawApplause,
    getServerSnapshot,
  );
  const applauseMap = useMemo(() => {
    try {
      return JSON.parse(rawApplause) as Record<string, number>;
    } catch {
      return {};
    }
  }, [rawApplause]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      disposeBackgroundMusic();
    };
  }, []);

  useEffect(() => {
    if (!cardModalAdmin) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCardModalAdmin(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cardModalAdmin]);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    setBackgroundMusicEnabled(next);
  };

  const fireBlush = (admin: AdminHonoree) => {
    addApplause(admin.slug);
    const count = (applauseMap[admin.slug] ?? 0) + 1;
    const line = admin.blushToasts[(count - 1) % admin.blushToasts.length];

    playBlushChime(soundEnabled);
    triggerHaptic([15, 20, 30]);
    fxRef.current?.burst("hearts", 0.5, 0.72, [
      admin.accentHex,
      "#fff6e0",
      "#f0a0b8",
    ]);

    setToast({ text: line, color: admin.accentHex });
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  };

  const copyPersonalLink = async (slug: string) => {
    const base =
      typeof window !== "undefined"
        ? `${window.location.origin}${window.location.pathname}`
        : "";
    const url = `${base}?for=${slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedSlug(slug);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedSlug(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const boxAccent = focusAdmin?.accentHex ?? "#f0d98c";
  const boxGlow = focusAdmin?.glowRgba ?? "rgba(240, 217, 140, 0.34)";

  const slides: StorySlide[] = [
    // Slide 1: Opening
    {
      id: "team-intro",
      durationMs: 7500,
      accentHex: boxAccent,
      glowRgba: boxGlow,
      content: (
        <div className="text-center max-w-2xl mx-auto py-8">
          <p
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1 text-[11px] font-bold uppercase tracking-[0.24em] mb-6 nw-badge-pop"
            style={{
              borderColor: `${boxAccent}66`,
              backgroundColor: `${boxAccent}14`,
              color: boxAccent,
            }}
          >
            <Crown className="h-3.5 w-3.5" />
            The People Behind the Progress
          </p>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.05]">
            {focusAdmin ? (
              <>
                {focusAdmin.name},<br />
                <span style={{ color: focusAdmin.accentHex }}>
                  this one&apos;s for you.
                </span>
              </>
            ) : (
              <>
                Before 2026 ends,
                <br />
                <span className="nw-shimmer-text">read this slowly.</span>
              </>
            )}
          </h1>
          <p className="mt-5 text-sm sm:text-base text-[#c6beb3] leading-relaxed max-w-xl mx-auto">
            {focusAdmin
              ? focusAdmin.openingWhisper
              : "Celebrating the amazing administrators who have contributed to building NextWave Global. People see the flyers and live events, so this is for the team behind them."}
          </p>
        </div>
      ),
    },
    // Slide 2: Interactive grid of the 6 admins
    {
      id: "constellation",
      durationMs: 10000,
      accentHex: "#f0d98c",
      glowRgba: "rgba(201, 168, 76, 0.24)",
      content: (
        <div className="text-center py-2">
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-[#c9a84c]">
            The Seven Behind NextWave
          </p>
          <h2 className="mt-2 text-2xl sm:text-4xl font-black tracking-tight text-white">
            Tap a name to jump right to their tribute
          </h2>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3.5 max-w-2xl mx-auto">
            {orderedTeam.map((admin, idx) => {
              const targetSlide = idx + 2;
              return (
                <button
                  key={admin.slug}
                  type="button"
                  onClick={() => setActiveIndex(targetSlide)}
                  className="group relative rounded-2xl border bg-[#131210]/90 p-5 flex flex-col items-center text-center transition hover:-translate-y-1 active:scale-95"
                  style={{
                    borderColor: `${admin.accentHex}44`,
                  }}
                >
                  <div
                    className="h-14 w-14 rounded-full border-2 flex items-center justify-center mb-3 transition group-hover:scale-110"
                    style={{
                      borderColor: admin.accentHex,
                      backgroundColor: admin.accentSoft,
                      boxShadow: `0 0 24px ${admin.glowRgba}`,
                    }}
                  >
                    <span className="text-lg font-black text-white">
                      {admin.monogram}
                    </span>
                  </div>
                  <p className="text-sm font-black text-white flex items-center gap-1">
                    {admin.name}
                    {admin.isRoyal && (
                      <Crown
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: admin.accentHex }}
                      />
                    )}
                  </p>
                  <p
                    className="text-[10px] font-bold uppercase tracking-[0.16em] mt-1"
                    style={{ color: admin.accentHex }}
                  >
                    {admin.displayTitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      ),
    },
    // Slides 3 to 8: Individual spotlight tributes
    ...orderedTeam.map((admin): StorySlide => {
      const hearts = applauseMap[admin.slug] ?? 0;
      return {
        id: `honoree-${admin.slug}`,
        durationMs: 14000,
        accentHex: admin.accentHex,
        glowRgba: admin.glowRgba,
        content: (
          <div
            className="relative rounded-3xl border bg-[#11100f]/80 backdrop-blur-sm p-6 sm:p-8 md:p-10 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
            style={{ borderColor: `${admin.accentHex}45` }}
          >
            {/* Watermark monogram */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-10 text-[180px] sm:text-[240px] font-black leading-none text-white/[0.03] select-none"
            >
              {admin.monogram}
            </span>

            <div className="relative z-10 flex flex-col gap-5">
              {/* Header line */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl border flex items-center justify-center shrink-0"
                    style={{
                      borderColor: `${admin.accentHex}88`,
                      backgroundColor: admin.accentSoft,
                      boxShadow: `0 0 28px ${admin.glowRgba}`,
                    }}
                  >
                    <span className="text-lg sm:text-xl font-black text-white">
                      {admin.monogram}
                    </span>
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-black text-white flex items-center gap-2 leading-tight">
                      {admin.name}
                      {admin.isRoyal && (
                        <Crown
                          className="h-5 w-5 shrink-0"
                          style={{ color: admin.accentHex }}
                        />
                      )}
                    </p>
                    <p className="text-xs text-[#b8b0a8]">
                      {admin.displayTitle}
                    </p>
                  </div>
                </div>

                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]"
                  style={{
                    borderColor: `${admin.accentHex}55`,
                    backgroundColor: admin.accentSoft,
                    color: admin.accentHex,
                  }}
                >
                  <Gift className="h-3 w-3" />
                  {admin.archetype}
                </span>
              </div>

              {/* Whisper and headline */}
              <div>
                <p className="text-xs italic text-[#9b938a] mb-2">
                  &ldquo;{admin.openingWhisper}&rdquo;
                </p>
                <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-[1.12] text-white">
                  {admin.blushHeadline}
                </h2>
                <p className="mt-3 text-sm text-[#d2cabf] leading-relaxed max-w-2xl">
                  {admin.loveNote}
                </p>
              </div>

              {/* Impact bullets and signature stat */}
              <div className="grid md:grid-cols-[1fr_auto] gap-4 items-stretch">
                <ul className="space-y-2">
                  {admin.contributions.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#e4ddd3] rounded-xl bg-white/[0.03] border border-white/[0.07] px-3.5 py-2.5"
                    >
                      <span
                        className="mt-1 h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: admin.accentHex }}
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div
                  className="rounded-2xl border px-5 py-4 flex md:flex-col items-center md:justify-center justify-between gap-2 text-center min-w-[140px]"
                  style={{
                    borderColor: `${admin.accentHex}45`,
                    backgroundColor: admin.accentSoft,
                  }}
                >
                  <span
                    className="text-2xl sm:text-3xl font-black leading-none"
                    style={{ color: admin.accentHex }}
                  >
                    {admin.signatureStat.value}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d2cabf] max-w-[120px]">
                    {admin.signatureStat.label}
                  </span>
                </div>
              </div>

              {/* Superpower pills */}
              <div className="flex flex-wrap gap-2">
                {admin.superpowers.map((power) => (
                  <span
                    key={power}
                    className="rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#d2cabf]"
                  >
                    {power}
                  </span>
                ))}
              </div>

              {/* Interactive flowers and keepsake buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => fireBlush(admin)}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-[#090909] transition hover:scale-105 active:scale-95"
                  style={{ backgroundColor: admin.accentHex }}
                >
                  <Heart className="h-3.5 w-3.5 fill-current" />
                  Send flowers
                  {hearts > 0 && (
                    <span className="rounded-full bg-black/25 px-2 py-0.5 text-[10px] font-black">
                      {hearts}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setCardModalAdmin(admin)}
                  className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-bold transition hover:scale-105 active:scale-95"
                  style={{
                    borderColor: `${admin.accentHex}66`,
                    color: admin.accentHex,
                  }}
                >
                  <Award className="h-3.5 w-3.5" />
                  Keepsake Card
                </button>
              </div>
            </div>
          </div>
        ),
      };
    }),
    // Finale: Group Toast and Personal Link Sender
    {
      id: "finale",
      durationMs: 18000,
      accentHex: "#f0d98c",
      glowRgba: "rgba(240, 217, 140, 0.28)",
      content: (
        <div className="text-center max-w-3xl mx-auto py-3">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.26em] text-[#f0d98c]">
            <Image
              src="/logo.png"
              alt="NextWave Global"
              width={16}
              height={16}
              className="h-4 w-4 rounded-sm object-contain"
            />
            Take A Bow
          </p>
          <h2 className="mt-2 text-3xl sm:text-5xl font-black tracking-tight text-white">
            Thank you for building this together.
          </h2>
          <p className="mt-3 text-sm text-[#b8b0a8] max-w-xl mx-auto">
            Send each admin their own wrapped gift link—when they open it, the
            box is addressed directly to them.
          </p>

          <div className="mt-7 grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-left">
            {ADMIN_TEAM_2026.map((admin) => {
              const isCopied = copiedSlug === admin.slug;
              return (
                <div
                  key={admin.slug}
                  className="group relative rounded-2xl border bg-[#131210]/95 p-4 flex flex-col gap-3 transition hover:-translate-y-0.5"
                  style={{
                    borderColor: `${admin.accentHex}44`,
                    boxShadow: `0 12px 30px -18px ${admin.glowRgba}`,
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="h-10 w-10 shrink-0 rounded-full border flex items-center justify-center text-xs font-black text-white"
                      style={{
                        borderColor: admin.accentHex,
                        backgroundColor: admin.accentSoft,
                      }}
                    >
                      {admin.monogram}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-black text-white truncate flex items-center gap-1.5">
                        {admin.name}
                        {admin.isRoyal && (
                          <Crown
                            className="h-3.5 w-3.5 shrink-0"
                            style={{ color: admin.accentHex }}
                          />
                        )}
                      </p>
                      <p className="text-[11px] text-[#9b938a] truncate">
                        {admin.displayTitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
                    <span
                      className="inline-flex items-center gap-1.5 text-[11px] font-medium truncate"
                      style={{ color: `${admin.accentHex}cc` }}
                    >
                      <Gift className="h-3 w-3 shrink-0" />
                      Gift for {admin.name.split(" ")[0]}
                    </span>

                    <button
                      type="button"
                      onClick={() => void copyPersonalLink(admin.slug)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold transition hover:scale-105 active:scale-95"
                      aria-label={`Copy ${admin.name}'s personal gift link`}
                      style={{
                        borderColor: `${admin.accentHex}66`,
                        backgroundColor: isCopied
                          ? admin.accentHex
                          : `${admin.accentHex}14`,
                        color: isCopied ? "#090909" : admin.accentHex,
                      }}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3 w-3" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy link
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              playBlushChime(soundEnabled);
              triggerHaptic([20, 30, 40]);
              fxRef.current?.burst("confetti", 0.5, 0.45);
            }}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#c9a84c] hover:bg-[#a8873a] px-7 py-3.5 text-sm font-bold text-[#090909] transition hover:scale-105 active:scale-95"
          >
            <PartyPopper className="h-4 w-4" />
            Pop confetti for the whole team
          </button>

          <p className="mt-6 text-sm font-semibold text-[#f0d98c]">
            That&apos;s all for now, see you next year.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="relative bg-[#080808] min-h-screen">
      <CelebrationCanvas ref={fxRef} />

      {!opened ? (
        <GiftBoxReveal
          eyebrow={
            focusAdmin
              ? "Sealed With Gratitude, Just For You"
              : "NextWave Global · Admin Circle"
          }
          title={
            focusAdmin
              ? `A gift for ${focusAdmin.name}`
              : "The People Behind the Progress"
          }
          subtitle={
            focusAdmin
              ? focusAdmin.openingWhisper
              : "Samson, Paul, Kenny, Abigail, George, Olamide, and Joan. Tap the box three times to open your tribute."
          }
          accentHex={boxAccent}
          glowRgba={boxGlow}
          tagLabel={focusAdmin ? focusAdmin.monogram : "VIP"}
          burstPalette={[boxAccent, "#fff6e0", "#f0a0b8", "#49c991", "#c3a3ff"]}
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
          editionLabel={
            focusAdmin
              ? `For ${focusAdmin.name}, 2026`
              : "Admin Circle · 2026 Unwrapped"
          }
          backHref="/"
          backLabel="Site"
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          onReplayBox={() => {
            setActiveIndex(0);
            setOpened(false);
          }}
          pausedExternally={cardModalAdmin !== null}
        />
      )}

      {/* Floating reaction toast */}
      {toast && (
        <div
          role="status"
          className="pointer-events-none fixed bottom-20 left-1/2 -translate-x-1/2 z-50 rounded-full border bg-[#0e0d0c]/95 px-5 py-2.5 text-xs font-bold shadow-2xl max-w-[calc(100vw-2rem)] text-center nw-badge-pop"
          style={{
            borderColor: `${toast.color}88`,
            color: toast.color,
            boxShadow: "0 12px 35px rgba(0,0,0,0.65)",
          }}
        >
          {toast.text}
        </div>
      )}

      {/* 3D Holographic Keepsake Modal */}
      {cardModalAdmin && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${cardModalAdmin.name} keepsake card`}
          onClick={() => setCardModalAdmin(null)}
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-black/85 backdrop-blur-md p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative m-auto flex flex-col items-center gap-4 w-full max-w-sm nw-badge-pop"
          >
            <button
              type="button"
              onClick={() => setCardModalAdmin(null)}
              aria-label="Close keepsake card"
              className="self-end inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20 transition"
            >
              <X className="h-4 w-4" />
            </button>
            <KeepsakeCard card={toKeepsakePayload(cardModalAdmin)} />
            <p className="text-[11px] text-[#9b938a] text-center">
              Move your finger or cursor over the card to tilt the foil.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
