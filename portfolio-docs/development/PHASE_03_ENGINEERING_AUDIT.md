# Phase 03 — Engineering preservation audit

## 1. Executive summary

Source-based engineering preservation at `cb5080817da27a7c57cf4b8d17e377f5c893c52a`, 19 December 2026 IST. Eight new Markdown documents explain 28 feature families, module and state boundaries, canonical projection and assistant retrieval, security/privacy, CI/build and regression. Fresh Node, benchmark, acceptance and evidence checks succeeded. No changes to website, facts, configuration or historical reports. Runtime/browser and production acceptance remain outstanding.

## 2. Baseline commit and working tree

Initial and final branch main tracking cached origin/main at exact baseline above. Git log merge PR #4 on Dec15 23:36:28 +0530, parents 89f46e3 and 488953e. 424 tracked files (210 src, 23 tests, 99 canonical, two scripts, two workflows, one API). No staged edits; four pre-existing unstaged owner docs: docs/SIGNAL_DAILY.md, docs/VERCEL_OPENROUTER_SETUP.md, docs/portfolio-design/GOLDEN_COMET_BACKGROUND_REPORT.md, docs/portfolio-design/THEME_VERIFICATION.md; original diff 19 additions,11 deletions. Seven pre-existing preservation files untracked; one other untracked item preserved (name/content omitted). No fetch/remote ref change. Cached origin equal, fresh remote not verified; Phase1 remotely confirmed public main and successful CI then. Vercel SHA/alias/environment unverified.

## 3. Phase 1/2 input validation

Read [Phase1](PHASE_01_CODEBASE_DISCOVERY.md) and all six Phase2 documents: [design identity](DESIGN_IDENTITY.md), [typography/layout](TYPOGRAPHY_AND_LAYOUT.md), [component/motion](COMPONENT_AND_MOTION_PATTERNS.md), [writing](WRITING_AND_CONTENT_STANDARDS.md), [visual baseline](VISUAL_BASELINE.md), [Phase2 audit](PHASE_02_VISUAL_EDITORIAL_AUDIT.md). All present; source SHA unchanged. Reconfirmed hero 9:16 rounded 1.5rem contain via CSS/HeroMedia, theme.ts and hooks independent keys, routes/legacy anchors, typography selectors. Phase2 correction of Phase1 circular crop preserved. No new prior-preservation correction required. Historical 360px width366 vs viewport360 observed previously, not reproduced in this phase. Earlier local browser failure, screenshots/zoom/touch/reduced/focus and production parity debt retained.

## 4. Scope and methodology

Git tracked inventory and status, inspect actual prior preservation files, source/config and tests, catalog imports, API and policies, generator exact approvals and schema, verify workflow commands and hashes, state keys, historical Git and docs, read-only checks using installed dependencies. Primary evidence source/config; T = actual test, H = prior history, P2 = prior production observations, U = unverified. No browser run or production/network testing. Existing guidance:
- [AGENTS](../../AGENTS.md), [README](../../README.md), [CHANGELOG](../../DEVELOPMENT_CHANGELOG.md), [SECURITY](../../SECURITY.md), [canonical README](../README.md), [structure](../PORTFOLIO_STRUCTURE.md).
- [design README](../../docs/portfolio-design/README.md), [design system](../../docs/portfolio-design/KAUSHIK_DESIGN_SYSTEM.md), [QA checklist](../../docs/portfolio-design/DESIGN_QA_CHECKLIST.md), local regression/security project skill.
- [engineering report](../../docs/PORTFOLIO_ENGINEERING_UPGRADE_REPORT.md), [rebuild report](../../docs/FINAL_PORTFOLIO_REBUILD_REPORT.md), [threat model](../../docs/PORTFOLIO_THREAT_MODEL.md), [dependency review](../../docs/DEPENDENCY_SECURITY.md), [analytics](../../docs/PORTFOLIO_ANALYTICS.md), [Signal Daily](../../docs/SIGNAL_DAILY.md), [provider setup](../../docs/VERCEL_OPENROUTER_SETUP.md), [Google services](../../docs/GOOGLE_SERVICES_SETUP.md), [hero media](../../docs/PORTFOLIO_HERO_MEDIA.md), [newsletter architecture](../NEWSLETTER_ARCHITECTURE.md). Audited relevant sections and headings, compared claims to source; historical reports not new acceptance. Full detailed historical revalidation not performed; prior documents retain authority only where supported.

## 5. Repository architecture findings

[Technical architecture](TECHNICAL_ARCHITECTURE.md): React18.3.1/Vite7.3.7/Router7.18.7, TypeScript/semantic Tailwind, Framer Motion scoped; startup HTML theme/fallback → main analytics initialization → ThemeProvider/App → Router/Tour/Routes; lazy route promises with failure invalidation/concurrency2 speculative loads and Save-Data/2g guard. Shared shell, public typed data, local evidence, separate server boundary; no new backend/store. Both root and Pages bases retained. Manifest vs actual dependencies distinguished.

## 6. Feature coverage

[FEATURE_CATALOG](FEATURE_CATALOG.md) F01–F28: 6 shell/navigation/delivery, 13 homepage/record/media/reader, 5 interaction/appearance/motion, 4 assistant/ops. Includes all 12 explicit route patterns + wildcard, eight main sections + contact, retired anchors/resume, state, owner, dependency, inputs, outputs/failure, theme/semantics, public boundary, test references and contracts. No claim every UI interaction re-rendered.

## 7. Source ownership

App/routeChunks/Navigation/ScrollToTop use router; index.css and theme own appearance; component/hook motion ownership independent; pages/cards/records use public data; seo owns metadata; public route and base delivery in Vite/Vercel/HTML; assistant engine and policies shared browser/API; analytics separate from content; tests and workflows guard changes. [Architecture](TECHNICAL_ARCHITECTURE.md) and [feature map](FEATURE_CATALOG.md) link actual modules rather than replacing existing system.

## 8. Data flow verification

[DATA_AND_CONTENT_FLOWS](DATA_AND_CONTENT_FLOWS.md): canonical ownership, manual approved projection, JSON chapter identity, media and relationships, newsletter separate approved export, no full Markdown browser ingestion. Generator check covers selected chapters/duplicate and realpath boundaries/explicit exact approvals/full fingerprint. Change impact matrix for new records, evidence and public updates. 533 generated narrative passages over45 projects/34 events verified fresh; 99 tracked canonical docs. 854 runtime entity evidence confirmed benchmark, 57 collections and total911 originally Phase1 count (same SHA, not newly recounted). Distinct 9 display vs8 knowledge skill categories.

## 9. Assistant engineering findings

Default browser local deterministic engine; tab transcript ≤25, context/prior entity IDs, normalization/alias/typo/entity/lexical field ranking, explicit disclosure priority and fallback, citation IDs/public route. No external inference in browser. Default API createPortfolioChatHandler() no injected shared store, so cannot authorize a provider even with credentials and opt-in; separate testable handler requires all gates and selects one approved ID only, returns local verified text. No paid request executed. [Technical architecture](TECHNICAL_ARCHITECTURE.md), [security](SECURITY_AND_PRIVACY_ARCHITECTURE.md), [data](DATA_AND_CONTENT_FLOWS.md). Fresh 24/24 benchmark +145/145 acceptance; not proof of all questions.

## 10. Security and privacy findings

Enforcing configured Vercel CSP (not Report-Only), hashed boot scripts, framing/features restrictions, retirement/cache/fallback; no confirmed live effective policy. Explicit POST compatibility body schema, 96KiB limit, no-store/cross-site rejection, warm HMAC ingress 30/min and map cap2048, provider local cap20/min,2 concurrent and shared atomic reservation required, fail closed. No distributed ingress guarantee. GA valid reviewed stream + explicit consent, policy allowlists/sanitized routes/epochs, no raw visitor prompts/search/forms, reserved Clarity disabled. Environment sample safe default, real destination/account settings not established. No private values included; [security guide](SECURITY_AND_PRIVACY_ARCHITECTURE.md).

## 11. Accessibility findings

[Behavior contracts](ACCESSIBILITY_AND_BEHAVIOR_CONTRACTS.md): state keys/default/invalid/fallback/cross-tab, focus/history, skip link, native details/dialog, keyboard, gesture, reduced-motion, independent MiniMe/Comet, tour restore/preview, carousel, media, assistant visualViewport and polite conversation, error feedback. Source implementation plus limited historical test evidence, not WCAG certification. Phase2 narrow header overflow unresolved. Direct SEO setter during temporary preview remains regression risk; no implementation fixes.

## 12. Build and deployment findings

[CI workflow guide](CI_DEPLOYMENT_AND_GIT_WORKFLOWS.md): Node24, npm lock v3, dev/build/preview scripts, TypeScript app/node and ESLint; default Pages /KAUSHIK/ vs VERCEL root; Vite links/fonts/static assets and licenses; Vercel serverless/fallback/config; Pages manual backup with 404 reconstruction, no API. Environment variable names only/public vs server scope. No build/install/deploy in phase.

## 13. Git and CI verification

Both workflow files read, action immutable pins, checkout credentials false, scoped permissions. Newsletter integration checks push/PR, npm ci/evidence/dual builds/type/lint/testing, standalone package smoke, full/production audits and dual-base browser QA. Deploy Portfolio workflow_dispatch only, job contents write, gh-pages dist. Git milestone SHA references and current baseline verified from local history, historical release evidence separate. No workflows triggered, new branch, PR or publication. Actual protection/visibility/account status not newly verified.

## 14. Test coverage and execution status

[VERIFICATION_AND_REGRESSION_FRAMEWORK](VERIFICATION_AND_REGRESSION_FRAMEWORK.md) maps all 23 test files (12 Node suites, acceptance/benchmark, nine browser scripts/helpers), exact commands, fixtures, safe side effects, regression impact and debt. Executed this phase with installed Node24.16.0/npm11.9.0, optional output flags unset, no paid provider inherited:
- node --test tests/*.test.mjs: 255/255, zero failure/cancelled/skipped/todo, exit0; all 12 suites.
- node tests/assistant-benchmark.mjs --check: 24/24,18/18 valid cited IDs,6/6 recall,854 entity passages, exit0.
- node tests/assistant-acceptance.mjs --check:145/145 (121 supported,24 safety),115 citation ID checks,114 route checks,0 disclosures, exit0.
- node scripts/build-assistant-evidence.mjs --check:533 narrative passages over45 projects/34 events, checked full digest, exit0; no tracked regeneration.
- Not executed: both builds/type/lint, packaged Vercel smoke, registry audits, browser/axe, production headers/parity/physical devices. Historical Phase1 counts identical but this is fresh execution, not imported results. Test thresholds and timing in verification guide; mocked API/SSR not live traffic.

## 15. Historical conflicts

| Topic | Historical claim/source | Current evidence/status | Confidence/superseded and impact / clarification |
|---|---|---|---|
| AI path | [rebuild](../../docs/FINAL_PORTFOLIO_REBUILD_REPORT.md) frontend OpenRouter rewrite and [provider setup](../../docs/VERCEL_OPENROUTER_SETUP.md) | PortfolioChatbot getPortfolioAnswer local; API default no shared store | source high, old flow superseded; provider code not default executable |
| Provider budget | [engineering report](../../docs/PORTFOLIO_ENGINEERING_UPGRADE_REPORT.md) warm limiter | portfolioChatAdmission required atomic shared store; no adapter default | high, old cost guarantee superseded; no distributed assurance, explicit authorization |
| Theme | THEME_VERIFICATION historical Auto/Light/Dark | theme.ts binary, invalid legacy light | high, historical; keep two modes |
| Golden Comet | GOLDEN_COMET_BACKGROUND_REPORT and current design guide describe automatic/earlier controls | footer persisted kaushik:comet-paused:v1; eligible automatic if unpaused | high, clarify independent new key; retired key ignored |
| MiniMe | intermediate report/control history | header, fine pointer and reduced eligibility, kaushik:minime-motion sync | high current source; not all devices and not comet state |
| Typography / palette | EDITORIAL_DESIGN system sans and older amber | index.css Geist/Manrope/Playfair, semantic amber/gold; Phase2 exact tokens | high superseded, preserve current |
| Layout | older About and selected-first, circular portrait design guide | Index order, rounded 9:16 hero, redirects | high superseded; Phase2 corrected Phase1 |
| CSP | engineering report staged Report-Only | vercel.json enforcing and root preview CSP | high configuration, live U; don't stage as if absent |
| Analytics | rebuild analytics activated and previous categories/length buckets; threat model mentions length buckets | current analyticsPolicy no raw text or old length bucket, valid reviewed ID+allow; guide off, Clarity no loader | high source, actual config U; clarify app events vs Google's possible automatic |
| Signal Daily | older home placement and release measurements | /newsletter, empty public catalog, independent username gate | high source; approval policy vs actual gate distinct |
| Hosting & domain | rebuild old kaaushik.vercel.app; historical Pages release | current canonical kaaush.vercel.app, deploy workflow manual, Vercel root | high config; alias unverified; no automatic backup release |
| CI | historical runner blocked or lab metrics, earlier dependency counts | Phase1 baseline CI verified then, source workflow now, fresh Phase3 local tests | high local/dated Git; no current hosted claim or live parity |
| SEO previews | intended suppression | hook uses context; direct setPageSeo in SignalDaily/EventDetail/EventsArchive/Experience/Challenge pages | source verified path; actual preview conflict U; browser retest |
| Subscription | README policy approved edition first | SignalDaily username syntax gate independent of catalog length | high config/source, live gate observed off Phase2; clarify policy not automatic enforcement |

Historical docs preserved including owner edits. Current source/config controls behavior; canonical records control facts. No historical claim converted into new observation.

## 16. Document-to-source traceability

[Feature catalog](FEATURE_CATALOG.md) UI/hooks/routes and tests; [technical architecture](TECHNICAL_ARCHITECTURE.md) manifest/lock/config/App/router/assistant; [data](DATA_AND_CONTENT_FLOWS.md) canonical/catalog/generator; [security](SECURITY_AND_PRIVACY_ARCHITECTURE.md) API/limits/CSP/analytics; [behavior](ACCESSIBILITY_AND_BEHAVIOR_CONTRACTS.md) keys/focus/motion; [CI](CI_DEPLOYMENT_AND_GIT_WORKFLOWS.md) package/workflows/Vercel/Git history; [verification](VERIFICATION_AND_REGRESSION_FRAMEWORK.md) actual tests and commands; this audit ties them to source and dated checks.

## 17. Cross-document consistency

Baseline, 12 routes plus fallback, owner roles, palettes/three font roles and rectangular media remain consistent with Phase2. Comet footer pause key, MiniMe header independent and appearance binary verified. Assistant local with opt-in test path, data projections manual and approval boundaries stable; active analytics code vs actual collection off/gated separately labeled. Commands matched manifest and YAML, no build/test alias invented. Corrected new draft statements during source review: first tour offer not home-only, storage fallback local then session, event return validates numeric top not finite predicate, assistant inline links application-generated internal only, direct SEO setter list expanded, explicit locked versions. No edits to prior preservation documents. Historical unverified claims kept visibly independent.

## 18. Known limitations and outstanding work

Phase2 debt remains: local browser access, durable captures, exact fonts, keyboard/touch/coarse pointer, reduced motion/zoom/large text, 360px header overflow, full routes/overlay states and motion/performance acceptance. Production SHA/env/headers/aliases/caching/HSTS/retirement, real GA enhanced-measurement compatibility, account and branch protection, current dependency advisories unverified. Local unit/mock/SSR tests passed but no packaged/browser/build/lint/type run; no external evidence audit. Existing docs read relevant sections rather than external factual revalidation; no claim of independent verification of every historical decision.

## 19. File-change and safety audit

Eight new Phase3 documents only, no corrections to previous reports, owner changes preserved. No source, canonical content, CSS/assets/config/tests/workflows/dependency edits, evidence regeneration, stage/commit/push/merge/PR/branch/tag/workflow or deploy. Tests ran local, no provider/GA/public site requests; incidental ignored caches may be written. Final status and link validation recorded below.

Final integrity check: 15 preservation documents (7 prior +8 new); 589 repository-relative Markdown link occurrences resolved (315 in Phase3, zero missing); no inconsistent table column counts when escaped pipes are excluded; no trailing whitespace in new files, 20 numbered audit sections present. 35/35 cited milestone commit abbreviations resolve locally. git diff --check exited 0 with pre-existing line-ending warning for THEME_VERIFICATION.md; four tracked modifications and 19 additions/11 deletions unchanged; untracked preservation listing has exactly 15 files (prior seven + new eight) and unrelated prior untracked item still exists. HEAD and cached origin/main unchanged. No task changes outside development/. Links are path-existence checks, not external URL/live validation.

## 20. Phase 4 readiness

Source engineering preservation sufficient for AI handoff framework. Phase4 should formalize reading order: AGENTS and current baseline/status first, canonical ownership for facts, Phase1 inventory for scope, Phase2 visual/editorial standards, Phase3 feature/architecture/data/security/contracts/CI/test reference for changes, current code overrides historical claims, explicit unknowns and review gates. Minimal authorized changes, no redesign or inference/provider/config activation, test scope, evidence/privacy review, preserve owner edits and no commit/push/deploy without approval. Keep source-based completion distinct from unresolved runtime/browser/production acceptance.
