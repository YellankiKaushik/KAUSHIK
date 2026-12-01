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
| `--amber` | #FFB000 | Filled calls to action, underlines, and selected controls |
| `--hover` | #FFC13A | Filled control hover |
| `--highlight` | #FFDA75 | Portrait rim and selection |
| `--warm` | #FFF8E7 | Small warm surfaces, skill pills, and control hover |
| `--deep-gold` | #A16400 | Indicator edges and hero statement text |
| `--gold` | #8A5A00 | Small link text and eyebrows |
| `--focus` | #704900 | Keyboard focus outline |

Major homepage sections share the white canvas and use the existing band spacing between sections. Heading underlines and internal borders mark headings, cards, and controls. Keyboard focus on a section anchor is shown around its heading.

Skills uses stacked category cards with Playfair Display Bold headings, compact Lucide icons, and wrapping Geist pills for all nine categories. The credentials carousel advances every two seconds while visible and idle, with staggered page entrances and a stable grid for the centered final card. The Play/Pause button is first in the carousel's keyboard order. The four page selectors and horizontal gestures offer manual navigation. Reduced motion starts with autoplay off, and automatic page changes are silent to screen readers.

The homepage reserves a right-hand gutter for the eight-section rail and labels from 680 CSS pixels, with a narrower rail from 480 CSS pixels for fine pointers. Both use a minimum viewport height of 344 CSS pixels. The rail shares the header's active section and follows the browser window, including the contact footer. Section positions and drag scrubbing are adapted from Kokonut UI's [Scroll Index](https://kokonutui.com/docs/navigation/scroll-index), with the MIT notice at `public/licenses/kokonut-ui-MIT.txt`.

Playfair Display Bold (700) is the professional heading face. One locally hosted Latin WOFF2 supplies it, with its SIL Open Font License notice in `public/fonts`. Manrope remains the homepage name and hero display face. Geist remains the body, metadata, and interface face. Signal Daily keeps its existing editorial typography.

| Professional heading role | Range at a 16px root size | Styling |
| --- | --- | --- |
| Major homepage section | 27–45px | `SectionHeading` with centered type, gold glow and underline |
| Prominent subsection | 22–29px | `professional-subheading` uses `--type-subsection`, with the local text alignment |
| Experience, project, education and achievement records | 18–23.2px | `record-title` or `project-name` uses `--type-card` |
| Skill categories and credential cards | 18–20.8px and 16–19px | `professional-heading` with the component's compact size |
| Project, experience and challenge page titles | 33.6–60px | `professional-heading` with the existing `page-title` scale |

Body copy has 1.6-1.72 line height and a `--measure` of 68ch. The 1160px shell uses `--gutter` (20-72px), `--section-space` (48-80px), and `--radius` (12px). Reading pages use the narrower 790px content width where appropriate. The portrait uses a soft circular crop with a gold rim and a localized shadow. Keep project media 16:9 with `contain`. Text links use dark gold with an underline on hover. Keyboard focus uses a 3px bronze outline. Preserve native scrolling and the native cursor. The navigation indicator tracks the selected link with a short translation and width transition. Use `golden-surface` on cards, records, and controls that should respond to fine-pointer hover or visible keyboard focus. A card containing links shares one halo for all of its links. Reduced motion makes those state changes immediate.
