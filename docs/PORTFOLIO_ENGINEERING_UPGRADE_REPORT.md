# Portfolio engineering upgrade

Implemented and rechecked on 2 December 2026 in the permanent Windows checkout. The clean starting commit was `54453689d5543b100c25af41d477b10ee20204a6`, shared by local `main`, `origin/main` and GitHub `main` at intake. No push, merge, deployment or hosting changes occurred.

**Implementation status** — Published. The owner approved the instance-local assistant limits. The production assistant smoke check passed. The latest hosted browser job remains red.

<!-- LOCAL-FINALIZATION-START -->
**Local Git status** - The four skills are registered. All 32 preceding upgrade commits were verified on feat/portfolio-engineering-upgrade through 32fbd666b84d2f9ba5ad8ffb48ddaf96aa8c7352. This report is included in the final local commit, bringing the total to 33. Commit subjects are listed in order below.

Run git rev-parse HEAD for the final SHA and git status --short --branch for the current working-tree status. The local finalizer prints both after committing this report.
<!-- LOCAL-FINALIZATION-END -->

## Implementation

| Phase | Result |
| --- | --- |
| 0. Baseline | Reviewed the project and deployment configuration, captured the established build and appearance, and identified trust boundaries in the [threat model](PORTFOLIO_THREAT_MODEL.md). |
| 1. Assistant | Strict JSON and size validation, bounded visitor turns and provider output, warm-instance ingress and provider limits, with deterministic answers available when enhancement is disabled, limited or unavailable. |
| 2. Loading | Immediate portrait and hero copy, deferred reel loading, smaller reel encode, lazy detail routes and assistant answer engine, bounded intent prefetch and deferred analytics SDK. Home anchors stay mounted. Paths and referrers in tag configuration, page views and custom events exclude query strings and fragments. |
| 3. Navigation | Cancellable smooth same-page links with instant direct, history, reduced-motion and Scroll Index interactions. Menu Escape restores trigger focus. Routes keep archive scroll restoration and report metadata when their content mounts. The existing capsule geometry and Education mapping are preserved. |
| 4. Browser and CI | CSP Report-Only with hashes for inline startup scripts, cache headers limited to fingerprinted assets, missing assets and API paths excluded from the SPA rewrite, preserved resume 410 and API no-store, safe Signal Daily URLs and immutable Actions pins with scoped permissions. |
| 5. Verification | Both builds, TypeScript, ESLint, Node, packaged API, clean lockfile install, audits and Chromium checks passed. The recheck ran Chromium against real local Vite HTTP previews for both artifacts. |

## Baseline and measurements

| Metric | Baseline | Candidate |
| --- | ---: | ---: |
| Vercel entry JS | 558.49 kB / 185.68 kB gzip | 490.47 kB / 165.81 kB gzip |
| Vercel entry CSS | 57.02 kB / 13.17 kB gzip | 52.72 kB / 12.38 kB gzip |
| Public reel | 4,158,153 bytes | 1,002,536 bytes |
| Reel resolution | 720 x 1280 | 450 x 800 |
| Reel duration and frame count | 24.966667 s / 749 | 24.966667 s / 749 |

Entry JavaScript fell by 10.7% gzip. The candidate's Pages entry is 165.44 kB gzip. The 30 fps H.264 reel was re-encoded with fast start and retained the full original sequence. Both versions have no audio stream. A matched-frame inspection and FFmpeg SSIM at 300 x 534 (0.987152 across all frames) supported the resolution trade-off. The original and screenshot evidence remain private under `local-preserved.local/engineering/` and `engineering-qa.local/`.

Headless Chrome loaded the Vercel artifacts through Playwright HTTP fulfillment. For each viewport and condition, three fresh contexts ran per build. The delayed condition held back only the portrait response by 400 ms. The reel interval is the difference between the start of its request and release of the portrait response.

| Viewport and condition | Median LCP baseline / candidate | Median reel interval baseline / candidate |
| --- | ---: | ---: |
| 1440 x 900, immediate portrait | 160 / 152 ms | +14 / +28 ms |
| 390 x 844, immediate portrait | 148 / 140 ms | +5 / +24 ms |
| 1440 x 900, delayed portrait | 560 / 552 ms | -399 / +16 ms |
| 390 x 844, delayed portrait | 540 / 536 ms | -396 / +16 ms |

The waterfall confirms the reel waits for the portrait even when the portrait is slow. A second experiment used real Vite HTTP and headless Chrome. Each condition used three fresh contexts followed by a warm reload. The mobile profile used 4x CPU slowdown, 80 ms added network latency and 1.6 Mbps download. Desktop used local unthrottled HTTP.

| Real HTTP profile | Median LCP baseline / candidate |
| --- | ---: |
| 1440 x 900, cold | 180 / 156 ms |
| 1440 x 900, warm | 72 / 68 ms |
| 390 x 844, throttled cold | 2,512 / 2,388 ms |
| 390 x 844, throttled warm | 540 / 428 ms |

CLS ranged from 0 to 0.0002 in both experiments. The real cold entry JS payload was 185,679 versus 165,812 bytes. Warm reloads revalidated the entry without receiving a new payload. These are small lab samples. `engineering-qa.local/http-performance.log` and `engineering-qa.local/ran-media-order.log` preserve each trial. Lighthouse 13.0.1 did not produce a result because its Chrome launch failed in both debugging-port and pipe modes. No Lighthouse score, TBT, field INP or field Core Web Vitals were established. The browser tests also verified Save-Data skips the reel and the initial route skips the assistant engine.

Reduced-motion captures yielded 341 identical computed geometry, color, padding and typography records for baseline versus candidate Light mode. Final captures also cover Dark mode on the homepage, mobile, archive, detail, newsletter and assistant surfaces. See the ignored `theme-qa.local/engineering-baseline/`, `theme-qa.local/engineering-final-light/` and `theme-qa.local/engineering-final-dark/` directories.

## Executed verification

| Check | Result |
| --- | --- |
| `npm ci --no-audit --no-fund` | Passed against the unchanged lockfile in an isolated directory with Node 24.16.0. Installed 398 packages. An earlier offline attempt lacked a cached tarball. |
| `npx --no-install tsc --noEmit -p tsconfig.app.json` and `npx --no-install tsc --noEmit -p tsconfig.node.json` | Both passed. |
| `npx --no-install eslint .` | Passed. |
| `node --test tests/*.test.mjs` | 38 passed. |
| `npm run build` | Pages `/KAUSHIK/` passed. |
| `VERCEL=1 npm run build -- --outDir dist-vercel.local` | Vercel `/` passed. |
| `npm exec --yes --package=vercel@54.4.1 -- vercel build --standalone --non-interactive --no-color` | Local Vercel output built with Node 24.x. Temporary synthetic project link. No deployment or production environment access. |
| `PORTFOLIO_VERCEL_OUTPUT=.vercel/output node --test tests/portfolio-chat.test.mjs` | 9 passed against the packaged assistant. Provider calls were mocked. No paid requests. |
| `node tests/browser/run.mjs` through `engineering-qa.local/real-browser.mjs` | Passed against real Vite HTTP for both bases. 18 layout checks and 18 axe scans. Every scan returned zero violations. Both homepage requests returned 200 and both 1 KiB reel range requests returned 206. The earlier artifact-fulfillment run also passed. |
| `node engineering-qa.local/enforcing-csp.mjs` | Passed with an enforcing header on a local fixture only. Verified theme boot, a project route, Signal Daily, the configured tag host and a mocked analytics endpoint. A deliberately unapproved inline script was blocked. No requests went to live analytics. |
| `npm audit --omit=dev --audit-level=high --fetch-retries=0` and `npm audit --audit-level=high --fetch-retries=0` | Both exited successfully and reported zero vulnerabilities. |
| Secret-pattern review | Known token and private-key patterns returned no matches in scanned source, Git history and generated client assets. |
| `git diff --check` | Passed. Git reported expected LF-to-CRLF notices for three files. |

The browser suite exercised all eight homepage anchors, repeated clicks and legacy links, wheel interruption, native drag and keyboard navigation, the skip link, mobile menu dismissal and breakpoint behavior, reduced motion, appearance startup and switching, portrait and reel, credential carousel, archive restoration, chunk-failure recovery, Signal Daily fixtures and unavailable routes. Both bases passed direct load and refresh for 10 project, 4 experience and 8 challenge detail routes. The Vercel preview reported no CSP violations on those routes or on the project archive, challenge index, newsletter archive and missing routes in either appearance. The viewport matrix was 1920 x 1080, 1600 x 900, 1440 x 900, 1366 x 768, 1280 x 720, 1024 x 768, 768 x 1024, 390 x 844 and 320 x 720 in both themes. The headless run could not verify real background-tab visibility or physical mobile keyboard behavior. Other browser engines, production headers and cache/range behavior, live GA and hosted CI remain unverified. A read-only production header request failed during Windows certificate revocation checking.

The real HTTP and browser runs share a process with the previews. The review preview was left running at `http://127.0.0.1:4173/KAUSHIK/` after an HTTP 200 check. If it stops, run `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort` from the checkout and reopen the URL.

The existing Node installation and workspace dependencies were reused for the builds. npm remains canonical in CI. `package.json`, `package-lock.json` and `bun.lockb` are unchanged. The unused React Query and tooltip providers left the application entry tree.

The finalization pass matched all 37 review paths to Git status, checked the four skill headers and content, and reused the application verification above. The Windows PowerShell 5.1 preflight passed against the actual checkout. A disposable Git fixture also resumed an existing plan commit, moved a skill, committed the report and reran without duplicate commits. The fixture was removed. The actual checkout's protected directories still block applying the plan in the sandbox.

## Release decision and rollback

### Production follow-up, 3 December 2026 IST

- Local `main`, `origin/main` and GitHub `main` agreed at `651cd543bc9263b71412e6526473e3ef8d99a0da`. GitHub recorded a successful Vercel Production deployment for that SHA. The public domain returned HTTP 200. The immutable deployment URL redirected to deployment protection, so the authenticated alias record could not be independently inspected. [GitHub commit](https://github.com/YellankiKaushik/KAUSHIK/commit/651cd543bc9263b71412e6526473e3ef8d99a0da) · [Deployment](https://kaushik-oozq7j8qz-kaushik-yellanki-project.vercel.app/)
- The live domain served the current CSS, comet engine and 1,002,536-byte optimized reel, each byte-identical to the fresh local Vercel build. The reel served `206 Partial Content` with `Content-Range: bytes 0-1023/1002536`. The hashed engine reported one-year immutable caching. The homepage and direct Signal Daily route returned the Report-Only CSP and HSTS. The retired `/resume/Kaushik-Resume.pdf` returned HTTP 410.
- The live entry `index-Cb0hQbrn.js` and local entry `index-DJDwM32u.js` both measured 492,864 bytes. They differ in build output, including lazy chunk references and the compiled analytics configuration. The production entry referenced the byte-matched comet engine. The local replay used the live entry and its referenced files.
- One eligible request to the live assistant returned HTTP 200, `source: openrouter` and `category: projects`, with a nonempty answer. No credential values were displayed.
- The [workflow run](https://github.com/YellankiKaushik/KAUSHIK/actions/runs/46940238063) on the exact SHA failed at **Verify browser layouts and interactions**. GitHub returned HTTP 403 for the full run and job logs. The public annotation disclosed only exit code 1, so the underlying failure remains unidentified.
- A fresh Chrome profile with caching disabled was denied a direct connection to the domain. An isolated browser replay downloaded the public production files and exercised scrolling, Appearance and Signal Daily. [Replay coverage](portfolio-design/GOLDEN_COMET_BACKGROUND_REPORT.md#production-visibility-follow-up-3-december-2026-ist)

### Hosted browser follow-up

The published commit `593baff15bba78b318daa3477f021b8adbe037d7` retained a successful Vercel status. The owner supplied the hosted failure at `tests/browser/comets.mjs:91`, after the Education navigation check passed. Windows Chrome with the workflow's pinned Playwright 1.56.1 reproduced the timing dependency: immediately after End, the Pause item was unfocused, then received focus without intervention. The test now waits for the Appearance menu and initial keyboard focus before End, then waits for the Pause item and for restored trigger focus after selection. Application behavior is unchanged. Three focused runs and the maintained browser suite passed locally on both base paths, with zero violations in 18 axe scans. The next hosted result was pending at the time of this check. [Hosted failure](https://github.com/YellankiKaushik/KAUSHIK/actions/runs/47035680099/job/144011161403) · [Local browser log](../comet-qa.local/final-browser-keyboard.log)

The owner approved production release using the existing server-only `OPENROUTER_API_KEY` with instance-local limits. Each warm function instance limits incoming traffic to 30 requests per pseudonymous client per minute, and allows up to 20 provider calls per minute and two in flight. These counters reset on cold start and do not enforce a distributed global limit. The owner accepts that limitation for this release. The candidate CSP remains Report-Only with no remote collector. [Owner checklist and rollback](PORTFOLIO_THREAT_MODEL.md#owner-release-and-rollback-checklist)

### Assistant configuration

| Variable | Required configuration |
| --- | --- |
| `OPENROUTER_API_KEY` | The existing server-only credential for eligible assistant requests. |
| `PORTFOLIO_PAID_AI` | Optional. The exact value `off` disables enhancement and leaves local answers available. |
| `OPENROUTER_MODEL`, `OPENROUTER_SITE_URL`, `OPENROUTER_SITE_NAME` | Optional provider settings. The model defaults to `openai/gpt-4o-mini`. |

The function uses Vercel's trusted client address or a local socket peer address. Missing or ambiguous identity yields the deterministic local answer for otherwise eligible requests. Request and conversation sizes, the 12-second provider timeout, the 500-token cap, and output validation remain in force. After deployment, check an eligible question for `source: openrouter` and a contact question for `source: local_fallback`. [Vercel request headers](https://vercel.com/docs/headers/request-headers)

The final assistant correction passed all eight focused tests against source and again against the freshly packaged Vercel function. The tests mocked OpenRouter. Both deployment builds, both TypeScript configurations and focused ESLint also passed.


| Remaining item | Why it remains open |
| --- | --- |
| Hosted rollout checks | Diagnose the failing hosted browser step from its job log. Direct production browser rendering and live analytics remained unverified. |
| Verification beyond the local Chrome run | Lighthouse launch was blocked. Field metrics, other browser engines, real background-tab visibility and physical mobile keyboard behavior remain unverified. |

## Reviewed change inventory and local commit plan

The 33 planned commits cover 37 final paths in dependency order. The four skill paths replace their matching untracked drafts under `docs/portfolio-design/skill-drafts/` once the registered copies are verified. Grouped rows couple code and existing assertions that would fail if applied separately. `refs/archive/gh-pages` remains protected at `e7efb2eed554375ba8b36093d8fcc867bb376de0`.

| Planned commit | Paths |
| --- | --- |
| `feat(assistant): add atomic shared provider admission` | `src/server/portfolioChatLimits.ts` |
| `fix(assistant): bound requests and require shared paid admission` | `api/portfolio-chat.ts`, `tests/portfolio-chat.test.mjs` |
| `docs(config): list server-only provider limiter settings` | `.env.example` |
| `perf(media): reduce the public reel payload` | `public/media/personal-reel.mp4` |
| `perf(hero): defer reel playback until the portrait is ready` | `src/components/HeroMedia.tsx` |
| `perf(hero): paint the hero copy without an entrance delay` | `src/pages/Index.tsx` |
| `refactor(assistant): extract launcher starter questions` | `src/data/assistantStarters.ts` |
| `refactor(assistant): reuse starter questions in the answer engine` | `src/data/portfolioKnowledge.ts` |
| `perf(assistant): load the answer engine on demand` | `src/components/PortfolioChatbot.tsx` |
| `perf(router): add bounded route chunk loading` | `src/routeChunks.ts` |
| `perf(router): defer secondary routes and retain rendering coverage` | `src/App.tsx`, `tests/portfolio-refinements.test.mjs` |
| `perf(analytics): defer tag loading and sanitize page views` | `src/utils/analytics.ts`, `tests/portfolio-analytics.test.mjs` |
| `feat(navigation): add interruptible anchor scrolling` | `src/utils/anchorScroll.ts` |
| `fix(navigation): refine repeated anchors and mobile focus` | `src/components/Navigation.tsx` |
| `fix(navigation): keep pointer scrubbing immediate` | `src/components/ScrollIndex.tsx` |
| `fix(router): preserve focus and scrolling across route changes` | `src/components/ScrollToTop.tsx` |
| `style(navigation): refine reduced-motion-aware page entrances` | `src/index.css` |
| `fix(newsletter): require safe HTTPS source links` | `src/components/SignalDaily.tsx` |
| `ci(pages): pin deployment actions and scope write access` | `.github/workflows/deploy.yml` |
| `ci(checks): pin verification actions and disable persisted credentials` | `.github/workflows/newsletter-check.yml` |
| `fix(hosting): add Report-Only CSP and protect asset routing` | `vercel.json`, `tests/portfolio-deployment.test.mjs` |
| `test(preview): mirror Report-Only CSP locally` | `vite.config.ts` |
| `test(browser): cover navigation, loading and chunk recovery` | `tests/browser/run.mjs` |
| `docs(security): describe portfolio trust boundaries and release gates` | `docs/PORTFOLIO_THREAT_MODEL.md` |
| `docs(security): document private vulnerability reporting` | `SECURITY.md` |
| `docs(dependencies): record current audit outcomes` | `docs/DEPENDENCY_SECURITY.md` |
| `docs(design): document navigation and media behavior` | `docs/portfolio-design/KAUSHIK_DESIGN_SYSTEM.md` |
| `docs(skills): register portfolio navigation guidance` | `.agents/skills/portfolio-navigation-motion/SKILL.md` |
| `docs(skills): register portfolio performance guidance` | `.agents/skills/portfolio-performance-engineering/SKILL.md` |
| `docs(skills): register portfolio security guidance` | `.agents/skills/portfolio-security-hardening/SKILL.md` |
| `docs(skills): register portfolio regression guidance` | `.agents/skills/portfolio-regression-testing/SKILL.md` |
| `docs(changelog): summarize the portfolio engineering upgrade` | `DEVELOPMENT_CHANGELOG.md` |
| `docs(verification): record engineering upgrade results` | `docs/PORTFOLIO_ENGINEERING_UPGRADE_REPORT.md` |
