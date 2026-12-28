"use client";

import { Sparkles, TreePine } from "lucide-react";
import { useHolidayPhase } from "@/hooks/useHoliday";

export function FooterHolidayLine() {
  const phase = useHolidayPhase();
  if (!phase) return null;

  const isNewYear = phase === "new-year";
  const Icon = isNewYear ? Sparkles : TreePine;

  return (
    <div className="fade-in mt-8 flex flex-col items-center gap-2.5 text-center">
      <div
        className="flex items-center gap-3 w-full max-w-md"
        aria-hidden="true"
      >
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#c9a84c]/40 to-[#c9a84c]/60" />
        <span className="inline-flex shrink-0 items-center justify-center rounded-full border border-[#c9a84c]/35 bg-[#c9a84c]/10 p-1.5">
          <Icon className="h-4 w-4 text-[#c9a84c]" strokeWidth={1.75} />
        </span>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#c9a84c]/40 to-[#c9a84c]/60" />
      </div>
      <p className="text-xs font-medium tracking-wide text-[#c9a84c]">
        {isNewYear
          ? "Happy New Year from NextWave Global"
          : "Merry Christmas & a bright New Year from NextWave Global"}
      </p>
    </div>
  );
}
