import { Moon, Pause, Play, Sun } from "lucide-react";
import { useTheme } from "@/theme";
import type { MiniMeTracking } from "@/hooks/useMiniMeTracking";

export default function ThemeSelector({ miniMeTracking }: { miniMeTracking: MiniMeTracking }) {
  const { appearance, chooseAppearance } = useTheme();
  const dark = appearance === "dark";
  const ThemeIcon = dark ? Sun : Moon;
  const { paused, reduced, finePointer, toggle } = miniMeTracking;
  const unavailable = reduced || !finePointer;
  const MotionIcon = paused || unavailable ? Play : Pause;
  const motionLabel = reduced ? "MiniMe mouse tracking unavailable with reduced motion" :
    !finePointer ? "MiniMe mouse tracking requires a mouse" :
    paused ? "Resume MiniMe mouse tracking" : "Pause MiniMe mouse tracking";

  return (
    <>
      <button type="button" className="theme-trigger golden-surface" role="switch" aria-label="Dark mode" data-tour-target="theme"
        aria-checked={dark} title={dark ? "Switch to light mode" : "Switch to dark mode"}
        onClick={() => chooseAppearance(dark ? "light" : "dark")}>
        <ThemeIcon size={18} aria-hidden="true" />
      </button>
      <button type="button" className="minime-control golden-surface" aria-label={motionLabel} title={motionLabel} data-tour-target="minime"
        aria-disabled={unavailable || undefined} onClick={toggle}>
        <MotionIcon size={16} aria-hidden="true" />
      </button>
    </>
  );
}
