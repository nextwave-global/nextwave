"use client";

import { useId } from "react";

export function SantaHat() {
  const gradId = `nw-hat-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 44 38"
      className="nw-hat-bob pointer-events-none select-none absolute -top-3 -left-2.5 w-8 h-7 md:w-9 md:h-8 z-10"
      fill="none"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="8"
          y1="4"
          x2="36"
          y2="28"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#b82532" />
          <stop offset="55%" stopColor="#8f1822" />
          <stop offset="100%" stopColor="#5e0d14" />
        </linearGradient>
      </defs>

      {/* Main velvet crown + drooping tail */}
      <path
        d="M8 25C9 12 18 4 28 5C34 5.6 37 11 38 17C38.4 19.6 36.8 21.8 34.5 21.5C33.4 16.4 30.8 13.8 27.6 13.6C24.5 13.4 28.5 19.5 31.8 25H8Z"
        fill={`url(#${gradId})`}
      />
      {/* Subtle fold highlight */}
      <path
        d="M12.5 23C13.8 13.8 20.5 7.5 27.5 7.4"
        stroke="#e05864"
        strokeOpacity="0.45"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Champagne-gold trim line */}
      <path
        d="M7 24.4Q20 21.6 33 24.4"
        stroke="#c9a84c"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Fluffy warm-ivory brim */}
      <path
        d="M5.5 27.5C5.5 24.8 7.8 23.2 10.6 23.8C13.2 22.8 16.5 22.6 19.8 23.2C23.2 22.4 26.6 22.7 29.4 23.8C32.2 23.3 34.5 24.9 34.5 27.5C34.5 30.2 32.1 32 29.4 31.4C26.2 32.4 22.2 32.2 19.9 31.7C16.8 32.3 13 32.4 10.4 31.4C7.7 32 5.5 30.1 5.5 27.5Z"
        fill="#f6f1e6"
      />
      {/* Brim bottom shading */}
      <path
        d="M8.5 29.8Q20 31.5 31.5 29.8"
        stroke="#d8ceb9"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Pom-pom */}
      <circle cx="38" cy="21" r="4.3" fill="#f6f1e6" />
      <circle cx="36.8" cy="19.8" r="1.4" fill="#ffffff" fillOpacity="0.8" />
    </svg>
  );
}
