"use client";

import { useSyncExternalStore } from "react";
import { getHolidayPhase, type HolidayPhase } from "@/lib/holiday";

const SNOW_KEY = "nw_snow_enabled";
const snowListeners = new Set<() => void>();

const PHASE_CHECK_MS = 60_000;

const getServerFalse = () => false;
const getServerPhase = (): HolidayPhase => null;

/** Re-check the date so a tab left open changes with the season. */
function subscribePhase(onChange: () => void) {
  const timer = window.setInterval(onChange, PHASE_CHECK_MS);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
}

function subscribeSnow(onChange: () => void) {
  snowListeners.add(onChange);
  const onStorage = (event: StorageEvent) => {
    if (event.key === SNOW_KEY || event.key === null) onChange();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    snowListeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function readSnowEnabled(): boolean {
  try {
    return localStorage.getItem(SNOW_KEY) !== "0";
  } catch {
    return true;
  }
}

export function setSnowEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(SNOW_KEY, enabled ? "1" : "0");
  } catch {
    // Ignore storage errors in private browsing
  }
  snowListeners.forEach((listener) => listener());
}

/** Hydration-safe holiday phase that works on both ISR and static pages. */
export function useHolidayPhase(): HolidayPhase {
  return useSyncExternalStore(
    subscribePhase,
    () => getHolidayPhase(),
    getServerPhase,
  );
}

/** True while any festive visuals should show. */
export function useFestiveSeason(): boolean {
  return useHolidayPhase() !== null;
}

/** Hydration-safe snow toggle preference persisted in localStorage. */
export function useSnowEnabled(): boolean {
  return useSyncExternalStore(subscribeSnow, readSnowEnabled, getServerFalse);
}
