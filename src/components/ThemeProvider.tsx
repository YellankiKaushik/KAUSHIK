import { useLayoutEffect, useState, type ReactNode } from "react";
import {
  parsePreference, readPreference, resolveAppearance, THEME_KEY, ThemeContext,
  watchAutomaticAppearance, type Appearance, type ThemePreference,
} from "@/theme";

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState(() => {
    const preference = readPreference();
    return { preference, appearance: resolveAppearance(preference) };
  });
  const { preference, appearance } = theme;

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = appearance;
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", appearance === "dark" ? "#000000" : "#FFFFFF");
  }, [appearance]);

  useLayoutEffect(() => {
    if (preference !== "auto") return;
    return watchAutomaticAppearance((next: Appearance) => {
      setTheme(current => current.preference !== "auto" || current.appearance === next
        ? current : { preference: "auto", appearance: next });
    });
  }, [preference]);

  useLayoutEffect(() => {
    const synchronize = (event: StorageEvent) => {
      if (event.key !== THEME_KEY && event.key !== null) return;
      try {
        if (event.storageArea !== window.localStorage) return;
      } catch {
        return;
      }
      const next = parsePreference(event.newValue);
      setTheme({ preference: next, appearance: resolveAppearance(next) });
    };
    window.addEventListener("storage", synchronize);
    return () => window.removeEventListener("storage", synchronize);
  }, []);

  const choosePreference = (next: ThemePreference) => {
    setTheme({ preference: next, appearance: resolveAppearance(next) });
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // The current tab can still use its in-memory preference.
    }
  };

  return <ThemeContext.Provider value={{ preference, appearance, choosePreference }}>
    {children}
  </ThemeContext.Provider>;
}
