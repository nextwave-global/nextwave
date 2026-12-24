"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

export type BurstKind = "confetti" | "hearts";

export interface CelebrationHandle {
  burst: (
    kind: BurstKind,
    originXRatio?: number,
    originYRatio?: number,
    palette?: string[],
  ) => void;
}

interface DustMote {
  x: number;
  y: number;
  r: number;
  vy: number;
  drift: number;
  phase: number;
  alpha: number;
  color: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  spin: number;
  life: number;
  maxLife: number;
  color: string;
  shape: "ribbon" | "circle" | "star" | "heart";
  gravity: number;
  drag: number;
}

const DEFAULT_PALETTE = [
  "#f0d98c",
  "#c9a84c",
  "#fff6e0",
  "#49c991",
  "#f0a0b8",
  "#c3a3ff",
];

function drawStar(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
    const inner = angle + Math.PI / 4;
    ctx.lineTo(Math.cos(inner) * r * 0.34, Math.sin(inner) * r * 0.34);
  }
  ctx.closePath();
  ctx.fill();
}

function drawHeart(ctx: CanvasRenderingContext2D, size: number) {
  const s = size * 0.65;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.45);
  ctx.bezierCurveTo(-s, -s * 0.2, -s * 0.5, -s * 1.1, 0, -s * 0.45);
  ctx.bezierCurveTo(s * 0.5, -s * 1.1, s, -s * 0.2, 0, s * 0.45);
  ctx.closePath();
  ctx.fill();
}

export const CelebrationCanvas = forwardRef<CelebrationHandle>(
  function CelebrationCanvas(_props, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<Particle[]>([]);
    const sizeRef = useRef({ w: 0, h: 0 });
    const reducedRef = useRef(false);

    useImperativeHandle(ref, () => ({
      burst(
        kind: BurstKind,
        originXRatio = 0.5,
        originYRatio = 0.5,
        palette = DEFAULT_PALETTE,
      ) {
        if (reducedRef.current) return;
        const { w, h } = sizeRef.current;
        if (!w || !h) return;

        const ox = w * originXRatio;
        const oy = h * originYRatio;
        const count = kind === "confetti" ? 130 : 32;

        for (let i = 0; i < count; i++) {
          const color = palette[Math.floor(Math.random() * palette.length)];
          if (kind === "confetti") {
            const angle = Math.random() * Math.PI * 2;
            const speed = 3.5 + Math.random() * 11.5;
            const roll = Math.random();
            particlesRef.current.push({
              x: ox,
              y: oy,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed - 5.2,
              size: 4 + Math.random() * 6,
              rotation: Math.random() * Math.PI * 2,
              spin: (Math.random() - 0.5) * 0.28,
              life: 0,
              maxLife: 75 + Math.random() * 60,
              color,
              shape: roll < 0.6 ? "ribbon" : roll < 0.85 ? "star" : "circle",
              gravity: 0.2 + Math.random() * 0.14,
              drag: 0.975,
            });
          } else {
            const spread = (Math.random() - 0.5) * 1.1;
            const speed = 2.6 + Math.random() * 4.5;
            particlesRef.current.push({
              x: ox + (Math.random() - 0.5) * 32,
              y: oy,
              vx: spread * 3.5,
              vy: -speed - 1.5,
              size: 8 + Math.random() * 8,
              rotation: (Math.random() - 0.5) * 0.4,
              spin: (Math.random() - 0.5) * 0.04,
              life: 0,
              maxLife: 65 + Math.random() * 45,
              color,
              shape: Math.random() < 0.68 ? "heart" : "star",
              gravity: -0.02,
              drag: 0.985,
            });
          }
        }
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      reducedRef.current = mq.matches;

      let dust: DustMote[] = [];
      let rafId = 0;

      const configure = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        sizeRef.current = { w, h };
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = w < 640 ? 22 : 42;
        dust = Array.from({ length: count }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.8 + Math.random() * 2.1,
          vy: 0.14 + Math.random() * 0.32,
          drift: (Math.random() - 0.5) * 0.2,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.16 + Math.random() * 0.4,
          color: Math.random() < 0.72 ? "240, 217, 140" : "255, 252, 245",
        }));
      };

      const render = (now: number) => {
        const { w, h } = sizeRef.current;
        ctx.clearRect(0, 0, w, h);

        // Soft floating ambient dust
        for (const d of dust) {
          if (!reducedRef.current) {
            d.y -= d.vy;
            d.x += Math.sin(now * 0.0006 + d.phase) * 0.18 + d.drift;
            if (d.y < -12) {
              d.y = h + 12;
              d.x = Math.random() * w;
            }
            if (d.x < -12) d.x = w + 12;
            if (d.x > w + 12) d.x = -12;
          }
          const shimmer = 0.55 + 0.45 * Math.sin(now * 0.0018 + d.phase);
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${d.color}, ${(d.alpha * shimmer).toFixed(3)})`;
          ctx.fill();
        }

        // Active celebration bursts
        const next: Particle[] = [];
        for (const p of particlesRef.current) {
          p.life += 1;
          if (p.life >= p.maxLife) continue;
          p.vx *= p.drag;
          p.vy = p.vy * p.drag + p.gravity;
          p.x += p.vx;
          p.y += p.vy;
          p.rotation += p.spin;

          const fade = Math.max(0, 1 - p.life / p.maxLife);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = fade;
          ctx.fillStyle = p.color;

          if (p.shape === "ribbon") {
            const flip = Math.cos(p.life * 0.18 + p.rotation);
            ctx.fillRect(
              -p.size,
              -p.size * 0.45 * flip,
              p.size * 2,
              p.size * 0.9 * Math.abs(flip) + 1.5,
            );
          } else if (p.shape === "star") {
            drawStar(ctx, p.size);
          } else if (p.shape === "heart") {
            drawHeart(ctx, p.size);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
          next.push(p);
        }
        particlesRef.current = next;

        if (!document.hidden) {
          rafId = requestAnimationFrame(render);
        }
      };

      const start = () => {
        if (rafId) cancelAnimationFrame(rafId);
        if (!document.hidden) {
          rafId = requestAnimationFrame(render);
        }
      };

      const onMotion = () => {
        reducedRef.current = mq.matches;
      };

      configure();
      start();

      window.addEventListener("resize", configure, { passive: true });
      document.addEventListener("visibilitychange", start);
      if (typeof mq.addEventListener === "function") {
        mq.addEventListener("change", onMotion);
      } else if (typeof mq.addListener === "function") {
        mq.addListener(onMotion);
      }

      return () => {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("resize", configure);
        document.removeEventListener("visibilitychange", start);
        if (typeof mq.removeEventListener === "function") {
          mq.removeEventListener("change", onMotion);
        } else if (typeof mq.removeListener === "function") {
          mq.removeListener(onMotion);
        }
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40"
      />
    );
  },
);
