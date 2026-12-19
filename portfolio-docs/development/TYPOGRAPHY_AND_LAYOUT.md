# KAUSHIK — Typography and layout

**Current baseline:** main, `cb5080817da27a7c57cf4b8d17e377f5c893c52a`. Source values below are implementation-derived unless marked live observed. Companion to [identity](DESIGN_IDENTITY.md), [typography workflow](../../docs/portfolio-design/TYPOGRAPHY_WORKFLOW.md) and [design system](../../docs/portfolio-design/KAUSHIK_DESIGN_SYSTEM.md).

## Font inventory, loading and licensing

[index.css](../../src/index.css) declares local WOFF2 with font-display:swap: Geist variable 100–900 (body/UI), Manrope variable 200–800 (display), Playfair Display 700 (editorial heading). CSS variables: --font = Geist, system-ui, -apple-system, "Segoe UI", sans-serif; --display-font = Manrope, var(--font); --section-heading-font = "Playfair Display", serif. Font binaries: [src/assets/fonts](../../src/assets/fonts/) (geist-latin-variable.woff2, manrope-latin-variable.woff2, playfair-display-latin-700-normal.woff2); OFL notices: [public/fonts](../../public/fonts/). Preserve supplied licenses and local loading; no substitute font or remote loader. Browser computed stacks match, actual font-face load status not independently verified. Tailwind aliases sans/display/section-heading reference these variables.

## Scale and role matrix

Root size 1rem (browser default, 16px observed); base Geist weight normal, line-height 1.6. Default h1/h2/h3 Manrope 680, 1.16, -.035em, balanced wrapping. Professional-heading, section-title, record-title, project-name override to Playfair Display 700, 1.17, -.025em and balanced wrapping. Inherit ink unless specified; paragraphs generally left aligned. Exact fluid tokens:

| Token | CSS |
|---|---|
| --type-hero | clamp(3.65rem, 8.6vw, 7.6rem) |
| --type-page | clamp(2.1rem, 1.7rem + 2.4vw, 3.75rem) |
| --type-subsection | clamp(1.375rem, 1.15rem + .65vw, 1.8125rem) |
| --type-card | clamp(1.125rem, 1rem + .52vw, 1.45rem) |
| --type-lead | clamp(1.05rem, .99rem + .45vw, 1.22rem) |
| --type-body / --type-ui / --type-meta | 1rem / .9375rem / .875rem |
| --section-title | clamp(1.9rem, 1.55rem + 1.65vw, 2.95rem); note section-title selector uses clamp(1.6875rem,1.125rem + 2.16vw,2.8125rem) |

| Role | Family; size, weight, leading, tracking | Source/measure and responsive rules |
|---|---|---|
| Homepage name | Manrope hero token, 760, .94, -.075em | HeroSection + index.css; two block lines; <=660px clamp(3rem,14.8vw,5.4rem) |
| Role statement | Geist UI, 640, 1.6, gold | hero role; mobile meta |
| Rotating statements | Manrope clamp(1.15rem,1.1rem + 1.25vw,2rem),700,1.23,-.035em | HeroIntro; hidden measurement spans prevent jump, readable static text; deep-gold; mobile clamp(1.15rem,4.9vw,1.5rem) |
| Supporting copy | Geist lead, 400, 1.55 | hero-intro, max49ch |
| Nav / brand | Geist meta 575 / brand 640 | Navigation; brand text hides <=1100 |
| Major section heading | Playfair actual section clamp above,700,1.17,-.025em | SectionHeading; centered, short gold rule, not full-width; bottom margin clamp(1.75rem,4vw,2.75rem) |
| Page/detail/archive title | Playfair page token,700,1.17,-.025em where professional-heading | project, experience, event, challenge, writing pages |
| Chapter / subsection title | professional-heading or default Manrope, subsection token | DetailContent, ReadingChapters and page CSS; inspect class at point of use |
| Project / experience / event / achievement / education title | Playfair card token,700,1.17,-.025em | project-name and record-title; long titles wrap anywhere, record-card uses pretty wrapping; event card overrides leading 1.24 |
| Skill category | Playfair 700 clamp(1.125rem,1.025rem + .35vw,1.3rem) | SkillsSection.css; competency pills Geist .875rem / 1.4 |
| Credential title | Playfair 700, centered card-specific clamp(1.0625rem,1rem + .22vw,1.1875rem),1.18,36ch | CertificationsSection.css; <=52rem 1.0625rem, <=22.5rem 1rem; issuer .875rem 580, action .8rem |
| Body narrative | Geist 1rem 400, 1.72, muted | .copy max68ch; reading body and metadata separate |
| Lead, caption, metadata | lead token; meta .875rem; eyebrow .76rem 650 .1em uppercase | metadata tabular numbers, muted; eyebrow deliberate exception not body voice |
| Buttons/link/form controls | Geist UI .9375rem, 570 for action; text-link .92rem | min44px controls, gold links, input inheritance |
| Assistant | Geist body, panel heading 1rem -.01em, wrap | PortfolioChatbot and index.css; messages plain, readable, source links |
| Signal Daily | Playfair 700 masthead h1 clamp(3rem,2rem + 5.4vw,6.4rem),1.02,-.06em; article story 1.75 | SignalDaily.css, SignalDaily; lead 1.65, reading width46rem |
| Technical writing | professional page title + row/card heading, Geist copy/meta | WritingPage and writing.css; grouped left-rule taxonomy |
| Contact and footer | professional section title; Geist links/meta; Manrope wordmark 800 card token -.045em | SiteFooter.css; link groups retain clear hierarchy |

See [actual global selectors](../../src/index.css), [skills](../../src/components/SkillsSection.css), [credentials](../../src/components/CertificationsSection.css), [project detail](../../src/pages/projects.css), [event styles](../../src/pages/community.css), [Signal Daily](../../src/components/SignalDaily.css), [writing](../../src/pages/writing.css), [footer](../../src/components/SiteFooter.css). Individual JSX modifiers may override the generic rule; not every computed role was measured.

## Geometry and responsive structure

| Token / selector | Baseline and exception |
|---|---|
| .wrap | min(calc(100% - 2 × gutter), 1160px); --gutter clamp(1.25rem,5vw,4.5rem) |
| .band | --section-space clamp(3rem,5.6vw,5rem) vertical rhythm |
| --measure / --radius / --header-height | 68ch / 12px / 4rem |
| .reading-width / reading-page | 790px, min-height 62vh; writing width940px, newsletter article46rem |
| Hero | grid 1.6fr/1fr; gap clamp(2rem,7vw,7rem); >=64rem min-height 100svh minus header and 1rem; <=660px single-column |
| Hero media | width min(100%,clamp(13rem,23vw,19.25rem)); mobile min(84%,16rem); 9:16, radius1.5rem, playback control44px |
| Header | sticky z40, expanded z65; capsule desktop, disclosure below79rem; hide brand text <=1100px, icon-only utility treatment <=21rem |
| Rail | ScrollIndex.css: shown >=42.5rem and height>=21.5rem or >=30rem with fine pointer; width2.25rem/compact1.75rem; corresponding right reserve clamp(9.25rem,11vw,11rem) / 7.5rem |
| Projects | homepage 3 columns, 2 <=1100, 1 <=660; archive 2 columns; media 16:9 contain; missing approved image means no media |
| Record card | icon 2.5–3.25rem, logo72% on white; content spans at <=25rem |
| Reading chapters | two-column TOC, 44px link affordance; detail section 2 columns then1 <=660; workflow warm numbered rows |
| Archive filters | search44px; 3 columns, 2 <=680px, 1 <=390px; removable chips36px |
| Event | featured 2 columns →1 <=39rem; archive auto-fit min16rem; metadata min14rem |
| Certifications | four/page, 2×2 then 4×1 <=40rem; rows8.15rem/7.5rem mobile; warm mix surfaces |
| Footer | brand and navigation side-by-side >=68rem; links grid2, >=52rem 4, <=19rem 1; full home contact vs compact detail vs absent archive/writing/newsletter |
| Signal | masthead 1fr/.52fr →1 <=44rem, horizontal divider replaces vertical; filters one <=32rem |
| Assistant | fixed 48px launcher, panel max26rem wide/35rem high, safe-area offsets; tour panel23.5rem; both adapt short/mobile viewport |

## Reading, accessibility and acceptance

Headings wrap/balance; do not abbreviate real project or credential names to fit a fixed box. Reading sections use meaningful heading order and shorter measure, not giant center-aligned blocks. Metadata dates remain tabular and visible; preserve underline/focus of links. Test long title, long caption, 360/390/768/1024/1440 widths, compact height, keyboard focus, 125/200% zoom and reduced motion before modifying UI. Actual live browser measurements: 1440×900 hero 121.6px/114.304px, weight760, -9.12px tracking; section 45px/52.65px weight700; card23.2px/27.144px; intro19.52px/30.256px. Mobile heading57.78px at390,53.28px at360. Header utility overflow observed at360; no zoom or long-name stress test performed. See [visual baseline](VISUAL_BASELINE.md).

## Preservation rules and historical exceptions

Use role-based tokens and existing scoped exceptions, not ad hoc absolute font sizes. Keep three distinct font roles, wrapping, section rhythm, layout and responsive disclosure; owner approval required for typography or composition changes. Earlier design/rebuild reports are historical, and generic h1 defaults are not the actual professional heading treatment. Source and rendered evidence outweigh older prose. Browser parity and fallbacks/zoom remain open.
