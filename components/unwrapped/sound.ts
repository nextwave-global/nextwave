export const UNWRAPPED_MUSIC_URL = "/audio/unwrapped.mp3";

const TARGET_VOLUME = 0.28;
const SYNTH_CHORD_INTERVAL_MS = 4200;

let audioCtx: AudioContext | null = null;
let bgAudio: HTMLAudioElement | null = null;
let fadeTimer: number | null = null;
let synthTimer: number | null = null;
let synthStep = 0;
let musicDesired = false;
let musicEnabled = true;
let useSynthFallback = false;
let visibilityBound = false;

const AMBIENT_CHORDS: number[][] = [
  [130.81, 196.0, 246.94, 293.66, 329.63], // Cmaj9
  [110.0, 164.81, 196.0, 246.94, 261.63], // Am9
  [87.31, 130.81, 174.61, 220.0, 261.63], // Fmaj7
  [98.0, 146.83, 196.0, 246.94, 293.66], // G6
];

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    const W = window as Window & {
      webkitAudioContext?: typeof AudioContext;
    };
    const Ctor = window.AudioContext || W.webkitAudioContext;
    if (!Ctor) return null;
    if (!audioCtx) audioCtx = new Ctor();
    if (audioCtx.state === "suspended") {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  volume: number,
  type: OscillatorType = "sine",
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
  gain.gain.setValueAtTime(0.0001, ctx.currentTime + startOffset);
  gain.gain.exponentialRampToValueAtTime(
    volume,
    ctx.currentTime + startOffset + 0.025,
  );
  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    ctx.currentTime + startOffset + duration,
  );
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + startOffset);
  osc.stop(ctx.currentTime + startOffset + duration + 0.04);
}

function clearFadeTimer(): void {
  if (fadeTimer !== null) {
    window.clearInterval(fadeTimer);
    fadeTimer = null;
  }
}

function stopSynthBed(): void {
  if (synthTimer !== null) {
    window.clearInterval(synthTimer);
    synthTimer = null;
  }
}

function playAmbientChord(): void {
  const ctx = getContext();
  if (!ctx || !musicDesired || !musicEnabled || document.hidden) return;
  const chord = AMBIENT_CHORDS[synthStep % AMBIENT_CHORDS.length];
  synthStep += 1;

  try {
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(680, ctx.currentTime);
    filter.connect(ctx.destination);

    chord.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      const peak = idx === 0 ? 0.03 : 0.016;
      const start = ctx.currentTime + idx * 0.08;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(peak, start + 1.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 4.3);

      osc.connect(gain);
      gain.connect(filter);
      osc.start(start);
      osc.stop(start + 4.5);
    });
  } catch {
    // Ignore synth playback restrictions silently
  }
}

function startSynthBed(): void {
  if (synthTimer !== null || !musicDesired || !musicEnabled) return;
  playAmbientChord();
  synthTimer = window.setInterval(playAmbientChord, SYNTH_CHORD_INTERVAL_MS);
}

function fadeInAudio(el: HTMLAudioElement): void {
  clearFadeTimer();
  el.volume = 0;
  fadeTimer = window.setInterval(() => {
    const next = Math.min(TARGET_VOLUME, el.volume + 0.028);
    el.volume = next;
    if (next >= TARGET_VOLUME) {
      clearFadeTimer();
    }
  }, 80);
}

function handleVisibilityChange(): void {
  if (typeof document === "undefined") return;
  if (document.hidden) {
    clearFadeTimer();
    bgAudio?.pause();
    stopSynthBed();
    return;
  }
  if (musicDesired && musicEnabled) {
    resumeMusicPlayback();
  }
}

function bindVisibility(): void {
  if (visibilityBound || typeof document === "undefined") return;
  document.addEventListener("visibilitychange", handleVisibilityChange);
  visibilityBound = true;
}

function unbindVisibility(): void {
  if (!visibilityBound || typeof document === "undefined") return;
  document.removeEventListener("visibilitychange", handleVisibilityChange);
  visibilityBound = false;
}

function ensureAudioElement(): HTMLAudioElement | null {
  if (typeof window === "undefined") return null;
  if (bgAudio) return bgAudio;
  try {
    const el = new Audio(UNWRAPPED_MUSIC_URL);
    el.loop = true;
    el.preload = "none";
    el.volume = 0;
    el.addEventListener("error", () => {
      if (!musicDesired || bgAudio !== el) return;
      useSynthFallback = true;
      clearFadeTimer();
      if (musicEnabled && !document.hidden) {
        startSynthBed();
      }
    });
    bgAudio = el;
    return el;
  } catch {
    useSynthFallback = true;
    return null;
  }
}

function resumeMusicPlayback(): void {
  if (typeof window === "undefined" || !musicDesired || !musicEnabled) return;
  if (document.hidden) return;
  bindVisibility();

  if (useSynthFallback) {
    startSynthBed();
    return;
  }

  const el = ensureAudioElement();
  if (!el) {
    useSynthFallback = true;
    startSynthBed();
    return;
  }

  const promise = el.play();
  if (promise && typeof promise.then === "function") {
    promise
      .then(() => {
        if (!musicEnabled || !musicDesired || document.hidden) {
          el.pause();
          return;
        }
        stopSynthBed();
        fadeInAudio(el);
      })
      .catch((err: unknown) => {
        const name = err instanceof DOMException ? err.name : "";
        if (name === "NotAllowedError") {
          return;
        }
        useSynthFallback = true;
        if (musicDesired && musicEnabled && !document.hidden) {
          startSynthBed();
        }
      });
  } else {
    fadeInAudio(el);
  }
}

export function startBackgroundMusic(enabled: boolean): void {
  musicDesired = true;
  musicEnabled = enabled;
  if (enabled) {
    resumeMusicPlayback();
  }
}

export function setBackgroundMusicEnabled(enabled: boolean): void {
  musicEnabled = enabled;
  if (!enabled) {
    clearFadeTimer();
    bgAudio?.pause();
    stopSynthBed();
    return;
  }
  if (musicDesired) {
    resumeMusicPlayback();
  }
}

export function disposeBackgroundMusic(): void {
  musicDesired = false;
  clearFadeTimer();
  stopSynthBed();
  unbindVisibility();
  if (bgAudio) {
    const el = bgAudio;
    bgAudio = null;
    el.pause();
    el.src = "";
    el.load();
  }
  useSynthFallback = false;
}

export function playBoxShake(enabled: boolean, intensity: 1 | 2): void {
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx) return;
  try {
    playTone(ctx, intensity === 1 ? 140 : 196, 0, 0.16, 0.07, "triangle");
    playTone(ctx, intensity === 1 ? 523.25 : 659.25, 0.04, 0.25, 0.04, "sine");
  } catch {
    // Ignore audio restrictions silently
  }
}

export function playRevealChord(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx) return;
  try {
    // Champagne Cmaj9 sparkle chord
    const notes = [261.63, 329.63, 392.0, 493.88, 587.33, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      playTone(ctx, freq, i * 0.055, 1.35 - i * 0.08, 0.045, "sine");
    });
    playTone(ctx, 130.81, 0, 0.55, 0.08, "triangle");
  } catch {
    // Ignore
  }
}

export function playTap(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx) return;
  try {
    playTone(ctx, 740, 0, 0.09, 0.025, "sine");
  } catch {
    // Ignore
  }
}

export function playBlushChime(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx) return;
  try {
    playTone(ctx, 587.33, 0, 0.28, 0.04, "sine");
    playTone(ctx, 880, 0.06, 0.34, 0.04, "sine");
    playTone(ctx, 1174.66, 0.12, 0.45, 0.032, "sine");
  } catch {
    // Ignore
  }
}

export function triggerHaptic(pattern: number | number[]): void {
  if (
    typeof navigator === "undefined" ||
    typeof navigator.vibrate !== "function"
  ) {
    return;
  }
  try {
    navigator.vibrate(pattern);
  } catch {
    // Ignore unsupported vibration APIs
  }
}
