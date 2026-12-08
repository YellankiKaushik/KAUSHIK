import { createContext, useContext } from "react";

export type Appearance = "light" | "dark";

export const THEME_KEY = "kaushik:appearance";

export function parsePreference(value: string | null): Appearance {
  return value === "dark" ? "dark" : "light";
}

export function readPreference(): Appearance {
  try {
    return parsePreference(window.localStorage.getItem(THEME_KEY));
  } catch {
    return "light";
  }
}

export const ThemeContext = createContext<{
  appearance: Appearance;
  chooseAppearance: (appearance: Appearance) => void;
} | null>(null);

export function useTheme() {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error("useTheme requires ThemeProvider");
  return theme;
}
