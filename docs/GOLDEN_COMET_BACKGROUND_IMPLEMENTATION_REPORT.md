# Golden Comet Rain

Implemented against `8591679339203fdd22aab44f0206ea6a8a499b1a` on `feat/portfolio-engineering-upgrade`. The starting working tree and index were clean. All 33 prior engineering commits remain in the branch history. Local `main` and `origin/main` were at `54453689d5543b100c25af41d477b10ee20204a6`. No push, merge, deployment or production configuration change occurred.

**Status: visibility correction implemented and ready for local visual review.** The 16 reviewed paths remain in the existing feature working tree. Local finalization is pending the owner's review.

## Appearance and accessibility

One transparent, fixed Canvas 2D layer sits above the body canvas and below the shell's content and controls. Its palette and simulation have no theme or router input. The same warm amber trail, golden-white head and compact halo are composed with normal alpha in Auto, Light and Dark. The base stays #FFFFFF or #000000 and the brand stays #FFB000. Cards, case-study reading sections, media, the header, the assistant and the newsletter reading column use solid backing.

| Parameter | Shared setting |
| --- | --- |
| Core, trail, head and rim | #D99B32, #E9B64E, #FFF0CC, #B77919 |
| Trajectory | Down-left, 25–35° from vertical, 105–220 CSS px/s |
| Trail | 96–182 CSS px, curved taper from 3.1–4.8 CSS px wide near the head to a transparent tip. The stronger amber body extends into the middle of the trail. |
| Head and opacity | 1.9–2.7 CSS px nominal radius, golden-white center, amber rim and softly fading halo up to 3.2 times the nominal radius. Comet opacity ranges from 0.64 to 0.88. |
| Population | 4–7 on phones and shallow viewports, 7–12 on tablets, 11–18 on desktop. At the reviewed sizes there are 6 active slots at 390 × 844 and 14 at 1440 × 900. |
| Recycling | Heads start just offscreen above or to the right, after the previous trail clears the bottom or left. The initial positions are staggered across the viewport. |

The engine loads after the window load event through an idle callback or a cancellable timer fallback. It retains one pool of 18 records and one animation scheduler, caps drawing near 60 fps, and clamps update deltas to 50 ms. The viewport buffer is limited to 1.5 DPR, 2.4 million pixels and 4096 px per side. A single detached 328 × 32 canvas caches the trail and head gradients. Each frame reuses these sprites. The clipping and recycling margin accommodates the larger halo. Resize and pixel-ratio changes update the buffer at the next draw. Page hide and visibility changes cancel frames and reset the clock.

Open **Appearance** and choose **Pause comet animation** or **Resume comet animation**. The action is keyboard and touch operable. A pause persists under `kaushik:comet-motion`; it removes the decoration and preserves the in-memory positions for resume. Reduced-motion changes apply live and have priority over the menu preference. The canvas is `aria-hidden`, unfocusable and ignores pointer events. Canvas or module failure leaves the site usable and disables the motion action for that page session.

## Visibility correction

On the previous build, a fresh Chrome profile loaded the actual local Pages preview with HTTP 200 for the page and the deferred engine. The canvas composited into both themes at the full viewport size and kept drawing during a delayed-portrait test. Its original 1.02–1.70 CSS px heads and faint, narrow trails were easy to miss, particularly in the mobile Light render. This reproduces a visibility problem with motion enabled. The reported browser's persisted pause state, reduced-motion setting and cache could not be inspected.

The correction enlarges the shared heads and glow, strengthens and lengthens the amber taper, and adds one active slot at the reviewed phone viewport. Speed, direction, fixed layer, canvas limits and simulation lifecycle remain unchanged. Case-study reading sections use the existing page color after the first stronger render showed trails crossing body copy. Open space around the sections still shows the animation.

| Homepage capture | Pronounced comet pixels, before | After |
| --- | ---: | ---: |
| Desktop Light, 1440 × 900 | 848 | 2,562 |
| Desktop Dark, 1440 × 900 | 914 | 2,776 |
| Mobile Light, 390 × 844 | 376 | 1,052 |
| Mobile Dark, 390 × 844 | 397 | 1,144 |

Each count compares an actual composited Chrome screenshot to the same frozen scene with only the canvas hidden. It counts pixels where any RGB channel changed by at least 45 out of 255. The browser used a seeded initial scene for this capture. The counts are specific to these frames. [Before data](../comet-qa.local/visibility-before/diagnosis.json) · [After data](../comet-qa.local/visibility-after/diagnosis.json)

The refreshed [local Pages preview](http://127.0.0.1:4173/KAUSHIK/) returned HTTP 200 for the page and the new `goldenCometAnimation-Daj3Wqy5.js` chunk. The browser confirmed a changing canvas buffer at that exact URL. If Appearance says **Resume comet animation**, choose it. If it says **Comet animation off (reduced motion)** and you want to allow motion, turn on **Animation effects** in Windows 11 under **Settings → Accessibility → Visual effects**. The site responds to the setting live and still honors any saved manual pause. [Preview verification](../comet-qa.local/visibility-after/preview.json) · [Windows settings](https://support.microsoft.com/en-us/accessibility/windows/make-it-easier-to-focus-on-tasks)

### Focused correction verification

| Check | Actual result |
| --- | --- |
| `node --test tests/portfolio-comets.test.mjs` | All 7 focused tests passed, including the revised geometry, frame timing and full-trail recycling. |
| `npx --no-install tsc --noEmit -p tsconfig.app.json` and scoped ESLint | Passed. ESLint covered both engine modules and the focused Node test. |
| `npm run build` and `VERCEL=1 npm run build -- --outDir dist-vercel.local` | Both passed. Local real HTTP verified the Pages and Vercel artifacts. |
| Focused Chromium browser verification | Passed for one persistent canvas, byte-identical frozen pixels across Appearance changes, Auto and internal route continuity, keyboard and touch pause/resume, saved preference, reduced motion, simulated tab visibility, mobile rotation, storage failure and missing canvas support. |
| Focused axe scans | Zero reported violations across four scans with the Appearance menu open and motion active. Both themes were exercised at 1440 × 900 and 390 × 844 after the theme transition settled. |
| Live recording | 132 captured Chromium frames over 11.07 seconds at 1120 × 720. The browser drew 664 comet frames, approximately 60 per second, and kept one canvas and context while the reel played, the theme changed, the page scrolled, and Signal Daily opened. No long tasks were recorded in that short capture. |

Both themes were visually reviewed at desktop and mobile sizes. Paired route screenshots retain the same simulated frame through a real Appearance menu change. Gaps and margins show motion while the panels stay readable. The stills hold the hero on the portrait so the compositor comparisons remain stable. The recording uses normal video behavior. [Motion recording](../comet-qa.local/visibility-after/comet-rain-motion.mp4) · [Frame sequence](../comet-qa.local/visibility-after/motion-frames/timing.ffconcat) · [Focused browser data](../comet-qa.local/visibility-after/review.json)

| Surface | Desktop Light / Dark | Mobile Light / Dark |
| --- | --- | --- |
| Homepage | [Light](../comet-qa.local/visibility-after/1440-home-light.png) / [Dark](../comet-qa.local/visibility-after/1440-home-dark.png) | [Light](../comet-qa.local/visibility-after/390-home-light.png) / [Dark](../comet-qa.local/visibility-after/390-home-dark.png) |
| Skills | [Light](../comet-qa.local/visibility-after/1440-skills-light.png) / [Dark](../comet-qa.local/visibility-after/1440-skills-dark.png) | [Light](../comet-qa.local/visibility-after/390-skills-light.png) / [Dark](../comet-qa.local/visibility-after/390-skills-dark.png) |
| Contact | [Light](../comet-qa.local/visibility-after/1440-contact-light.png) / [Dark](../comet-qa.local/visibility-after/1440-contact-dark.png) | [Light](../comet-qa.local/visibility-after/390-contact-light.png) / [Dark](../comet-qa.local/visibility-after/390-contact-dark.png) |
| Project archive | [Light](../comet-qa.local/visibility-after/1440-archive-light.png) / [Dark](../comet-qa.local/visibility-after/1440-archive-dark.png) | [Light](../comet-qa.local/visibility-after/390-archive-light.png) / [Dark](../comet-qa.local/visibility-after/390-archive-dark.png) |
| Hazlo case study | [Light](../comet-qa.local/visibility-after/1440-project-light.png) / [Dark](../comet-qa.local/visibility-after/1440-project-dark.png) | [Light](../comet-qa.local/visibility-after/390-project-light.png) / [Dark](../comet-qa.local/visibility-after/390-project-dark.png) |
| Signal Daily | [Light](../comet-qa.local/visibility-after/1440-signal-light.png) / [Dark](../comet-qa.local/visibility-after/1440-signal-dark.png) | [Light](../comet-qa.local/visibility-after/390-signal-light.png) / [Dark](../comet-qa.local/visibility-after/390-signal-dark.png) |

## Earlier implementation verification

| Check | Result |
| --- | --- |
| Application and tooling TypeScript, ESLint | Passed with `npx --no-install tsc --noEmit -p tsconfig.app.json`, `npx --no-install tsc --noEmit -p tsconfig.node.json` and `npx --no-install eslint .`. |
| `node --test tests/*.test.mjs` | 44 passed, including 6 new simulation, buffer, lifecycle and failure tests. The initial run hit a Windows Vite optimizer cache rename error. A serial rerun and subsequent ordinary run passed. |
| `npm run build` and `VERCEL=1 npm run build -- --outDir dist-vercel.local` | Both passed. |
| Maintained Playwright/axe via the existing real-HTTP Vite harness | Passed on both bases. 18 axe scans returned zero violations. The suite exercised all nine maintained sizes in both themes, including minimum 320px width, plus landscape rotation. Chrome 158, Playwright 1.63.0 and axe Playwright 4.13.0. |
| Active motion, text selection and Appearance menu | Passed in Light at 1440 px and Dark at 320 px. Both extra axe scans returned zero violations. |
| Git diff and scope | No runtime dependencies or changes to API, Redis, analytics, deployment or security configuration. Previous audit and packaged API evidence remains applicable. |

Browser coverage includes all eight homepage anchors, archive, 10 project details, 4 experience details, challenge overview and 8 challenge details, Signal Daily and its edition fixture, and missing routes. The maintained checks cover history, scroll restoration, responsive menus, Scroll Index scrubbing, reel controls, credential carousel and the assistant. A compositor buffer equality check held the same frame across a real Light-to-Dark selection. A canvas reference and context counter verified persistence through navigation and Auto selection. The hidden-tab test uses a deterministic simulated visibility change. It does not establish OS background suspension behavior.

The first browser rerun exposed a race in the existing direct-archive test. Its link count was read before the lazy route mounted. The test now waits for the route heading before counting, and the final run passed.

An active-motion contrast scan also exposed an existing Skills card fade. The card's offscreen opacity of 0.72 lowered gold-pill contrast to 3.21:1 and could let comets through as the card entered. Skills cards now retain their solid surface and existing small vertical reveal. Reduced motion still skips the reveal. The feature test also asserts the opaque initial state.

### Completion recheck

- Fixed an edge case where enabling reduced motion while the document was hidden could leave the previous frame visible on return. The canvas now hides whenever user or system motion is disabled. Chromium verified that a retained buffer remains hidden on return and that active drawing resumes when movement is allowed again.
- Rebuilt both deployment bases. The six focused Node tests, ESLint for the changed browser test, and the full comet browser checks passed. This CSS visibility fix left the animation chunk and the active drawing path unchanged, so the earlier integration and timing evidence still describes that path.
- Chrome 158.0.8127.91 loaded the same Vercel build and exercised the comet and Signal Daily under an enforcing copy of the existing CSP on an isolated local HTTP server. No policy violations occurred during those interactions. A test inline script was blocked by that copy. The checked-in policy remains Report-Only.
- The installed Edge process closed during launch. In the managed desktop Chrome session, automation could not obtain a genuine hidden-state transition by selecting another tab or minimizing the window. Deterministic visibility tests passed. Native hidden-tab behavior and physical-device observations remain unverified.
- The refreshed Pages review server returned HTTP 200 and served the updated visibility stylesheet.

## Earlier performance and evidence

| Vercel asset | Baseline gzip | Candidate gzip |
| --- | ---: | ---: |
| Initial JavaScript | 165.81 kB | 166.50 kB |
| Optional engine chunk | — | 2.01 kB |
| Initial CSS | 12.38 kB | 12.56 kB |

The first comet implementation added about 2.70 kB of compressed JavaScript with motion enabled. The visibility correction's Vercel build measures 166.50 kB gzip for the entry script and 2.05 kB for the deferred engine, about 2.74 kB combined above the engineering baseline using the rounded build output. Paused and reduced-motion startup skip the engine request. The effect makes no third-party request. Both deployment bases and the earlier reel optimization remain intact.

A headless Chromium session stayed genuinely visible for 62 seconds with the reel running and 3,719 comet frames drawn, about 60 fps. It continued to 125 seconds with four cycles of navigation, theme changes, scrolling and assistant interaction, then pause and resume. The displayed canvas reference stayed identical with one rendering context. It drew 7,500 total frames and logged one initial long task with no additional long tasks. JavaScript heap after forced GC was 4.61 MB before lazy routes and chat, 6.61 MB after the first interaction cycle and 7.65 MB at the end with additional conversation history. Global JS listeners were 288 after the first cycle and at the end. The canvas backing buffers and particle pool remained bounded. These snapshots do not establish long-run memory behavior on other devices. [Session data](../comet-qa.local/session.json)

The real-HTTP runs used three fresh contexts per mode followed by a warm reload. Desktop ran at 1440 × 900 without throttling. Mobile ran at 390 × 844 with 4× CPU slowdown, 80 ms added latency and 1.6 Mbps download. The interaction flow combines scrolling to Projects, opening the archive and a case study, going back, opening Signal Daily, asking the local assistant a question, switching theme, and returning home. On mobile it also opens and closes the mobile menu. These timings include browser automation and route loading.

| Viewport and mode | Median LCP cold / warm | Median interaction flow | Median frame gap, p90 | Median long tasks |
| --- | ---: | ---: | ---: | ---: |
| Desktop baseline | 516 / 68 ms | 367 ms | 7.1 ms | 0 |
| Desktop active | 168 / 64 ms | 336 ms | 7.0 ms | 0 |
| Desktop paused | 192 / 68 ms | 350 ms | 7.0 ms | 0 |
| Throttled mobile baseline | 2,380 / 432 ms | 1,403 ms | 7.1 ms | 3 |
| Throttled mobile active | 2,404 / 428 ms | 1,609 ms | 7.1 ms | 3 |
| Throttled mobile paused | 2,516 / 432 ms | 1,592 ms | 7.3 ms | 4 |

CLS was 0 in all 18 samples. A first mobile pass with per-frame gradients showed 5 median long tasks and a 13.8 ms p90 frame gap when active. The cached sprites reduced these to 3 tasks and 7.1 ms in the final pass, with the active and paused interaction flows 17 ms apart. The mobile active and paused builds both took longer than the baseline in this flow. Desktop cold starts varied widely between samples. These are small lab samples rather than field timings or a Lighthouse score. [Raw lab results](../comet-qa.local/performance.json)

The original ignored visual evidence is under `comet-qa.local/screenshots/`. It includes baseline and original candidate 1440px desktop, 768px tablet and 390px mobile renders. Candidate pairs hold the same comet frame while changing themes. Captures cover the homepage, skills, contact, archive, Hazlo, experience and challenge details, Signal Daily, missing page and expanded assistant. The original frame sequence is in `comet-qa.local/frame-sequence/`.

## Local review and rollback

Open the Pages review preview at `http://127.0.0.1:4173/KAUSHIK/`. Pick Light or Dark, scroll or open a detail page, and use the Pause/Resume action in Appearance. If the preview has stopped, start the current build with `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort`.

The feature is ready for local review. Publication remains unauthorized. The prior engineering release still requires owner-approved Redis configuration and live validation to preserve paid OpenRouter answers. That release dependency is separate from ambient motion. Lighthouse and field Core Web Vitals were outside this verification. Published headers, genuine background tab suspension and physical devices remain unverified.

For a visitor, pause from Appearance. For project rollback after the commits exist, revert the feature commits below in reverse dependency order on the feature branch. Keep the first 33 engineering commits. A local code-only removal can remove the canvas mount, motion preference and Appearance action, then remove the scoped styles and comet tests.

<!-- LOCAL-COMET-START -->
**Local Git status** - The comet commits follow the 33 engineering commits on feat/portfolio-engineering-upgrade. All 11 preceding comet commits were verified through 89c29906d1b77100938a7b51435be0cdb232b446. This report is in the final local commit, bringing the comet total to 12. The commit subjects are listed below.

Run git rev-parse HEAD for the final SHA and git status --short --branch for the current working-tree status. The local finalizer prints both after committing this report.
<!-- LOCAL-COMET-END -->

The finalizer previously passed Windows PowerShell 5.1 testing in a disposable Git fixture. It resumed from an existing commit and a partially staged group, wrote the report commit, and reran without duplicates. The visibility correction refreshes the reviewed file pins and retains the 12 dependency-ordered commit groups below. The updated preflight verified 16 reviewed files and zero existing comet commits. The script preserves the engineering history and archive ref and creates only the remaining local commits.

## Reviewed files and commit plan

| Commit | Paths |
| --- | --- |
| `feat(motion): add bounded golden comet simulation` | `src/utils/goldenCometSimulation.ts` |
| `feat(motion): render tapered comets with a visibility-aware scheduler` | `src/utils/goldenCometAnimation.ts` |
| `feat(motion): persist an independent comet preference` | `src/hooks/useCometMotion.ts` |
| `feat(motion): defer the persistent comet canvas engine` | `src/components/GoldenCometBackground.tsx` |
| `style(newsletter): keep edition reading surfaces opaque` | `src/components/SignalDaily.css` |
| `fix(skills): preserve contrast through card reveals` | `src/components/SkillsSection.tsx` |
| `feat(appearance): integrate golden comet rain and accessible playback` | `src/App.tsx`, `src/components/Navigation.tsx`, `src/components/ThemeSelector.tsx`, `src/index.css` |
| `test(motion): verify comet geometry and scheduler resources` | `tests/portfolio-comets.test.mjs` |
| `test(browser): verify comet behavior across appearance and routes` | `tests/browser/comets.mjs`, `tests/browser/run.mjs` |
| `docs(design): specify the portfolio ambient motion layer` | `docs/portfolio-design/KAUSHIK_DESIGN_SYSTEM.md` |
| `docs(changelog): record golden comet rain` | `DEVELOPMENT_CHANGELOG.md` |
| `docs(verification): record golden comet implementation evidence` | `docs/GOLDEN_COMET_BACKGROUND_IMPLEMENTATION_REPORT.md` |
