# KAUSHIK design system

The light-first tokens are defined in `src/index.css` and mirrored by role in `tailwind.config.ts`.

| CSS token | Value | Role |
| --- | --- | --- |
| `--paper` | #FFFFFF | Primary canvas, case studies |
| `--surface` | #F7F7F4 | Work and secondary surfaces |
| `--soft` | #F3F2EE | Media and contact |
| `--ink` | #202124 | Headings and text on filled amber |
| `--muted` | #5F6368 | Body and metadata |
| `--line` | #E5E5E5 | Hairlines |
| `--amber` | #F59E0B | Calls to action and selected controls |
| `--hover` | #FFB020 | Filled control hover |
| `--highlight` | #FCD36B | Portrait rim and selection |
| `--gold` | #8A5A00 | Small link text and eyebrows |
| `--focus` | #704900 | Keyboard focus outline |

Use Geist for body and controls and Manrope for headings, with the shared responsive type scale. Body copy has 1.6-1.72 line height and a `--measure` of 68ch. The 1160px shell uses `--gutter` (20-72px), `--section-space` (48-80px), and `--radius` (12px). Reading pages use the narrower 790px content width where appropriate. Home and About Me share a white canvas. The portrait uses a soft circular crop with a gold rim and a localized shadow. Keep project media 16:9 with `contain`. Text links use dark gold with an underline on hover. Keyboard focus uses a 3px bronze outline. Preserve native scrolling and the native cursor. The navigation indicator tracks the selected link with a short translation and width transition. Use `golden-surface` on cards, records, and controls that should respond to fine-pointer hover or visible keyboard focus. A card containing links shares one halo for all of its links. Reduced motion makes those state changes immediate.
