"use client";

import { useSyncExternalStore } from "react";
import { isChristmasSeason } from "@/lib/holiday";

const SNOW_KEY = "nw_snow_enabled";
const snowListeners = new Set<() => void>();

const noopSubscribe = () => () => {};
const getServerFalse = () => false;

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

/** Hydration-safe season check that works on both ISR and static pages. */
export function useChristmasSeason(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => isChristmasSeason(),
    getServerFalse,
  );
}

/** Hydration-safe snow toggle preference persisted in localStorage. */
export function useSnowEnabled(): boolean {
  return useSyncExternalStore(subscribeSnow, readSnowEnabled, getServerFalse);
}
