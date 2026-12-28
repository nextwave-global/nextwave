import { DEFAULT_TZ } from "@/lib/events";

/** Which festive greeting applies, or null outside the season. */
export type HolidayPhase = "christmas" | "new-year" | null;

/** Month (1-12) and day in the site's timezone, whatever the visitor's is. */
function monthAndDay(date: Date): { month: number; day: number } {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: DEFAULT_TZ,
      month: "numeric",
      day: "numeric",
    }).formatToParts(date);
    const month = Number(parts.find((p) => p.type === "month")?.value);
    const day = Number(parts.find((p) => p.type === "day")?.value);
    if (month > 0 && day > 0) return { month, day };
  } catch {
    // Fall back to local date parts on older runtimes
  }
  return { month: date.getMonth() + 1, day: date.getDate() };
}

/**
 * Controls the seasonal theme. It switches itself on and off every year
 * (Africa/Lagos time):
 *   December 1 to 26        → "christmas"
 *   December 27 to January 5 → "new-year"
 *   the rest of the year     → null (no festive visuals at all)
 *
 * Set NEXT_PUBLIC_HOLIDAY_THEME to "christmas" or "new-year" to preview a
 * phase, "off" to disable it, or leave it unset for the automatic dates.
 */
export function getHolidayPhase(date: Date = new Date()): HolidayPhase {
  const override = process.env.NEXT_PUBLIC_HOLIDAY_THEME?.trim().toLowerCase();
  if (override === "off" || override === "false" || override === "none") {
    return null;
  }
  if (override === "christmas" || override === "on" || override === "true") {
    return "christmas";
  }
  if (override === "new-year") return "new-year";

  const { month, day } = monthAndDay(date);
  if (month === 12) return day <= 26 ? "christmas" : "new-year";
  if (month === 1 && day <= 5) return "new-year";
  return null;
}
