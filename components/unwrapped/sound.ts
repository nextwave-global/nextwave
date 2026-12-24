let audioCtx: AudioContext | null = null;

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
