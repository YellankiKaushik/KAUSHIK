import * as Menu from "@radix-ui/react-dropdown-menu";
import { Check, Clock3, Moon, Pause, Play, Sun } from "lucide-react";
import { useRef } from "react";
import { parsePreference, useTheme } from "@/theme";
import type { CometMotion } from "@/hooks/useCometMotion";

const options = [
  { value: "auto", label: "Auto", icon: Clock3 },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
] as const;

export default function ThemeSelector({ cometMotion }: { cometMotion: CometMotion }) {
  const { preference, appearance, choosePreference } = useTheme();
  const trigger = useRef<HTMLButtonElement>(null);
  const interactedOutside = useRef(false);
  const active = options.find(option => option.value === preference)!;
  const resolved = appearance === "light" ? "Light" : "Dark";
  const description = preference === "auto" ? `Auto (${resolved} now)` : active.label;
  const motionLabel = cometMotion.unavailable ? "Comet animation unavailable" :
    cometMotion.reduced ? "Comet animation off (reduced motion)" :
    cometMotion.enabled ? "Pause comet animation" : "Resume comet animation";
  const MotionIcon = cometMotion.enabled ? Pause : Play;

  return (
    <Menu.Root modal={false} onOpenChange={open => { if (open) interactedOutside.current = false; }}>
      <Menu.Trigger ref={trigger} className="theme-trigger golden-surface" aria-label={`Appearance: ${description}`} title={`Appearance: ${description}`}>
        <active.icon size={18} aria-hidden="true" />
      </Menu.Trigger>
      <Menu.Content className="theme-menu" aria-label="Appearance" align="end" sideOffset={8} collisionPadding={12}
        onInteractOutside={() => { interactedOutside.current = true; }}
        onCloseAutoFocus={event => {
          if (interactedOutside.current) return;
          event.preventDefault();
          // Focusing an already visible sticky trigger can otherwise move the document.
          trigger.current?.focus({ preventScroll: true });
        }}>
        <Menu.RadioGroup value={preference} onValueChange={value => choosePreference(parsePreference(value))}>
          {options.map(({ value, label, icon: Icon }) => (
            <Menu.RadioItem className="theme-option" key={value} value={value} textValue={label}>
              <Icon size={16} aria-hidden="true" />
              <span>{label}{value === "auto" && preference === "auto" && <span className="theme-resolved"> · {resolved} now</span>}</span>
              <Menu.ItemIndicator className="theme-check"><Check size={16} aria-hidden="true" /></Menu.ItemIndicator>
            </Menu.RadioItem>
          ))}
        </Menu.RadioGroup>
        <Menu.Separator className="theme-menu-divider" />
        <Menu.Item className="theme-option theme-motion-option" disabled={cometMotion.reduced || cometMotion.unavailable}
          onSelect={cometMotion.toggle}>
          <MotionIcon size={16} aria-hidden="true" />
          <span>{motionLabel}</span>
        </Menu.Item>
      </Menu.Content>
    </Menu.Root>
  );
}
