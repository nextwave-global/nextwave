"use client";

import { TreePine } from "lucide-react";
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
        <span className="inline-flex shrink-0 items-center justify-center rounded-full border border-[#c9a84c]/35 bg-[#c9a84c]/10 p-1.5">
          <TreePine className="h-4 w-4 text-[#c9a84c]" strokeWidth={1.75} />
        </span>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#c9a84c]/40 to-[#c9a84c]/60" />
      </div>
      <p className="text-xs font-medium tracking-wide text-[#c9a84c]">
        Merry Christmas &amp; a bright New Year from NextWave Global
      </p>
    </div>
  );
}
