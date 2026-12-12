# KAUSHIK design system

The theme tokens are defined in `src/index.css` and mapped by role in `tailwind.config.ts`. The document root supplies the palette to the application and to portaled UI.

| CSS token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--paper` | #FFFFFF | #000000 | Primary canvas and case studies |
| `--surface` | #F7F7F4 | #101010 | Secondary surfaces |
| `--soft` | #F3F2EE | #171717 | Media and raised surfaces |
| `--ink` | #202124 | #FFFFFF | Headings and primary foreground |
| `--muted` | #5F6368 | #B8B8B8 | Supporting copy and metadata |
| `--line` | #E5E5E5 | #303030 | Decorative borders and dividers |
| `--amber` | #FFB000 | #FFB000 | Primary actions, underlines and selected controls |
| `--hover` | #FFC13A | #FFC13A | Filled control hover |
| `--highlight` | #FFDA75 | #FFDA75 | Portrait rim and selection |
| `--on-accent` | #202124 | #202124 | Text and icons on amber or highlight fills |
| `--warm` | #FFF8E7 | #221A0D | Tinted panels, skill pills and control hover |
| `--deep-gold` | #A16400 | #FFC13A | Indicator edges and hero statement text |
| `--gold` | #8A5A00 | #FFCA58 | Small links and eyebrows |
| `--focus` | #704900 | #FFDA75 | Keyboard focus outline |
| `--inverted` / `--on-inverted` | #202124 / #FFFFFF | #FFFFFF / #202124 | Monogram surface and lettering |
| `--card` / `--elevated` | #FFFFFF / #FFFFFF | #101010 / #171717 | Card and overlay surfaces |
| `--control` / `--control-line` | #FFFFFF / #9D968B | #101010 / #686868 | Form surfaces and control outlines |

Major homepage sections share the primary canvas and use the existing band spacing between sections. Heading underlines and internal borders mark headings, cards, and controls. Keyboard focus on a section anchor is shown around its heading.

## Appearance preference

Engineering case studies use the existing reading column and heading scale. The contents panel uses a quiet surface and 44px links, while chapter headings have a sticky-header scroll offset and visible keyboard focus. Workflow figures use ordered text that wraps at narrow widths. [Case study reading and maintenance](PROJECT_SHOWCASE.md#reading-an-engineering-case-study)

Intentional same-page anchor clicks scroll smoothly with motion enabled. Direct links, browser history and pointer scrubbing reposition immediately. The site cancels an in-progress anchor scroll on visitor input. Lazy routes restore focus and publish metadata after their content mounts.

Light is the first-visit default. Returning visitors keep a saved Light or Dark selection across routes, refreshes, and visits. The startup scripts normalize legacy Auto, System and other invalid stored values to Light. The visitor's clock and operating-system appearance have no effect on the palette. Reduced motion still follows the visitor's accessibility preference.

The header uses a 44px circular switch inspired by DevSemble's direct moon and sun control. A moon offers Dark and a sun offers Light. The warm fill and amber edge indicate Dark. The fixed accessible name is **Dark mode**, with the checked state announcing the current selection. Enter and Space operate the switch, and focus stays on the same control. At narrow widths the Signal Daily link uses its icon and retains its accessible name. [DevSemble reference](https://devsemble.com/hackathons/paytm-build-for-india-ai-hackathon-bengaluru-by-paytm)

`ThemeProvider` keeps one appearance value above the router, stores explicit selection under `kaushik:appearance` and reads that preference when another tab changes it. A tab can still switch modes in memory when storage is blocked. `index.html` and the Pages fallback `public/404.html` set `data-theme` and the browser's `theme-color` before React or the redirect. Inline styles apply the matching canvas and native `color-scheme`. When editing either startup script, keep them in sync and update its script hash in `vercel.json`.

Use semantic foreground, fill, and border tokens for new components. Use `--on-accent` or Tailwind's `text-primary-foreground` with a filled golden control and check its focus contrast against the adjacent surface. Use `--elevated` for floating UI, and keep authentic media colors and localized logo backing. Reuse `useTheme()` when a component needs the resolved scheme as data, as Sonner does.

Run `node --test tests/portfolio-theme.test.mjs tests/portfolio-deployment.test.mjs` to check migration, blocked storage, startup parity and script hashes. Run `node tests/browser/run.mjs` with both production builds served locally and the Playwright and axe toolchain configured as in the repository's verification workflow.

## Ambient motion

The Golden Comet Rain layer sits between the white or black page canvas and foreground content. Keep it viewport-fixed, decorative, and outside hit testing. The same palette and simulation apply to Light and Dark. Keep cards, menus, media, the assistant, and the Signal Daily reading column opaque.

Golden Comet starts automatically in eligible browsing and ignores the retired `kaushik:comet-motion` preference. Reduced motion and canvas availability still apply. Hidden tabs stop rendering and resume automatically when visible. Route and theme changes preserve the existing canvas and simulation.

The adjacent header button pauses or resumes MiniMe mouse tracking. Pausing hides the character, removes the tracker’s listeners and cancels its frames and timers. A pause is stored independently under `kaushik:minime-motion`. Eligible devices enable MiniMe by default. Reduced motion and the lack of a fine, hover-capable pointer make the control unavailable without changing the stored preference.

Tune density, speed, and color in `src/utils/goldenCometSimulation.ts`. The engine caches a warm tapered trail and a luminous amber-rimmed head in one sprite atlas. Keep case-study reading sections backed by the page color so movement stays in the open areas. Keep one engine instance and defer its chunk until after the window load event. Check actual composited visibility in both themes at the same viewport, verify keyboard and touch controls, and compare active and paused performance on the rendered portfolio.

Skills uses stacked category cards with Playfair Display Bold headings, compact Lucide icons, wrapping Geist pills and links to supporting work. The credentials carousel advances every two seconds while visible and idle, with staggered page entrances and a stable grid for the centered final card. The Play/Pause button is first in the carousel's keyboard order. The four page selectors and horizontal gestures offer manual navigation. Reduced motion starts with autoplay off, and automatic page changes are silent to screen readers.

The homepage reserves a right-hand gutter for the eight-section rail and labels from 680 CSS pixels, with a narrower rail from 480 CSS pixels for fine pointers. Both use a minimum viewport height of 344 CSS pixels. The rail shares the header's active section and follows the browser window, including the contact footer. Section positions and drag scrubbing are adapted from Kokonut UI's [Scroll Index](https://kokonutui.com/docs/navigation/scroll-index), with the MIT notice at `public/licenses/kokonut-ui-MIT.txt`.

Playfair Display Bold (700) is the professional heading face. One locally hosted Latin WOFF2 supplies it, with its SIL Open Font License notice in `public/fonts`. Manrope remains the homepage name and hero display face. Geist remains the body, metadata, and interface face. Signal Daily keeps its existing editorial typography.

| Professional heading role | Range at a 16px root size | Styling |
| --- | --- | --- |
| Major homepage section | 27–45px | `SectionHeading` with centered type, gold glow and underline |
| Prominent subsection | 22–29px | `professional-subheading` uses `--type-subsection`, with the local text alignment |
| Experience, project, education and achievement records | 18–23.2px | `record-title` or `project-name` uses `--type-card` |
| Skill categories and credential cards | 18–20.8px and 16–19px | `professional-heading` with the component's compact size |
| Project, experience and challenge page titles | 33.6–60px | `professional-heading` with the existing `page-title` scale |

Skills use one stacked row per category, an amber icon tile, a compact heading and wrapping pills. Achievement cards use category icons, organizer and year, first-person copy and links to existing records. Secondary milestones expand in place. Event cards use the same theme tokens and separate event type, organizer, technical topics and participation.

Body copy has 1.6-1.72 line height and a `--measure` of 68ch. The 1160px shell uses `--gutter` (20-72px), `--section-space` (48-80px), and `--radius` (12px). Reading pages use the narrower 790px content width where appropriate. The portrait uses a soft circular crop with a gold rim and a localized shadow. Keep project media 16:9 with `contain`. Text links use dark gold with an underline on hover. Keyboard focus uses a 3px bronze outline. Preserve native scrolling and the native cursor. The navigation indicator tracks the selected link with a short translation and width transition. Use `golden-surface` on cards, records, and controls that should respond to fine-pointer hover or visible keyboard focus. A card containing links shares one halo for all of its links. Reduced motion makes those state changes immediate.

The closing section uses one `--surface` with `--line` dividers inside the shared content width. The homepage contact invitation uses `SectionHeading` and the amber `.action`. The footer groups use Playfair Display at the existing card scale, Geist link and body styles, `--ink` for navigation text, and `.meta` for the copyright. Contact and Education continue to use their existing anchors and keyboard focus indicators.
