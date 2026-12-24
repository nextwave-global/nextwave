"use client";

import { useChristmasSeason } from "@/hooks/useHoliday";

export function FooterHolidayLine() {
  const isChristmas = useChristmasSeason();
  if (!isChristmas) return null;

  return (
    <div className="fade-in mt-8 flex flex-col items-center gap-2.5 text-center">
      <div
        className="flex items-center gap-3 w-full max-w-md"
        aria-hidden="true"
      >
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#c9a84c]/40 to-[#c9a84c]/60" />
        <svg
          width={14}
          height={14}
          viewBox="0 0 24 24"
          className="text-[#f0d98c] shrink-0 nw-twinkle"
          fill="currentColor"
        >
          <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z" />
        </svg>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#c9a84c]/40 to-[#c9a84c]/60" />
      </div>
      <p className="text-xs font-medium tracking-wide text-[#c9a84c]">
        Merry Christmas &amp; a bright New Year from NextWave Global
      </p>
    </div>
  );
}
