# KAUSHIK — Visual baseline and evidence manifest

## Source and environment

Audit date 2026-12-19 (Asia/Kolkata). Local HEAD `cb5080817da27a7c57cf4b8d17e377f5c893c52a`, main; cached origin/main same. Local tracked application unchanged. Vite programmatic dev server was started using installed dependencies and disabled env-file loading, temporary cache; isolated local Chrome headless launch failed (crashpad/registration, CDP access EACCES). Server stopped. No dependencies installed, no built production artifacts or screenshot files written. Local real-browser rendering not established. Managed in-app browser did render the public URL https://kaaush.vercel.app/; precise browser version/OS not established by this session. This is live visual/DOM evidence, **not local/source parity**. Vercel SHA/configuration and production headers not verified. No analytics consent changed or forms submitted. Live appearance briefly toggled dark then restored light; viewport reset.

## Viewport and measured observation matrix

Measurements were taken in the live browser, CSS px, viewport override; scrollbars affect client width. Source CSS values in [typography](TYPOGRAPHY_AND_LAYOUT.md) and [identity](DESIGN_IDENTITY.md).

| Environment / viewport | Route | Theme | Observed | Limits |
|---|---|---|---|---|
| live 1440×900 | / | light | transient hero screenshot, sticky capsule, two-line name, role and left copy, 9:16 framed reel, gold diagonal background, scroll rail, launcher; DOM all homepage sections/footer | not durable; no source parity |
| live 1440×900 | / | dark | switched via dark mode switch, black page, same hierarchy | no full contrast audit |
| live 390×844 | / | dark | body rgb(0,0,0), h1 57.7792px, media width256px, header64.8px, scrollWidth375px, native details menu present | mobile-sized, not actual touch emulation |
| live 360×640 | / | dark | h1 53.28px; scrollWidth366, client345, viewport360; nav-utilities/pub-link right edge366 | narrow header horizontal overflow, report only |
| live 768×900 | / | dark | h1 66.048px, scrollWidth <= innerWidth | not complete section inspection |
| live 1024×400 | / | dark | h1 88.064px, scrollWidth <= innerWidth | short viewport, not keyboard/fixed collision acceptance |
| live 1440×900 | /projects, /project/agroguia-ai, /experience, /event/codex-meetup-hyderabad-2026, /writing | dark | waited for visible headings and checked document overflow (none); representative headings below | no every-title/media state check |
| live 1440×900 | /newsletter | dark | rendered archive; no published editions, subscriptions not activated | not edition or signup test |
| local | all | not rendered | Vite started; Chrome/CDP isolation blocker | not tested |
| any | all | reduced motion, touch/coarse pointer, keyboard traversal, zoom125/200%, explicit long-text stress | not tested | require future browser QA |

Live 1440×900 light computed measurements: header64.8px high, width1424.8px, wrap1160px; h1 Manrope stack 121.6px, 760, 114.304px line-height, -9.12px tracking; h1 width635.8 and height228.6px; intro 19.52px/30.256px, weight400, width627.2; role 15px/24px, weight640, rgb(138,90,0); frame 308×547.55px rounded24px; section title Playfair stack 45px/52.65px,700,-1.125px tracking; record/project title23.2px/27.144px,700,-.58px. Actual loaded font face status not independently confirmed; computed font-family is not proof of successful font download. No exact duration measurement for motion.

## Route and screenshot evidence inventory

No durable PNG/WebP captured; transient browser screenshots were viewed for live hero/appearance, but screenshot API did not provide a supported repository PNG/WebP save in this environment. No links to nonexistent images. Date/environment/viewport recorded above. Source coverage of every route and anchor is in [component map](COMPONENT_AND_MOTION_PATTERNS.md). “DOM observed” is not a screenshot or a full visual acceptance.

| Route/feature | Live evidence | Durable capture |
|---|---|---|
| Home header/hero light and dark, mobile | transient desktop visual and mobile viewport/computed observations, theme switch | Not captured |
| Homepage full composition, experience, skills, work, events, education, credentials, achievements, contact/footer | DOM/heading/navigation presence, desktop hero screenshot only; not each section visually reviewed | Not captured |
| Scroll rail / navigation | desktop rail and active capsule; mobile details present | Not captured |
| Projects | /projects h1 All Projects, first cards AGROGUIA.AI, Integrated Review of YouTube Videos, Hazlo, AI Crowd Intelligence Assistant, Sistemaa Electoral | Not captured |
| Project detail | /project/agroguia-ai h1 AGROGUIA.AI, On this page, Background, Origin and motivation, Architecture, Workflow | Not captured |
| Experience | /experience h1 My professional journey, four group headings | Not captured |
| Experience detail/challenges | source only | Not captured |
| Events archive | source only | Not captured |
| Event detail | /event/codex-meetup-hyderabad-2026 h1 Codex Community Meetup, Hyderabad, On this page, The Hyderabad meetup, What I took away, From a task to a reviewed change, Program and community | Not captured |
| Writing | h1 Technical Writing and Reflections, three category headings | Not captured |
| Newsletter archive | h1 Signal Daily, status No published editions yet, no enabled subscription | Not captured |
| Edition/unknown route/fallback | source only | Not captured |
| Assistant open/tour/filters/expanded menu/focus/hover/carousel paused | source only; controls observed in live DOM but not activated/tested | Not captured |
| Comet/MiniMe | gold trails seen desktop, separate pause controls in live DOM | Not captured; no measured motion lifecycle |

## Accessibility, responsive exceptions and unverified conditions

Live DOM exposed labelled nav, skip link, appearance switch, MiniMe button, comet pause, tour replay, assistant launcher, footer links and newsletter status. A DOM snapshot is not a screen-reader audit or keyboard test. 360px header overflow (nav utility and Signal Daily link) is an actionable future observation; no CSS fix in this phase. 390px and wider tested sizes did not exceed innerWidth on home; no assurance at browser zoom or unusual long titles. Source covers focus outlines, reduced-motion eligibility, pointer gating, carousel pause, modal focus and route-heading behavior; confirm rendered behavior before changing. Neither production environment flags nor exact revision established.

## Repeatable visual inspection

Use [QA checklist](../../docs/portfolio-design/DESIGN_QA_CHECKLIST.md), [theme guide](../../docs/portfolio-design/THEME_VERIFICATION.md) and [browser runner](../../tests/browser/run.mjs). Establish baseline Git state, source/component/version, no private environment, use existing dependencies and isolated browser profile/temp outputs; read runner before executing as it may write generated reports/builds. Test 360/390/768/1024/1440 and short height, light/dark, keyboard, reduced motion, mouse and coarse pointer, 125/200% zoom, long names, empty filters, missing routes, tour/assistant, carousel, hero playback and both independent motion controls. Measure computed stacks and loaded font status, scrolling and horizontal overflow. Save compressed approved PNG/WebP to visual-evidence only with actual date/route/theme/viewport/browser; redact private data and do not capture unpublished content. Compare production separately with known deployment revision/configuration; otherwise label visual comparison only. Restore user preferences after observation. No publication without owner approval.
