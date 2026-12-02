import * as Menu from "@radix-ui/react-dropdown-menu";
import { Check, Clock3, Moon, Sun } from "lucide-react";
import { useRef } from "react";
import { parsePreference, useTheme } from "@/theme";

const options = [
  { value: "auto", label: "Auto", icon: Clock3 },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
] as const;

export default function ThemeSelector() {
  const { preference, appearance, choosePreference } = useTheme();
  const trigger = useRef<HTMLButtonElement>(null);
  const interactedOutside = useRef(false);
  const active = options.find(option => option.value === preference)!;
  const resolved = appearance === "light" ? "Light" : "Dark";
  const description = preference === "auto" ? `Auto (${resolved} now)` : active.label;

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
      </Menu.Content>
    </Menu.Root>
  );
}
