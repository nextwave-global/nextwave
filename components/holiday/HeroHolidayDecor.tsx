"use client";

import { Snowflake } from "lucide-react";
import { useFestiveSeason, useHolidayPhase } from "@/hooks/useHoliday";

const SPARKLES = [
  { top: "18%", left: "14%", size: 12, delay: -0.4, duration: 3.1 },
  { top: "24%", left: "48%", size: 10, delay: -1.7, duration: 3.8 },
  { top: "68%", left: "8%", size: 9, delay: -0.9, duration: 4.2 },
  { top: "16%", right: "18%", size: 14, delay: -2.1, duration: 2.9 },
  { top: "76%", right: "12%", size: 11, delay: -1.2, duration: 3.6 },
  { top: "48%", left: "42%", size: 8, delay: -2.6, duration: 4.4 },
] as const;

function FourPointStar({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z" />
    </svg>
  );
}

function GoldSphere() {
  return (
    <svg viewBox="0 0 44 58" className="w-9 h-12 lg:w-11 lg:h-14" fill="none">
      <circle cx="22" cy="4" r="2.5" stroke="#c9a84c" strokeWidth="1.4" />
      <rect x="17" y="6.2" width="10" height="6" rx="1.5" fill="#9c7a2a" />
      <circle
        cx="22"
        cy="31"
        r="17"
        fill="#c9a84c"
        fillOpacity="0.18"
        stroke="#c9a84c"
        strokeWidth="1.4"
      />
      <ellipse
        cx="22"
        cy="31"
        rx="9"
        ry="17"
        stroke="#f0d98c"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <path
        d="M5.5 31H38.5"
        stroke="#f0d98c"
        strokeOpacity="0.55"
        strokeWidth="1.1"
      />
      <circle cx="15.5" cy="24" r="2.6" fill="#fff6e0" fillOpacity="0.45" />
    </svg>
  );
}

function CrimsonDrop() {
  return (
    <svg viewBox="0 0 36 58" className="w-7 h-11 lg:w-9 lg:h-14" fill="none">
      <circle cx="18" cy="4" r="2.2" stroke="#c9a84c" strokeWidth="1.3" />
      <rect x="13.5" y="6" width="9" height="5.5" rx="1.4" fill="#c9a84c" />
      <path
        d="M18 11.5C27.5 25 31 32 31 39A13 13 0 0 1 5 39C5 32 8.5 25 18 11.5Z"
        fill="#8f1d28"
        fillOpacity="0.55"
        stroke="#d15b67"
        strokeOpacity="0.7"
        strokeWidth="1.2"
      />
      <path
        d="M7.5 35.5Q18 40 28.5 35.5"
        stroke="#f0d98c"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <ellipse cx="13" cy="34" rx="2" ry="4" fill="#ffd9dc" fillOpacity="0.3" />
    </svg>
  );
}

function EmeraldBauble() {
  return (
    <svg
      viewBox="0 0 44 58"
      className="w-8 h-11 lg:w-10 lg:h-[52px]"
      fill="none"
    >
      <circle cx="22" cy="4" r="2.4" stroke="#c9a84c" strokeWidth="1.4" />
      <rect x="17" y="6.2" width="10" height="6" rx="1.5" fill="#c9a84c" />
      <circle
        cx="22"
        cy="31"
        r="16"
        fill="#1e563f"
        fillOpacity="0.65"
        stroke="#c9a84c"
        strokeOpacity="0.75"
        strokeWidth="1.3"
      />
      <path
        d="M8 26Q22 31 36 26"
        stroke="#f0d98c"
        strokeOpacity="0.6"
        strokeWidth="1"
      />
      <path
        d="M8 36Q22 41 36 36"
        stroke="#f0d98c"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <circle cx="16" cy="24" r="2.2" fill="#d8f5e5" fillOpacity="0.38" />
    </svg>
  );
}

function HangingOrnament({
  className,
  cordHeight,
  duration,
  delay,
  children,
}: {
  className: string;
  cordHeight: string;
  duration: string;
  delay: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`absolute top-0 flex flex-col items-center nw-sway ${className}`}
      style={{
        transformOrigin: "top center",
        animationDuration: duration,
        animationDelay: delay,
      }}
    >
      <span
        className={`w-px bg-gradient-to-b from-[#c9a84c]/20 to-[#c9a84c]/80 ${cordHeight}`}
      />
      {children}
    </div>
  );
}

export function HeroHolidayDecor() {
  const isFestive = useFestiveSeason();
  if (!isFestive) return null;

  return (
    <div
      aria-hidden="true"
      className="fade-in pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Ambient midnight pine, crimson & champagne glows */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_18%,rgba(29,78,56,0.22),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_82%,rgba(139,30,40,0.14),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(240,217,140,0.10),transparent_45%)]" />

      {/* Hanging ornaments framing the outer edges */}
      <HangingOrnament
        className="hidden xl:flex left-[1.2%] opacity-85"
        cordHeight="h-20"
        duration="6.2s"
        delay="-0.8s"
      >
        <GoldSphere />
      </HangingOrnament>

      <HangingOrnament
        className="hidden 2xl:flex left-[4.5%] opacity-80"
        cordHeight="h-14"
        duration="7.4s"
        delay="-2.6s"
      >
        <CrimsonDrop />
      </HangingOrnament>

      <HangingOrnament
        className="hidden xl:flex right-[5%] opacity-90"
        cordHeight="h-20"
        duration="6.8s"
        delay="-1.5s"
      >
        <EmeraldBauble />
      </HangingOrnament>

      <HangingOrnament
        className="hidden sm:flex right-[2%] lg:right-[2.5%] opacity-90 text-[#f0d98c]"
        cordHeight="h-28 lg:h-36"
        duration="8.0s"
        delay="-3.2s"
      >
        <FourPointStar size={28} />
      </HangingOrnament>

      {/* Soft twinkling four-point stars */}
      {SPARKLES.map((s, i) => (
        <span
          key={i}
          className="absolute text-[#f0d98c] nw-twinkle"
          style={{
            top: s.top,
            left: "left" in s ? s.left : undefined,
            right: "right" in s ? s.right : undefined,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        >
          <FourPointStar size={s.size} />
        </span>
      ))}
    </div>
  );
}

export function HeroHolidayBadge() {
  const phase = useHolidayPhase();
  if (!phase) return null;

  return (
    <span className="fade-in inline-flex items-center gap-1.5 rounded-full border border-[#c9a84c]/35 bg-[#c9a84c]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#f0d98c] whitespace-nowrap">
      <Snowflake className="w-3 h-3 text-[#c9a84c]" />
      {phase === "new-year" ? "Happy New Year" : "Merry Christmas"}
    </span>
  );
}
