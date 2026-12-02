import { createContext, useContext } from "react";

export type Appearance = "light" | "dark";
export type ThemePreference = "auto" | Appearance;

export const THEME_KEY = "kaushik:appearance";
const RECHECK_MS = 60_000;

export function parsePreference(value: string | null): ThemePreference {
  return value === "light" || value === "dark" ? value : "auto";
}

export function readPreference(): ThemePreference {
  try {
    return parsePreference(window.localStorage.getItem(THEME_KEY));
  } catch {
    return "auto";
  }
}

export function resolveAppearance(preference: ThemePreference, now = new Date()): Appearance {
  if (preference !== "auto") return preference;
  const hour = now.getHours();
  return hour >= 6 && hour < 18 ? "light" : "dark";
}

export function nextAppearanceCheck(now: Date): number {
  // Construct the boundary in local time so a DST change can shift the elapsed duration.
  const hour = now.getHours();
  const boundary = new Date(now);
  if (hour >= 18) boundary.setDate(now.getDate() + 1);
  boundary.setHours(hour >= 6 && hour < 18 ? 18 : 6, 0, 0, 0);
  return Math.min(RECHECK_MS, Math.max(1, +boundary - +now));
}

export function watchAutomaticAppearance(update: (appearance: Appearance) => void) {
  let timer: number;
  const reconcile = () => {
    window.clearTimeout(timer);
    const now = new Date();
    update(resolveAppearance("auto", now));
    timer = window.setTimeout(reconcile, nextAppearanceCheck(now));
  };
  reconcile();
  window.addEventListener("focus", reconcile);
  window.addEventListener("pageshow", reconcile);
  document.addEventListener("visibilitychange", reconcile);
  return () => {
    window.clearTimeout(timer);
    window.removeEventListener("focus", reconcile);
    window.removeEventListener("pageshow", reconcile);
    document.removeEventListener("visibilitychange", reconcile);
  };
}

export const ThemeContext = createContext<{
  preference: ThemePreference;
  appearance: Appearance;
  choosePreference: (preference: ThemePreference) => void;
} | null>(null);

export function useTheme() {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error("useTheme requires ThemeProvider");
  return theme;
}
