# KAUSHIK — Design identity preservation

**Baseline:** `cb5080817da27a7c57cf4b8d17e377f5c893c52a`, main; source snapshot, 2026-12-19. Read with [Phase 1](PHASE_01_CODEBASE_DISCOVERY.md), [design guide](../../docs/portfolio-design/KAUSHIK_DESIGN_SYSTEM.md), [typography/layout](TYPOGRAPHY_AND_LAYOUT.md), [component patterns](COMPONENT_AND_MOTION_PATTERNS.md) and [visual evidence](VISUAL_BASELINE.md). This is preservation guidance, not new CSS. Canonical facts remain in the owning records.

## Identity and visual hierarchy

The implemented identity is a paper-like light canvas or black dark canvas, restrained warm gold, editorial serif record/section headings, a large tightly set sans-serif name, and utilitarian sans-serif interface copy. The homepage moves from introduction to experience, skills, selected engineering projects, events, education, certifications, achievements and contact/footer. Do not replace the typography or reorder the story on the basis of older mockups. The current source is [index.css](../../src/index.css), [App](../../src/App.tsx), [Index](../../src/pages/Index.tsx), scoped CSS and the root theme provider.

## Complete semantic color and surface reference

Every value in this table is source verified in `src/index.css` root and `:root[data-theme="dark"]`; ditto means inherited from light. Browser observation confirms the live white/black canvas and gold hero role, not every individual token or deployment parity. Future additions use the semantic variable, not a new hard-coded palette.

| Token | Light | Dark | Role / principal consumers / preservation |
|---|---|---|---|
| --paper | #fff | #000 | body canvas, light cards; retain neutral base |
| --surface | #f7f7f4 | #101010 | secondary surfaces, footer, dark cards |
| --soft | #f3f2ee | #171717 | media backing, dark elevated panels |
| --ink | #202124 | #fff | foreground, headings and readable controls |
| --on-accent | #202124 | same | amber CTA/control ink; never assume white on amber |
| --inverted / --on-inverted | #202124 / #fff | #fff / #202124 | inverted brand/control pair |
| --muted-rgb / --muted | 95 99 104 / rgb(var(--muted-rgb)) | 184 184 184 / same expression | paragraph, secondary metadata; alpha-capable |
| --line | #e5e5e5 | #303030 | structural border and divider |
| --amber-rgb / --amber | 255 176 0 / rgb(var(--amber-rgb)) | same | CTA, current navigation capsule, lines, highlights and alpha glows |
| --hover | #ffc13a | same | CTA hover |
| --highlight | #ffda75 | same | warm luminous accents, assistant launcher |
| --warm | #fff8e7 | #221a0d | warm surface, icons, newsletter, workflow |
| --deep-gold | #a16400 | #ffc13a | active border mix / emphasis |
| --gold | #8a5a00 | #ffca58 | readable gold role, links, text and icon emphasis |
| --focus | #704900 | #ffda75 | visible keyboard outline |
| --card | var(--paper) | var(--surface) | record/project surfaces |
| --elevated | var(--paper) | var(--soft) | popovers and chat panel |
| --control | var(--paper) | var(--surface) | search/filter fields and quiet controls |
| --control-line | #9d968b | #686868 | visible input/control edge |
| --quiet-line | #b5b5af | var(--control-line) | quiet button boundary |
| --logo-backing | #fff | same | preserve brand logos on white even in dark |
| --rail-marker | #75746f | #8e8e8e | scroll navigation |
| --page-marker | #85837c | var(--rail-marker) | progress markers |
| --warm-hover | color-mix(in srgb, var(--highlight) 50%, var(--warm)) | #49320d | interactive warm surfaces |
| --skill-icon-fill | color-mix(in srgb, var(--highlight) 34%, var(--warm)) | var(--warm) | skill icon backplate |
| --skill-hover | color-mix(in srgb, var(--highlight) 35%, var(--paper)) | var(--warm-hover) | skill category hover |
| --gold-border | color-mix(in srgb, var(--amber) 29%, var(--line)) | #4f3918 | restrained gold edge |
| --gold-active-border | color-mix(in srgb, var(--amber) 58%, var(--deep-gold)) | #bb831a | active gold edge |
| --nav-shadow | 0 2px 6px #3323000a | 0 2px 6px #0006 | header capsule |
| --menu-shadow | 0 7px 15px #20212412 | 0 7px 15px #0009 | responsive disclosure |
| --dialog-shadow | 0 8px 32px #20212426 | 0 8px 32px #000b | dialog depth |
| --launcher-shadow | 0 3px 12px #20212418 | 0 3px 12px #0009 | assistant launcher |
| --media-control-shadow | 0 .25rem .75rem #20212438 | 0 .25rem .75rem #0009 | media playback |
| --gold-halo | 0 0 0 1px amber/.29, 0 2px 13px amber/.25, 0 7px 27px amber/.16 | 0 0 0 1px amber/.24, 0 4px 20px amber/.12 | layered record/card hover; amber means rgb(var(--amber-rgb) / alpha) |
| --gold-control-halo | 0 0 0 1px amber/.28, 0 3px 13px amber/.26 | 0 0 0 1px amber/.25, 0 3px 13px amber/.16 | smaller controls |

[Tailwind mappings](../../tailwind.config.ts): foreground/body-foreground/popover-foreground → ink; secondary-foreground → muted; muted/surface → surface; muted-foreground → rgb(muted-rgb / alpha); background → paper; line/border → line; popover → elevated; ring → focus; secondary → warm; primary → rgb(amber-rgb / alpha), primary-light/accent/accent-light → gold, primary-foreground → on-accent. These aliases are not independent palettes. Theme provider writes root data-theme, updates theme-color meta and persists `kaushik:appearance`; absent/invalid preference is light, and storage changes synchronize. [theme.ts](../../src/theme.ts), [ThemeProvider](../../src/components/ThemeProvider.tsx).

## Effects, backgrounds and surfaces

| Effect | Source and definition | Guardrail |
|---|---|---|
| Golden Comet | fixed inset canvas z0, pointer-events:none, only visible when data-running; main/nav/footer above it; simulation core #D99B32, trail #E9B64E, head #FFF0CC, edge #B77919 | preserve independent canvas spanning viewport including footer; not a static texture or particle replacement |
| Section underline | section-heading center; section-title pseudo-element 2.5rem × 2px, amber, margin .85rem; title shadow 0 0 14px amber 25% and 0 5px 24px highlight 22% | keep title hierarchy and short rule rather than ornamental badges |
| Gold halo | .golden-surface, nested focus/hover guards; only hover-capable fine pointer gets lift; focus also uses halo and outline | do not double-light nested controls; do not make everything glow constantly |
| Archive masthead | radial warm gradient from near 8% 106%, fading to transparent 72%, rounded 18px | preserve quiet heading backing, not a full-bleed image |
| Hero portrait/reel | .hero-media-frame 9:16 rounded 1.5rem; gradient 145deg warm/highlight mix, offset ::before gradient 155deg amber/highlight mix, rim and gold shadow; image/video object-fit:contain, video dark #171410 | do not crop/stretch or replace approved media; rectangle, not circular portrait |
| Cards | var(--card), line border, radius token, icon/logo backing; project media soft 16:9 contain | no invented thumbnails; no award/role badges that change claims |
| Footer | [SiteFooter.css](../../src/components/SiteFooter.css) translucent surface 48%; expanded contact radial amber ~9%; groups and bottom rule | retain visual connection to background, readability and link groups |
| Skills | [SkillsSection.css](../../src/components/SkillsSection.css) warm icon and hover treatment, pill borders | skills are evidence-backed labels, not arbitrary clickable tags |
| Newsletter | [SignalDaily.css](../../src/components/SignalDaily.css) warm/paper 113deg masthead, 3px amber top rule, latest-edition gradient | editorial accent remains distinct without introducing new palette |
| Assistant/tour | panel elevated and shadow, launcher highlight/hover; tour dark .47 overlay and amber 2px spotlight | preserve separate layering and focus management |
| Global focus and selection | index.css :focus-visible uses focus token, selection gold highlight with on-accent ink; links underline on hover | preserve visible focus even without hover |

No source-backed global photographic texture or noise overlay is established. Gold glow is CSS shadow or canvas sprite, not an externally sourced effect. Dark mode switches semantic surfaces rather than recoloring logos or media. Inspect the scoped source before altering surface exceptions.

## Buttons, branding and interaction states

Action and quiet-action are inline-flex, 44px minimum height, gap .5rem, weight 570, .62rem 1.15rem padding, 999px radius, UI size. Primary is amber/on-accent, hover var(--hover); quiet uses paper/quiet-line and hover surface/ink border. Text-link is gold, .92rem, underline on hover; social/inline links underline on hover. Keyboard focus remains visible. Archive inputs and filter controls use control/control-line tokens, selected amber border/contrast, not decorative text colors. Navigation has KY inverted monogram and amber active capsule; footer uses typographic KAUSHIK wordmark with gold punctuation. No new logo or visual brand without authorization.

## Source references and preservation guardrails

- [Design instructions](../../AGENTS.md), [design README](../../docs/portfolio-design/README.md), [QA](../../docs/portfolio-design/DESIGN_QA_CHECKLIST.md), [theme verification](../../docs/portfolio-design/THEME_VERIFICATION.md).
- [GoldenComet simulation](../../src/utils/goldenCometSimulation.ts), [animation](../../src/utils/goldenCometAnimation.ts), [MiniMe CSS](../../src/components/miniMe.css), [project CSS](../../src/pages/projects.css), [event CSS](../../src/pages/community.css), [writing CSS](../../src/pages/writing.css).
- Preserve semantic light/dark contrast, existing font hierarchy, approved portrait and project imagery, card geometry, component reuse, reduced motion and navigation. Owner approval is required for changes to colors, font families, hero composition, section order, global navigation or effects. This snapshot is not a prohibition on owner-directed future evolution.
- Historical design documents may use different layouts, aliases or theme modes; current implementation takes precedence. Production SHA unknown; the 360px header overflow is observed, not corrected. See [visual baseline](VISUAL_BASELINE.md) for measured values and gaps.
