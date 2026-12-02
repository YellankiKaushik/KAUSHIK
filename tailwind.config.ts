import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font)"],
        display: ["var(--display-font)"],
        "section-heading": ["var(--section-heading-font)"],
      },
      fontSize: {
        sm: ["var(--type-meta)", "1.5"],
        base: ["var(--type-body)", "1.6"],
        lg: ["var(--type-lead)", "1.6"],
        "2xl": ["var(--type-card)", "1.3"],
        "4xl": ["var(--type-page)", "1.12"],
      },
      colors: {
        foreground: "var(--ink)",
        "body-foreground": "var(--ink)",
        "secondary-foreground": "var(--muted)",
        muted: "var(--surface)",
        "muted-foreground": "rgb(var(--muted-rgb) / <alpha-value>)",
        background: "var(--paper)",
        surface: "var(--surface)",
        line: "var(--line)",
        border: "var(--line)",
        popover: "var(--elevated)",
        "popover-foreground": "var(--ink)",
        ring: "var(--focus)",
        secondary: "var(--warm)",
        primary: { DEFAULT: "rgb(var(--amber-rgb) / <alpha-value>)", light: "var(--gold)", foreground: "var(--on-accent)" },
        accent: { DEFAULT: "var(--gold)", light: "var(--gold)" },
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
