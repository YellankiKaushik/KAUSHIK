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
        "muted-foreground": "#5f6368",
        background: "var(--paper)",
        surface: "var(--surface)",
        line: "var(--line)",
        primary: { DEFAULT: "rgb(var(--amber-rgb) / <alpha-value>)", light: "var(--gold)", foreground: "var(--ink)" },
        accent: { DEFAULT: "var(--gold)", light: "var(--gold)" },
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
