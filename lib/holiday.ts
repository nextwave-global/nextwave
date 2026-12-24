import { DEFAULT_TZ } from "@/lib/events";

/**
 * Controls the seasonal Christmas theme.
 * Set NEXT_PUBLIC_HOLIDAY_THEME="christmas" to force on,
 * "off" to force off, or leave unset to run automatically
 * from December 1 through January 5 (Africa/Lagos).
 */
export function isChristmasSeason(date: Date = new Date()): boolean {
  const override = process.env.NEXT_PUBLIC_HOLIDAY_THEME?.trim().toLowerCase();
  if (override === "off" || override === "false" || override === "none") {
    return false;
  }
  if (override === "christmas" || override === "on" || override === "true") {
    return true;
  }

  let month = date.getMonth() + 1;
  let day = date.getDate();

  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: DEFAULT_TZ,
      month: "numeric",
      day: "numeric",
    }).formatToParts(date);
    const m = Number(parts.find((p) => p.type === "month")?.value);
    const d = Number(parts.find((p) => p.type === "day")?.value);
    if (Number.isFinite(m) && Number.isFinite(d)) {
      month = m;
      day = d;
    }
  } catch {
    // Fall back to local date parts on older runtimes
  }

  return month === 12 || (month === 1 && day <= 5);
}
