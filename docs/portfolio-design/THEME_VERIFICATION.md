# Day and night theme verification

Verified against `7fd09456ed47cbb4388ad147d27b3895c6349bae` in the permanent Windows checkout of `YellankiKaushik/KAUSHIK`. Local `main`, the local tracking ref, and GitHub `main` agreed at inspection. The starting index and worktree were clean.

## Visual evidence

The pre-change build and final explicit Light build were rendered in Chromium at the same viewport sizes with fonts loaded, reduced motion, and the portrait fallback pinned. The 13 paired screenshots had zero changed pixels below the 65px header. The comparison includes the 1440 × 8622 full homepage, desktop and mobile home, archive, case study, experience overview and detail, challenge detail, Signal Daily, expanded assistant, and open mobile navigation. Computed color, type, card and section measurements matched. Menu placement moved to accommodate the Appearance button. At 320px, the navigation gaps and Menu padding tightened to retain the original outer gutter.

The final Dark captures show the black page canvas, white headings, gold actions with dark labels, near-black panels, and localized backing for authentic logos. The homepage, small-screen menu, archive, newsletter, detail pages and assistant were reviewed. The screenshot folders and measured comparison are under `theme-qa.local/{baseline,light,dark}/` and `theme-qa.local/light-comparison.json`.

| Color pair | Contrast |
| --- | ---: |
| Dark label on amber | 8.79:1 |
| Dark label on hover amber | 9.92:1 |
| Dark label on gold highlight | 11.91:1 |
| Light supporting text on white | 6.05:1 |
| Dark supporting text on elevated surface | 9.04:1 |
| Dark gold link on warm surface | 11.33:1 |
| Dark form field border on field fill | 3.41:1 |
| Dark focus outline on elevated surface | 13.26:1 |

## Verification

| Command or check | Outcome |
| --- | --- |
| `npx --no-install tsc --noEmit -p tsconfig.app.json` | Passed |
| `npx --no-install tsc --noEmit -p tsconfig.node.json` | Passed |
| `npx --no-install eslint .` | Passed |
| `node --test tests/*.test.mjs` | 34 passed, including 10 theme tests plus assistant, SEO, analytics and routing regressions |
| `npm run build` | Passed for GitHub Pages at `/KAUSHIK/` |
| `$env:VERCEL='1'; npm run build -- --outDir dist-vercel.local` | Passed for Vercel at `/` |
| `node --require ./theme-qa.local/serve.cjs tests/browser/run.mjs` | Passed in Chromium against both built artifacts |
| `npm audit --omit=dev --audit-level=high --fetch-retries=0` and `npm audit --audit-level=high --fetch-retries=0` | Both blocked by `ENOTFOUND registry.npmjs.org`. The dependency manifests were unchanged. |
| `git diff --check` | Passed |

The built JavaScript changed from 171.87 to 185.23 kB gzip for Pages and from 172.34 to 185.68 kB for Vercel. CSS changed from 12.33 to 13.19 kB gzip and from 12.31 to 13.18 kB respectively. The existing Vite large-chunk warning remains. The Appearance menu uses the existing Radix Dropdown Menu package for focus and keyboard behavior. No serverless source, shared assistant runtime, or function packaging changed. Assistant regression tests used source-level and browser mocks.

### Browser coverage

Loopback requests failed in the sandbox. The maintained suite ran in headless Chrome using Playwright 1.63.0 and axe Playwright 4.13.0 with responses fulfilled from the two local Vite build directories. This exercised browser rendering and interaction with simulated HTTP delivery. The browser run log is `theme-qa.local/browser-results.log`.

The suite passed the nine maintained viewports in each theme. It loaded and refreshed the ten project case studies, four experience detail routes, eight challenge detail routes, archive, challenge overview, newsletter, missing edition and missing page under both bases. All 18 route, fixture, and overlay axe scans returned zero violations. The schedule tests mocked both boundaries, simulated focus, visibility and page restoration, and emulated a timezone change in Chrome. Headless Chrome did not expose a real background-tab visibility change. The mobile assistant keyboard check used a simulated 280px visual viewport. The newsletter's populated archive and subscription form used an isolated, in-memory test fixture to verify search, topic and email input preservation. The production catalog remained unchanged.

A separate injected Sonner toast confirmed that the rendered toast follows the active theme. The diagnostic axe scan of that injected toast found list semantics in Sonner 1.5.0 because it renders a status role on a list item. The app has no active Sonner toast producer. The theme uses the existing library markup and keeps this finding separate from normal route accessibility.

## Git and preview

Git rejected feature branch creation because the workspace sandbox denied writes under `.git`, including `.git/index.lock`. The feature is saved as unstaged changes on the original checkout, and `main` still points to the baseline. No local feature commit exists. Remote branches, pushes, merges, deployments and production configuration changes were all zero.

Vite reported `http://127.0.0.1:4173/KAUSHIK/` for the Pages preview. The live URL could not be verified through the managed browser or shell. From a local Windows terminal in this checkout, run `npm run dev -- --host 127.0.0.1` and use the printed URL. Choose Auto, Light or Dark in the header and refresh or open Signal Daily to try persistence. Use responsive browser tools at 390px or 320px for the mobile header and open the assistant to try a local question while changing appearance.

## Change inventory

| Area | Files |
| --- | --- |
| Startup and runtime | `index.html`, `public/404.html`, `src/main.tsx`, `src/theme.ts`, `src/components/ThemeProvider.tsx` |
| Selector and UI | `src/components/ThemeSelector.tsx`, `src/components/Navigation.tsx`, `src/components/PortfolioChatbot.tsx`, `src/components/ui/sonner.tsx` |
| Styles | `src/index.css`, `tailwind.config.ts`, `src/components/SignalDaily.css`, `src/components/SkillsSection.css`, `src/components/CertificationsSection.css`, `src/components/ScrollIndex.css` |
| Tests | `tests/portfolio-theme.test.mjs`, `tests/portfolio-refinements.test.mjs`, `tests/browser/run.mjs`, `tests/browser/theme.mjs`, `tests/browser/signal-fixture.mjs` |
| Documentation | `docs/portfolio-design/KAUSHIK_DESIGN_SYSTEM.md`, `docs/portfolio-design/THEME_VERIFICATION.md` |
