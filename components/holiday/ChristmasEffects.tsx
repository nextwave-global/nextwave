"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Snowflake } from "lucide-react";
import {
  setSnowEnabled,
  useFestiveSeason,
  useSnowEnabled,
} from "@/hooks/useHoliday";

type FlakeKind = "dot" | "crystal" | "gold";

interface Flake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  wind: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  alpha: number;
  rotation: number;
  spin: number;
  kind: FlakeKind;
}

function createFlake(width: number, height: number, randomY: boolean): Flake {
  const roll = Math.random();
  const kind: FlakeKind =
    roll < 0.68 ? "dot" : roll < 0.84 ? "crystal" : "gold";
  const depth = 0.45 + Math.random() * 0.85;

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -18,
    r:
      kind === "crystal"
        ? 3.2 + Math.random() * 3.4
        : kind === "gold"
          ? 1.2 + Math.random() * 2.1
          : 0.9 + Math.random() * 2.3 * depth,
    speedY: (kind === "gold" ? 0.25 : 0.42) + depth * 0.72,
    wind: (Math.random() - 0.42) * 0.22,
    swayAmp: 0.18 + Math.random() * 0.45,
    swaySpeed: 0.6 + Math.random() * 1.1,
    phase: Math.random() * Math.PI * 2,
    alpha:
      kind === "crystal"
        ? 0.28 + Math.random() * 0.34
        : kind === "gold"
          ? 0.4 + Math.random() * 0.45
          : 0.18 + Math.random() * 0.34,
    rotation: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.018,
    kind,
  };
}

function drawCrystal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rotation: number,
  alpha: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = `rgba(255, 250, 238, ${alpha.toFixed(3)})`;
  ctx.lineWidth = 0.9;
  ctx.lineCap = "round";

  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);
    ctx.moveTo(0, -r * 0.58);
    ctx.lineTo(-r * 0.26, -r * 0.78);
    ctx.moveTo(0, -r * 0.58);
    ctx.lineTo(r * 0.26, -r * 0.78);
    ctx.stroke();
  }
  ctx.restore();
}

function drawFlakes(
  ctx: CanvasRenderingContext2D,
  flakes: Flake[],
  elapsed: number,
) {
  for (const f of flakes) {
    if (f.kind === "crystal") {
      drawCrystal(ctx, f.x, f.y, f.r, f.rotation, f.alpha);
      continue;
    }

    if (f.kind === "gold") {
      const shimmer =
        0.55 + 0.45 * Math.sin(elapsed * 0.0022 * f.swaySpeed + f.phase);
      const a = f.alpha * shimmer;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r * 2.4, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(201, 168, 76, ${(a * 0.18).toFixed(3)})`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(240, 217, 140, ${a.toFixed(3)})`;
      ctx.fill();
      continue;
    }

    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 252, 245, ${f.alpha.toFixed(3)})`;
    ctx.fill();
  }
}

function SnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = mq.matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let flakes: Flake[] = [];
    let rafId = 0;
    let lastTime = performance.now();

    const configure = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 36 : 68;
      flakes = Array.from({ length: count }, () =>
        createFlake(width, height, true),
      );
    };

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      drawFlakes(ctx, flakes, 0);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.667, 2);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.y += f.speedY * dt;
        f.x +=
          (Math.sin(now * 0.0008 * f.swaySpeed + f.phase) * f.swayAmp +
            f.wind) *
          dt;
        f.rotation += f.spin * dt;

        if (f.y > height + 18) {
          f.y = -18;
          f.x = Math.random() * width;
        }
        if (f.x > width + 18) f.x = -18;
        if (f.x < -18) f.x = width + 18;
      }

      drawFlakes(ctx, flakes, now);
      rafId = requestAnimationFrame(tick);
    };

    const stop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const sync = () => {
      stop();
      if (reduced) {
        renderStatic();
        return;
      }
      if (!document.hidden) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const onResize = () => {
      configure();
      if (reduced) renderStatic();
    };

    const onMotionChange = () => {
      reduced = mq.matches;
      sync();
    };

    configure();
    sync();

    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", sync);
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", onMotionChange);
    } else if (typeof mq.addListener === "function") {
      mq.addListener(onMotionChange);
    }

    return () => {
      stop();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", sync);
      if (typeof mq.removeEventListener === "function") {
        mq.removeEventListener("change", onMotionChange);
      } else if (typeof mq.removeListener === "function") {
        mq.removeListener(onMotionChange);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[35] pointer-events-none"
    />
  );
}

export function ChristmasEffects() {
  const isFestive = useFestiveSeason();
  const snowEnabled = useSnowEnabled();
  const pathname = usePathname();

  if (
    !isFestive ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/unwrapped") ||
    // Snow is distracting while someone is writing an application
    pathname.startsWith("/careers/apply")
  ) {
    return null;
  }

  return (
    <>
      {snowEnabled && <SnowCanvas />}
      <button
        type="button"
        onClick={() => setSnowEnabled(!snowEnabled)}
        aria-pressed={snowEnabled}
        aria-label={
          snowEnabled ? "Turn snow animation off" : "Turn snow animation on"
        }
        title={snowEnabled ? "Pause snow" : "Let it snow"}
        className="fixed bottom-4 right-4 z-40 inline-flex items-center justify-center gap-1.5 h-11 w-11 sm:h-9 sm:w-auto sm:px-3.5 rounded-full bg-[#1a1a1a]/90 border border-[#c9a84c]/40 text-[#c9a84c] text-xs font-bold shadow-lg hover:bg-[#c9a84c] hover:text-[#0d0d0d] transition"
      >
        <Snowflake
          size={14}
          className={snowEnabled ? "nw-slow-spin" : "opacity-50"}
        />
        <span className="hidden sm:inline">
          {snowEnabled ? "Snow" : "Snow off"}
        </span>
      </button>
    </>
  );
}
