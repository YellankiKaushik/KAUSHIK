# Typography design workflow

Use this workflow with the project design skill when changing display type, reading pages, controls or font delivery.

1. Identify the audience, reading tasks, brand and scripts needed. For KAUSHIK, start with a recruiter scanning the opening screen and an engineer reading a case study.
2. Inventory actual headings, long credential names, metadata, navigation, form labels and assistant conversations. Record current faces, weights, fallbacks, asset sizes and reading widths.
3. Choose faces by role using real copy. Prefer one or two families and add a third only for a distinct need. Check upstream licenses, language coverage, distribution terms and variable axes.
4. Define CSS tokens for display, section, card, lead, body, controls and metadata. Use rem-based bounds, comfortable line heights and a reading measure. Expose the same tokens to Tailwind.
5. Compare heading wraps, paragraph density, active links, control labels, code and fallback rendering at phone and desktop widths. Check keyboard focus, contrast, 125% and 200% zoom and reduced motion.
6. Measure transferred font bytes, requests, first paint and layout shifts where a browser is available. Prefer local variable WOFF2 with swap and preload only essential faces.
7. Refine from rendered evidence and record the viewport, font load status, measurements and outstanding checks. Distinguish source and browser evidence.

## Resource catalog

| Reference | Category | Use |
| --- | --- | --- |
| [Design Taste](https://skills.sh/leonxlnx/taste-skill/design-taste-frontend) | Design skill | Compare display and body contrast. |
| [Anthropic Frontend Design](https://skills.sh/anthropics/skills/frontend-design) | Design skill | Match composition to the portfolio content. |
| [Geist guidance](https://github.com/openai/plugins/blob/main/plugins/vercel/skills/geist/SKILL.md) | Design skill | Review Geist roles and stack compatibility. |
| [High-End Visual Design](https://skills.sh/leonxlnx/taste-skill/high-end-visual-design) | Design skill | Review weight, scale and spacing. |
| [Web Interface Guidelines](https://skills.sh/vercel-labs/agent-skills/web-design-guidelines) | Design skill | Check zoom, text flow and focus. |
| [Vercel Font](https://vercel.com/font) | Font provider | Geist specimens and source. |
| [Google Fonts](https://fonts.google.com/) | Font provider | Font catalog. Verify each family license upstream. |
| [Fontshare](https://www.fontshare.com/) | Font provider | JavaScript-only catalog in this review. Check individual family terms. |
| [Fontpair](https://www.fontpair.co/) | Pairing tool | Compare pairs with actual project names. |
| [Typescale](https://typescale.com/) | Scale tool | Sketch scales, then test them in the interface. |
| [Fonts In Use](https://fontsinuse.com/) | Design examples | Study type in context. Examples have individual rights. |
| [Blur Text](https://reactbits.dev/text-animations/blur-text) | Animation library | Optional reference. Portfolio reading text stays static. |
| [Split Text](https://reactbits.dev/text-animations/split-text) | Animation library | Optional reference. Portfolio reading text stays static. |
| [Scroll Reveal](https://reactbits.dev/text-animations/scroll-reveal) | Animation library | Optional reference. Portfolio reading text stays static. |
| [Scroll Float](https://reactbits.dev/text-animations/scroll-float) | Animation library | Optional reference. Portfolio reading text stays static. |

Resource listings are reference material. Distribution rights for a font, a component and a screenshot can differ. For this implementation the two font families carry SIL OFL 1.1 notices alongside their assets.
