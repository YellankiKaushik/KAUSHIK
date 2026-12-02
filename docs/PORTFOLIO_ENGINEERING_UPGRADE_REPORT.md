# Portfolio engineering upgrade

Implemented and rechecked on 2 December 2026 in the permanent Windows checkout. The clean starting commit was `54453689d5543b100c25af41d477b10ee20204a6`, shared by local `main`, `origin/main` and GitHub `main` at intake. No push, merge, deployment or hosting changes occurred.

**Implementation status** — Local application work and integration verification are complete. Production publication requires the owner approvals and live verification listed below.

<!-- LOCAL-FINALIZATION-START -->
**Local Git status** - The four skills are registered. All 32 preceding upgrade commits were verified on feat/portfolio-engineering-upgrade through 32fbd666b84d2f9ba5ad8ffb48ddaf96aa8c7352. This report is included in the final local commit, bringing the total to 33. Commit subjects are listed in order below.

Run git rev-parse HEAD for the final SHA and git status --short --branch for the current working-tree status. The local finalizer prints both after committing this report.
<!-- LOCAL-FINALIZATION-END -->

## Implementation

| Phase | Result |
| --- | --- |
| 0. Baseline | Reviewed the project and deployment configuration, captured the established build and appearance, and identified trust boundaries in the [threat model](PORTFOLIO_THREAT_MODEL.md). |
| 1. Assistant | Strict JSON and size validation, bounded visitor turns and provider output, warm-instance ingress and provider limits, and shared atomic admission with expiring Redis leases. Deterministic answers remain available when paid admission is unavailable. |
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
| `PORTFOLIO_VERCEL_OUTPUT=.vercel/output node --test tests/portfolio-chat.test.mjs` | 9 passed against the packaged assistant. Redis and provider responses were mocked. No paid requests. |
| `node tests/browser/run.mjs` through `engineering-qa.local/real-browser.mjs` | Passed against real Vite HTTP for both bases. 18 layout checks and 18 axe scans. Every scan returned zero violations. Both homepage requests returned 200 and both 1 KiB reel range requests returned 206. The earlier artifact-fulfillment run also passed. |
| `node engineering-qa.local/enforcing-csp.mjs` | Passed with an enforcing header on a local fixture only. Verified theme boot, a project route, Signal Daily, the configured tag host and a mocked analytics endpoint. A deliberately unapproved inline script was blocked. No requests went to live analytics. |
| `npm audit --omit=dev --audit-level=high --fetch-retries=0` and `npm audit --audit-level=high --fetch-retries=0` | Both exited successfully and reported zero vulnerabilities. |
| Secret-pattern review | Known token and private-key patterns returned no matches in scanned source, Git history and generated client assets. |
| `git diff --check` | Passed. Git reported expected LF-to-CRLF notices for three files. |

The browser suite exercised all eight homepage anchors, repeated clicks and legacy links, wheel interruption, native drag and keyboard navigation, the skip link, mobile menu dismissal and breakpoint behavior, reduced motion, appearance startup and switching, portrait and reel, credential carousel, archive restoration, chunk-failure recovery, Signal Daily fixtures and unavailable routes. Both bases passed direct load and refresh for 10 project, 4 experience and 8 challenge detail routes. The Vercel preview reported no CSP violations on those routes or on the project archive, challenge index, newsletter archive and missing routes in either appearance. The viewport matrix was 1920 x 1080, 1600 x 900, 1440 x 900, 1366 x 768, 1280 x 720, 1024 x 768, 768 x 1024, 390 x 844 and 320 x 720 in both themes. The headless run could not verify real background-tab visibility or physical mobile keyboard behavior. Other browser engines, production headers and cache/range behavior, live GA and hosted CI remain unverified. A read-only production header request failed during Windows certificate revocation checking.

The real HTTP and browser runs share a process with the previews. The review preview was left running at `http://127.0.0.1:4173/KAUSHIK/` after an HTTP 200 check. If it stops, run `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort` from the checkout and reopen the URL.

The existing Node installation and workspace dependencies were reused for the builds. npm remains canonical in CI. `package.json`, `package-lock.json` and `bun.lockb` are unchanged. The unused React Query and tooltip providers left the application entry tree.

The finalization pass matched all 37 review paths to Git status, checked the four skill headers and content, reviewed Redis configuration against the shipped source, and reused the application verification above. The Windows PowerShell 5.1 preflight passed against the actual checkout. A disposable Git fixture also resumed an existing plan commit, moved a skill, committed the report and reran without duplicate commits. The fixture was removed. The actual checkout's protected directories still block applying the plan in the sandbox.

## Release decision and rollback

Paid OpenRouter continuity is a release gate. The candidate serves the deterministic answer when it cannot obtain shared admission. Keep the existing production integration active while the owner approves, configures and verifies the shared limiter. Redis and OpenRouter were mocked in the local tests. The candidate CSP is Report-Only and specifies no remote collector. Production enforcement requires verification on an approved deployment and owner approval. [Owner checklist and rollback](PORTFOLIO_THREAT_MODEL.md#owner-release-and-rollback-checklist)

### Shared limiter configuration

The implementation uses Upstash Redis over its HTTPS REST API. All production function instances must use the same database and HMAC salt. Use a separate database and credentials for preview or development because the Redis key namespace is fixed. The REST token must allow `EVAL` and the script's Redis server-time, counter, expiry and sorted-set operations, as well as the separate `ZREM` lease release. An Upstash standard REST token meets this requirement. Store tokens and salt in server-only environment variables. [Upstash REST API](https://upstash.com/docs/redis/features/restapi)

| Variable | Required configuration |
| --- | --- |
| `UPSTASH_REDIS_REST_URL` | The database's HTTPS root URL under `*.upstash.io`. The validator accepts the default HTTPS port and rejects credentials, non-root paths, query strings and fragments. |
| `UPSTASH_REDIS_REST_TOKEN` | The matching write-capable Upstash REST bearer token. A read-only token and a TCP Redis password cannot satisfy the REST writes. |
| `PORTFOLIO_LIMITER_SALT` | A stable, cryptographically random secret of at least 32 characters shared by all instances in the same environment. |
| `OPENROUTER_API_KEY` | The existing server-side OpenRouter credential for eligible assistant requests. |
| `PORTFOLIO_PROVIDER_DAILY_LIMIT` | Optional. Defaults to `200` across all instances per UTC day. If provided, use a whole number from `1` through `1000`. An empty or invalid value denies paid admission. |
| `PORTFOLIO_PAID_AI` | Optional. Leave unset to preserve paid enhancement. The exact value `off` disables paid calls. |
| `OPENROUTER_MODEL`, `OPENROUTER_SITE_URL`, `OPENROUTER_SITE_NAME` | Optional existing provider settings. The model defaults to `openai/gpt-4o-mini`. |

When Vercel sets `VERCEL=1`, the function accepts one valid IP address from Vercel's overwritten `x-forwarded-for` header. It refuses paid admission for a missing or multi-address value. Outside Vercel it uses the socket peer address. Redis receives an HMAC-derived client identifier and an opaque lease ID. If a proxy is present, confirm the deployed function sees the intended client identity before release. [Vercel request headers](https://vercel.com/docs/headers/request-headers)

Shared limits are 6 paid admissions per client per minute, 20 globally per minute, the configurable UTC daily allowance, and 2 concurrent calls with 20-second expiring leases. Both shared REST operations have a 700 ms timeout. Every warm instance also limits incoming requests to 30 per client per minute and paid activity to 20 per minute and 2 concurrent calls. OpenRouter has a 12-second timeout and a 500-token completion cap. A rejected, unreachable or misconfigured limiter leaves local answers available.

Upstash lists 500,000 Redis commands per month and 250 MB on its free plan. Pay-as-you-go lists $0.20 per 100,000 commands, with the provider's plan terms for storage and other usage. Lua subcommands and denied admissions can consume Redis quota, so the daily OpenRouter cap does not bound Redis usage. OpenRouter charges are separate and depend on the model and tokens used. Review quotas and set owner-approved spend alerts or caps before enabling live access. [Upstash Redis pricing](https://upstash.com/pricing/redis) · [Redis script command accounting](https://upstash.com/docs/redis/sdks/ratelimit-ts/costs)

On an explicitly approved isolated live environment, verify one eligible answer returns `source: openrouter`. Confirm the same counters and two-lease cap apply across separate function instances, allowance resets by Redis UTC time, and a lost release expires after 20 seconds. Confirm quota denial and a disconnected limiter both return `source: local_fallback`. Check that production and preview use different databases and that published client assets and logs omit credentials, raw prompts and client IPs. Use a small approved test budget and review Redis and OpenRouter consumption separately.

| Remaining item | Why it remains open |
| --- | --- |
| Granular local commits and skill registration | See the local Git status above. |
| Paid assistant release | Shared Redis and OpenRouter need owner-approved configuration and live verification. |
| Hosted rollout checks | No candidate was published. Check hosted CI, production CSP, cache/range headers, HTTPS/HSTS and live analytics after the relevant authorization. |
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
