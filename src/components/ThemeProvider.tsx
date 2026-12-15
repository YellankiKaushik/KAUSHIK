import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { readPreference, THEME_KEY, ThemeContext, type Appearance } from "@/theme";
import { trackEvent } from "@/utils/analytics";

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [appearance, setAppearance] = useState(readPreference);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = appearance;
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", appearance === "dark" ? "#000000" : "#FFFFFF");
  }, [appearance]);

  useEffect(() => {
    const synchronize = (event: StorageEvent) => {
      if (event.key !== THEME_KEY && event.key !== null) return;
      try {
        if (event.storageArea !== window.localStorage) return;
      } catch {
        return;
      }
      // Read the current value in case several tabs wrote before this event arrived.
      setAppearance(readPreference());
    };
    window.addEventListener("storage", synchronize);
    return () => window.removeEventListener("storage", synchronize);
  }, []);

  const chooseAppearance = (next: Appearance) => {
    if (next !== appearance) trackEvent("theme_changed", { appearance: next });
    setAppearance(next);
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // The current tab can still use its in-memory preference.
    }
  };

  return <ThemeContext.Provider value={{ appearance, chooseAppearance }}>
    {children}
  </ThemeContext.Provider>;
}
