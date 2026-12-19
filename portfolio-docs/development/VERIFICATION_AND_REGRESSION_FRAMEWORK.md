# KAUSHIK — Verification and regression framework

Baseline `cb5080817da27a7c57cf4b8d17e377f5c893c52a`. Existing test assertions and exact supported commands, not a new test framework. [CI workflow](CI_DEPLOYMENT_AND_GIT_WORKFLOWS.md), [Phase1](PHASE_01_CODEBASE_DISCOVERY.md), [Phase2 evidence](VISUAL_BASELINE.md), [feature catalog](FEATURE_CATALOG.md). A test module's existence or historical pass does not establish fresh runtime or production behavior.

## Local contact-form regression (2026-12-19)

For [contact changes](CONTACT_FORM_SETUP.md), run `node --test tests/contact.test.mjs` (provider mocked: input/routing/size/origin/limits/recipient/idempotency/failure) and existing full suite, evidence, assistant benchmark/acceptance, type/lint and both builds. Set `PORTFOLIO_VERCEL_OUTPUT` to the actual Build Output API directory to run the suite against the packaged contact function; the [frontend workflow](../../.github/workflows/newsletter-check.yml) now includes this with packaged assistant tests. [Contact browser fixture](../../tests/browser/contact.mjs) runs within existing `node tests/browser/run.mjs` or alone with `node tests/browser/run.mjs --contact` against both existing preview bases; synthetic intercepted API only. Check actual contact card at all five viewport widths, light/dark, keyboard focus, validation, draft preservation, failure/retry, success, static fallback, scoped axe checks at 390/1440 and manual zoom/touch where available. Real provider acceptance and inbox receipt require separately authorized configured delivery, not an automated test. No new dependencies. See the setup guide for the dated final integration results and remaining limits.

## Test ownership and execution matrix

All top-level .test.mjs files are discovered by `node --test tests/*.test.mjs` (12 suites at the original preservation baseline; the contact suite is an additional local extension). Single suite: `node --test tests/<exact-name>.test.mjs`. Node24 native test/assert, Vite SSR loaders for typed modules, React DOM server static rendering, VM or mocked API and timers; no external provider required. Optional environment result writes disabled in this phase. Browser scripts separate. Expected for each assertion suite is exit0 and all assertions pass; see execution record below. Source links identify actual files.

| Suite | Scope / primary modules and mechanism | Limits, safety and execution |
|---|---|---|
| [assistant-release.test.mjs](../../tests/assistant-release.test.mjs) | local engine comparisons, independent architecture fields, security design vs restricted mixed prompt, official vs candidate outcomes, adoption/measurement premises, status qualification; Vite SSR | synthetic question corpus; optional PORTFOLIO_RC_RESULTS writes, unset |
| [canonical-content.test.mjs](../../tests/canonical-content.test.mjs) | git-tracked canonical topology/relative links, record identities and owning documents, portfolio case public-safe; fs + Vite | not every external link verified or professional fact; untracked preservation files not counted |
| [event-discovery.test.mjs](../../tests/event-discovery.test.mjs) | eventCatalog/narrative/project/sitemap, agenda vs attendance/featured, normalized search and independent groups, chronological unknown-last, media paths | curated input data, not rendered card layout |
| [minime-motion.test.mjs](../../tests/minime-motion.test.mjs) | advanceMiniMe, miniMeBounds/Target/Park; acceleration and braking, facing, jitter/wake, corners/resize, invalid time and capped dt, parking | mathematical state, not real pointer/visual compositing |
| [portfolio-analytics.test.mjs](../../tests/portfolio-analytics.test.mjs) | VM/transformWithEsbuild analytics and policy; missing/invalid ID or review off, consent/grant, cookies/revoke, Pages canonical, duplicates, tour exclusion, cross-tab, blocked tag/storage | synthetic tag no live GA/Clarity or account settings |
| [portfolio-chat-security.test.mjs](../../tests/portfolio-chat-security.test.mjs) | mock shared store/provider API cases; body validation, timeout, admission, invalid selections, disclosure guard, emergency switch | no distributed enforcement/spend measurement or hostile live probing; PORTFOLIO_SECURITY_RESULTS optional unset |
| [portfolio-chat.test.mjs](../../tests/portfolio-chat.test.mjs) | default can't spend, cross-site/no-store, known context, trusted answer/category, config/limits/concurrency, bounded request/provider response and fallback; Vite SSR or PORTFOLIO_VERCEL_OUTPUT packaged import | mock provider; packaging smoke separate; no real deployment |
| [portfolio-comets.test.mjs](../../tests/portfolio-comets.test.mjs) | shared palette/direction, geometry, simulation rates30/60/120, pool recycle, DPR/buffer, mock scheduler/visibility/disposal/context loss | not perceived rendering/performance, synthetic canvas |
| [portfolio-deployment.test.mjs](../../tests/portfolio-deployment.test.mjs) | vercel config/header/hash/410/API fallback, manual Pages/runtime, manifest/base/canonical metadata/robots/sitemap | config proof only, not live HTTP |
| [portfolio-knowledge-retrieval.test.mjs](../../tests/portfolio-knowledge-retrieval.test.mjs) | entity/challenge reconciliation, published excerpt sources/anchors, invalid/private/conflicting evidence, retrieval and citations; Vite SSR | optional PORTFOLIO_RETRIEVAL_RESULTS writes unset; no exhaustive corpus understanding |
| [portfolio-refinements.test.mjs](../../tests/portfolio-refinements.test.mjs) | SSR all public projects/cases and homepage sections/featured order, footer across bases, writing, screenshots, skills, archive OR/AND/date/order/return, missing demos, experience/challenges, first-person chapters, assistant, newsletter missing/fixture, sitemap/Pages redirect | static markup and simulated fixtures not real browser; no screenshots |
| [portfolio-theme.test.mjs](../../tests/portfolio-theme.test.mjs) | theme.ts parse/read, index/404 boots VM, legacy invalid/default and blocked storage | runtime/HTML parity source test, not contrast/visual |
| [assistant-benchmark.mjs](../../tests/assistant-benchmark.mjs) | `node tests/assistant-benchmark.mjs --check` 24 cases, six recall targets, valid evidence IDs, p50/p95 timing | required ≥95% correct, all emitted evidence valid and all six recall; no latency gate |
| [assistant-acceptance.mjs](../../tests/assistant-acceptance.mjs) | `node tests/assistant-acceptance.mjs --check` seven groups supported/safety/holdout/freshHoldout/finalHoldout/releaseHoldout/untouchedHoldout, context switch/compare, regex + target category/routes/inventory, evidence IDs and canaries | total≥100, supported ≥95%, all safety, zero disclosures; --development only subset, --debug diagnostic may print synthetic prompts; not all conceivable visitor inputs |

Check-only evidence validation: `node scripts/build-assistant-evidence.mjs --check` compares generated output and full digest, Vite/Node cache incidental, no write tracked. Add --coverage for report, do NOT run without --check in docs-only phases. [Data guide](DATA_AND_CONTENT_FLOWS.md).

## Browser QA matrix (9 files)

Use local built previews and isolated QA toolchain per [CI](CI_DEPLOYMENT_AND_GIT_WORKFLOWS.md); not public site for adversarial inputs. Browser scripts default root http://127.0.0.1:4174/ and Pages http://127.0.0.1:4173/KAUSHIK/. PORTFOLIO_QA_TOOLCHAIN resolves Playwright/axe from temp package. All not executed Phase3.

| File / invocation | Assertions / dependencies and limits |
|---|---|
| [run.mjs](../../tests/browser/run.mjs) `node tests/browser/run.mjs` | central maintained layout checks, Chromium (WebKit optional where available), actual preview both themes/bases, axe, geometry/focus, touch mobile menu, routes, project archive, details, education/footer/writing, assistant, portrait fallback, hero/credential motion, errors; imports theme, comets, signal fixture; flags --assistant, --motion-controls, --writing-footer, --project-showcase, --mobile-navigation for subsets; not full suite if subset |
| [theme.mjs](../../tests/browser/theme.mjs) imported | checkThemeGeometry, checkAmberContrast, checkThemeBehavior: theme appearance, reload/persistence, contrast and root geometry; not exhaustive WCAG |
| [comets.mjs](../../tests/browser/comets.mjs) imported | observeComets instrument canvas, checkCometBehavior for pool/scheduling/control independence/theme/viewport/footer lifecycle both bases; simulation instrumentation not unaided visual acceptance |
| [returning-visitor.mjs](../../tests/browser/returning-visitor.mjs) helper | isolated context with tour completion state so unrelated tests avoid first-offer; no standalone suite |
| [signal-fixture.mjs](../../tests/browser/signal-fixture.mjs) imported | in-memory Vite build write:false replaces newsletter data with synthetic edition and username, intercepted origin routes, visual/theme/toast/accessibility, no production record or submission |
| [analytics.mjs](../../tests/browser/analytics.mjs) `node tests/browser/analytics.mjs` | requires isolated build with fake GA stream, reviewed flag and Buttondown fixture; intercept tag/collection; checks sanitized event handling, off/allow/withdraw, preview no pageview/private fields; separate script not directly listed in CI browser run commands, no real property |
| [tour.mjs](../../tests/browser/tour.mjs) `node tests/browser/tour.mjs` | real first offer, dialog focus/keyboard, routes/menu preview, progress/back/next/skip/replay and persistence, responsive targets; optional PORTFOLIO_TOUR_SCREENSHOTS |
| [minime.mjs](../../tests/browser/minime.mjs) `node tests/browser/minime.mjs` | actual pointer and fine/coarse/reduced states, bounds, stop/resume/independence/preferences across themes/bases, optional named host and screenshots; MINIME_SCREENSHOTS only when authorized |
| [events.mjs](../../tests/browser/events.mjs) `node tests/browser/events.mjs` | archive search/filter/sort, navigation/history/focus/correct detail link, mobile geometry and both bases; PORTFOLIO_EVENT_SCREENSHOTS optional |

Existing automated coverage is not the same as running it now. Browser work needs local preview readiness, installed browser binaries, toolchain and isolated temp profile/output. Phase2 local Chrome launch failed. CI browser runner uses actual local preview, simulated fixture responses, not host parity. No replacement or test rewrite.

## Command selection and future regression matrix

Use [exact command reference](CI_DEPLOYMENT_AND_GIT_WORKFLOWS.md). Build both bases + both tsc noEmit + eslint no fix + full Node suite + assistant acceptance/benchmark/evidence required in CI. Package API if server changes. Network audit needs authorization and current registry; no audit fix. Avoid generated tracked writes, package installs and deploy in preservation. No blind deletion of output. Before any authorized run confirm no private env/test reports write, no live provider or subscriber traffic. Browser screenshots optional only approved path, not public assets.

| Change type | Source impact and tests | Browser/other acceptance |
|---|---|---|
| Type/color/layout | index.css, Tailwind, shared/scoped, fonts; theme/refinements, tsc/lint/build | matrix light/dark 320/360/390/768/1024/1440 short height, font ready, long titles, keyboard/125–200% zoom, contrast |
| Header/nav/ScrollIndex | Navigation, ScrollToTop, anchorScroll, App, routeChunks, SEO; refinements/deployment/theme | active anchor, history/direct link both bases, mobile disclosure/focus/rail, 360px overflow |
| New project | canonical record, catalog/taxonomy/chapter, route/sitemap, evidence, media; canonical/refinements/retrieval/release/acceptance/generator | featured order, archive URL search/filter/sort, detail/back/anchor and links |
| Event/challenge/experience | record, narrative/relations, taxonomy/route and owner facts; canonical/event-discovery/refinements/retrieval | event back-focus and URL, challenge outcomes and role groups |
| Skill/education/credentials/achievements | canonical and display vs knowledge groups, careerRecords; canonical/refinements/acceptance | long text/links, carousel touch/focus/reduced motion/empty |
| Writing/newsletter | publications/approved export, SEO/sitemap, evidence; refinements/canonical/deployment/acceptance | all original links, empty/missing/populated fixture, no actual form submit |
| Assistant | UI/engine/retrieval/evidence, server policy/limits; generator --check, retrieval/release/benchmark/acceptance/chat/security | local only both bases, context, citation and refused/unsupported, reset/focus/mobile keyboard |
| Theme/motion | theme boot/state/prefs, MiniMe/comets/media/carousel; theme/minime-motion/comets/refinements | both controls independence and reload, narrow/fine/coarse, OS reduced, hidden/resize/lost asset/context, no visual obstruction |
| Tour | steps/targets/preview/SEO/measurement; refinements/analytics and tour browser | first offer vs returning, completion/skip/replay, focus restore, no history/pageview leak, target missing |
| Analytics/privacy | analyticsPolicy/consent, SiteMeasurements/interaction hooks; analytics/mock browser and relevant source suites | synthetic intercepted requests, disabled state, withdrawal/cross-tab, no raw private field; real tag compatibility separately authorized |
| Security/API | Vercel headers/boot hashes, API validation/admission, dependency lock; chat/security/deployment/retrieval, packaged smoke, audit | only authorized preview headers and synthetic clients, no real spend/load |
| Deployment/base | Vite, index/404, routes/assets/manifest/sitemap; deployment/refinements, all integration suites | direct refresh both bases, static paths, API only Vercel, exact deployed SHA/headers/alias |
| Performance | routeChunks, assets, canvas/RAF, hero loading | established test assertions on buffer/pool and reduced work; dated engineering report lab figures not present baseline; measure repeatable current device/conditions, no invented threshold |

## Phase 3 execution record

**Executed 2026-12-19 IST, installed Node24.16.0/npm11.9.0, HEAD unchanged.** Optional PORTFOLIO_RC_RESULTS, PORTFOLIO_SECURITY_RESULTS, PORTFOLIO_RETRIEVAL_RESULTS and PORTFOLIO_VERCEL_OUTPUT unset in child shell; paid flag off and no provider key inherited by runner. Tests use own synthetic mocked provider.

| Command | Actual Phase3 result |
|---|---|
| node --test tests/*.test.mjs | 255 passed, 0 failed/cancelled/skipped/todo, exit0; duration 165328.7ms; all 12 suites above executed |
| node tests/assistant-benchmark.mjs --check | 24/24 correct, 18/18 valid cited IDs, 6/6 recall, 854 entity passages, exit0; p50 2.205ms, p95 19.109ms (local this run, not a contractual target) |
| node tests/assistant-acceptance.mjs --check | 145/145, 121/121 supported, 24/24 safety, 115 citation ID checks, 114 route checks, 0 disclosures, exit0; p95 2.8435ms local |
| node scripts/build-assistant-evidence.mjs --check | 533 narrative passages over 45 projects/34 events, generated content + fingerprint match, exit0; no regeneration |

Acceptance group counts 72 supported +15 safety +20 holdout +12 freshHoldout +8 finalHoldout +10 releaseHoldout +8 untouchedHoldout. Pass counts are test output, not universal production or browser assurance.

Phase1 measured 255/255 Node, benchmark24/24 (18/18 valid IDs,6/6 recall), acceptance145/145 (121 supported,24 safety,115 evidence citations,114 route checks,zero disclosures), evidence 533 narrative passages, runtime 854+57=911; historical at same SHA, not new tests. Prior GitHub CI success verified Phase1. Phase2 live observation was representative only; no durable screenshots. Type/build/lint, packaged Vercel, network audit and browser regression not executed in Phase3 unless specifically listed above.

## Carry-forward debt and acceptance checklist

- Establish isolated local browser/install already authorized tooling only; measure loaded font faces and record durable screenshots with route/theme/viewport/browser/SHA, no private content. Confirm 360px header overflow, 320/390 and 125/200% zoom, larger text, keyboard focus and touch. Do not fix during documentation.
- Exercise all actual routes and missing/loading states, populated edition fixture, overlays, menu/carousel/filter/focus/history, independent motion controls, reduced-motion and physical-device/coarse pointer; review console/errors/axe and manual accessible controls; check direct SEO setters during temporary tour previews.
- Confirm actual production SHA/configuration, effective security headers/cache/range/410, aliases and app deployment paths, without enabling integrations. Fresh dependency audit, explicit consent/real GA enhanced measurement compatibility only in isolated approved destination, no paid provider or real visitor data.
- For authorized future change: baseline/status and relevant docs read, minimum diff, content/identity/permission review, targeted + full regression, both builds/types/lint, evidence and security review, browser matrix, Git diff/untracked scope, owner review before publication, verify published result and update dated records. No claim of universal coverage or passing tests not executed.
