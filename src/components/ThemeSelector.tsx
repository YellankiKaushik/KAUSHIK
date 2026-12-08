import { Moon, Pause, Play, Sun } from "lucide-react";
import { useTheme } from "@/theme";
import type { CometMotion } from "@/hooks/useCometMotion";

export default function ThemeSelector({ cometMotion }: { cometMotion: CometMotion }) {
  const { appearance, chooseAppearance } = useTheme();
  const dark = appearance === "dark";
  const ThemeIcon = dark ? Sun : Moon;
  const MotionIcon = cometMotion.enabled ? Pause : Play;
  const motionLabel = cometMotion.unavailable ? "Comet animation unavailable" :
    cometMotion.reduced ? "Comet animation off (reduced motion)" :
    cometMotion.enabled ? "Pause comet animation" : "Resume comet animation";

  return (
    <>
      <button type="button" className="theme-trigger golden-surface" role="switch" aria-label="Dark mode"
        aria-checked={dark} title={dark ? "Switch to light mode" : "Switch to dark mode"}
        onClick={() => chooseAppearance(dark ? "light" : "dark")}>
        <ThemeIcon size={18} aria-hidden="true" />
      </button>
      <button type="button" className="comet-control golden-surface" aria-label={motionLabel} title={motionLabel}
        disabled={cometMotion.reduced || cometMotion.unavailable} onClick={cometMotion.toggle}>
        <MotionIcon size={16} aria-hidden="true" />
      </button>
    </>
  );
}
