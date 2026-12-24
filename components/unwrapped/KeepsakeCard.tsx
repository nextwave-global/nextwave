"use client";

import { useState } from "react";
import Image from "next/image";
import { Crown, Download, RotateCcw } from "lucide-react";

export interface KeepsakeCardPayload {
  eyebrow: string;
  monogram: string;
  title: string;
  subtitle: string;
  badge: string;
  quote: string;
  statValue: string;
  statLabel: string;
  accentHex: string;
  glowRgba: string;
  isRoyal?: boolean;
  fileName: string;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function downloadKeepsakePng(card: KeepsakeCardPayload): void {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Obsidian backdrop
  const bg = ctx.createLinearGradient(0, 0, 1080, 1920);
  bg.addColorStop(0, "#0b0a09");
  bg.addColorStop(0.5, "#141210");
  bg.addColorStop(1, "#080808");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1920);

  // Jewel aura
  const aura = ctx.createRadialGradient(540, 620, 40, 540, 620, 760);
  aura.addColorStop(0, card.glowRgba);
  aura.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, 1080, 1920);

  // Outer and inner hairline frames
  ctx.strokeStyle = `${card.accentHex}88`;
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 72, 72, 936, 1776, 48);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,255,255,0.09)";
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, 96, 96, 888, 1728, 36);
  ctx.stroke();

  // Giant subtle monogram watermark
  ctx.save();
  ctx.font = "900 420px Inter, system-ui, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.03)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(card.monogram, 540, 620);
  ctx.restore();

  // Eyebrow
  ctx.font = "700 28px Inter, system-ui, sans-serif";
  ctx.fillStyle = card.accentHex;
  ctx.textAlign = "center";
  ctx.fillText(card.eyebrow.toUpperCase(), 540, 210, 800);

  // Emblem ring
  ctx.beginPath();
  ctx.arc(540, 540, 150, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.03)";
  ctx.fill();
  ctx.strokeStyle = card.accentHex;
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.font = "900 118px Inter, system-ui, sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(card.monogram, 540, 545, 240);

  // Badge pill
  ctx.font = "700 24px Inter, system-ui, sans-serif";
  const badgeText = card.badge.toUpperCase();
  const badgeW = Math.min(760, ctx.measureText(badgeText).width + 64);
  ctx.fillStyle = `${card.accentHex}24`;
  ctx.strokeStyle = `${card.accentHex}88`;
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 540 - badgeW / 2, 745, badgeW, 56, 28);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = card.accentHex;
  ctx.textBaseline = "middle";
  ctx.fillText(badgeText, 540, 773, badgeW - 32);

  // Title and subtitle
  ctx.textBaseline = "alphabetic";
  ctx.font = "900 84px Inter, system-ui, sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(card.title, 540, 910, 800);

  ctx.font = "500 32px Inter, system-ui, sans-serif";
  ctx.fillStyle = "#b8b0a8";
  ctx.fillText(card.subtitle, 540, 965, 800);

  // Quote
  ctx.font = "600 40px Inter, system-ui, sans-serif";
  ctx.fillStyle = "#f4efe6";
  const lines = wrapLines(ctx, `“${card.quote}”`, 760);
  lines.slice(0, 4).forEach((line, idx) => {
    ctx.fillText(line, 540, 1100 + idx * 58, 800);
  });

  // Divider
  ctx.strokeStyle = `${card.accentHex}66`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(280, 1390);
  ctx.lineTo(800, 1390);
  ctx.stroke();

  // Signature stat
  ctx.font = "900 102px Inter, system-ui, sans-serif";
  ctx.fillStyle = card.accentHex;
  ctx.fillText(card.statValue, 540, 1525, 800);

  ctx.font = "600 28px Inter, system-ui, sans-serif";
  ctx.fillStyle = "#b8b0a8";
  ctx.fillText(card.statLabel.toUpperCase(), 540, 1575, 800);

  // Footer lockup
  ctx.font = "700 26px Inter, system-ui, sans-serif";
  ctx.fillStyle = "#7a7270";
  ctx.fillText("LEARN · EARN · LEAD", 540, 1710, 800);
  ctx.font = "700 30px Inter, system-ui, sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.fillText("NextWave Global · 2026", 540, 1765, 800);

  const triggerDownload = (url: string, revoke: boolean) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = `${card.fileName}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    if (revoke) window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  if (typeof canvas.toBlob === "function") {
    canvas.toBlob((blob) => {
      if (blob) {
        triggerDownload(URL.createObjectURL(blob), true);
      } else {
        triggerDownload(canvas.toDataURL("image/png"), false);
      }
    }, "image/png");
  } else {
    triggerDownload(canvas.toDataURL("image/png"), false);
  }
}

export function KeepsakeCard({
  card,
  showDownload = true,
}: {
  card: KeepsakeCardPayload;
  showDownload?: boolean;
}) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 35,
    active: false,
  });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    setTilt({
      rx: (0.5 - py) * 20,
      ry: (px - 0.5) * 24,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const onLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 35, active: false });
  };

  const toggleFlip = () => {
    setFlipped((f) => !f);
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-[330px] mx-auto">
      <div
        role="button"
        tabIndex={0}
        aria-label={`${card.title} keepsake card. Tap or press Enter to flip.`}
        aria-pressed={flipped}
        onClick={toggleFlip}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleFlip();
          }
        }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onPointerCancel={onLeave}
        className="relative w-full aspect-[4/5] cursor-pointer select-none touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f0d98c] rounded-3xl"
        style={{ perspective: "1000px" }}
      >
        <div
          className="relative h-full w-full rounded-3xl"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (flipped ? 180 : 0)}deg) scale(${tilt.active ? 1.02 : 1})`,
            transition: tilt.active
              ? "transform 80ms linear"
              : "transform 600ms cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          {/* FRONT FACE */}
          <div
            className="absolute inset-0 rounded-3xl p-6 flex flex-col justify-between overflow-hidden border bg-[#0f0e0d] shadow-[0_30px_80px_rgba(0,0,0,0.75)]"
            style={{
              borderColor: `${card.accentHex}70`,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          >
            {/* Dynamic radial foil glare */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, ${card.glowRgba}, rgba(255,255,255,0.08) 28%, transparent 65%)`,
              }}
            />
            {/* Diagonal holographic sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                background:
                  "linear-gradient(125deg, transparent 20%, rgba(255,255,255,0.35) 45%, transparent 58%)",
                transform: `translateX(${(tilt.gx - 50) * 0.4}%)`,
              }}
            />
            {/* Watermark monogram */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-8 -right-4 text-[170px] font-black leading-none text-white/[0.04]"
            >
              {card.monogram}
            </span>

            {/* Top row */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span
                className="text-[9px] font-bold uppercase tracking-[0.22em]"
                style={{ color: card.accentHex }}
              >
                {card.eyebrow}
              </span>
              {card.isRoyal ? (
                <Crown
                  className="h-4 w-4 shrink-0"
                  style={{ color: card.accentHex }}
                />
              ) : (
                <Image
                  src="/logo.png"
                  alt="NextWave Global"
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0 rounded-sm object-contain opacity-90"
                />
              )}
            </div>

            {/* Center crest and identity */}
            <div className="relative z-10 flex flex-col items-center text-center my-2">
              <div
                className="h-16 w-16 rounded-full border-2 flex items-center justify-center mb-3 bg-black/50 shadow-lg"
                style={{
                  borderColor: card.accentHex,
                  boxShadow: `0 0 28px ${card.glowRgba}`,
                }}
              >
                <span className="text-2xl font-black text-white tracking-tight">
                  {card.monogram}
                </span>
              </div>

              <span
                className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.18em] mb-2"
                style={{
                  borderColor: `${card.accentHex}55`,
                  backgroundColor: `${card.accentHex}18`,
                  color: card.accentHex,
                }}
              >
                {card.badge}
              </span>

              <h3 className="text-2xl font-black tracking-tight text-white">
                {card.title}
              </h3>
              <p className="text-xs text-[#b8b0a8] mt-0.5">{card.subtitle}</p>
              <p className="mt-3 text-xs leading-relaxed text-[#f2ece2] line-clamp-3 italic">
                &ldquo;{card.quote}&rdquo;
              </p>
            </div>

            {/* Bottom signature stat */}
            <div
              className="relative z-10 flex items-end justify-between border-t pt-3"
              style={{ borderColor: `${card.accentHex}38` }}
            >
              <div className="text-left">
                <p
                  className="text-xl font-black leading-none"
                  style={{ color: card.accentHex }}
                >
                  {card.statValue}
                </p>
                <p className="text-[9px] uppercase tracking-[0.16em] text-[#9b938a] mt-1">
                  {card.statLabel}
                </p>
              </div>
              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#7a7270]">
                NW · 2026
              </span>
            </div>
          </div>

          {/* BACK FACE */}
          <div
            className="absolute inset-0 rounded-3xl p-6 flex flex-col justify-between overflow-hidden border bg-[#12100e] shadow-[0_30px_80px_rgba(0,0,0,0.75)]"
            style={{
              borderColor: `${card.accentHex}85`,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(circle at 50% 45%, ${card.glowRgba}, transparent 68%)`,
              }}
            />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <span
                className="text-[9px] font-bold uppercase tracking-[0.22em]"
                style={{ color: card.accentHex }}
              >
                NextWave Global · 2026
              </span>
              <RotateCcw
                className="h-3.5 w-3.5 opacity-80"
                style={{ color: card.accentHex }}
              />
            </div>

            <div className="relative z-10 flex flex-col items-center text-center px-2">
              <div
                className="h-14 w-14 rounded-2xl border flex items-center justify-center mb-5 bg-black/50"
                style={{ borderColor: `${card.accentHex}66` }}
              >
                <Image
                  src="/logo.png"
                  alt="NextWave Global"
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain"
                />
              </div>

              <p className="text-sm sm:text-base font-semibold leading-relaxed text-[#f4efe6] italic">
                &ldquo;{card.quote}&rdquo;
              </p>

              <div
                className="mt-6 h-px w-16"
                style={{ backgroundColor: `${card.accentHex}66` }}
              />

              <p
                className="mt-4 text-xs font-black uppercase tracking-[0.22em]"
                style={{ color: card.accentHex }}
              >
                Learn · Earn · Lead
              </p>
              <p className="mt-1.5 text-[11px] text-[#9b938a]">
                {card.title} · {card.subtitle}
              </p>
            </div>

            <div className="relative z-10 text-center">
              <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#7a7270]">
                Tap card to flip back
              </span>
            </div>
          </div>
        </div>
      </div>

      {showDownload && (
        <button
          type="button"
          onClick={() => downloadKeepsakePng(card)}
          className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition hover:scale-105 active:scale-95"
          style={{
            borderColor: `${card.accentHex}66`,
            backgroundColor: `${card.accentHex}1a`,
            color: card.accentHex,
          }}
        >
          <Download className="h-3.5 w-3.5" />
          Save Story Card (PNG)
        </button>
      )}
    </div>
  );
}
