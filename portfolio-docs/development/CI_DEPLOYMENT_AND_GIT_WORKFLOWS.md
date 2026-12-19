# KAUSHIK — CI, deployment and Git workflows

Baseline main `cb5080817da27a7c57cf4b8d17e377f5c893c52a`, 2026-12-19 IST. Current repo configuration, not deployment/account verification. Read [AGENTS](../../AGENTS.md), [README](../../README.md), [security](SECURITY_AND_PRIVACY_ARCHITECTURE.md), [regression](VERIFICATION_AND_REGRESSION_FRAMEWORK.md). No publication in preservation phases.

## Development environment and build command reference

Node 24 in both workflows; local read-only version Node24.16.0, npm11.9.0; npm lockfile v3. [package.json](../../package.json) scripts dev/build/preview/predeploy/deploy only (no npm test/lint alias). [Vite](../../vite.config.ts) React SWC, @ → src, optimizer index.html, truthy process.env.VERCEL root "/" otherwise "/KAUSHIK/"; use VERCEL=1 explicitly for root. Build default dist, root alternative dist-vercel.local used CI. Vite build emits licenses/dependencies.md, local imports fingerprinted, public assets copied, CSS includes local font files. [tsconfig](../../tsconfig.json) references app and node, both noEmit; [ESLint](../../eslint.config.js) TS/TSX rules and React Hooks, refresh warning, ignores dist/redesign.local; no fix mode. No new toolchain or package changes.

| Exact command (future authorized context) | Purpose / inputs and prerequisites | Outputs / safety / expected result |
|---|---|---|
| npm ci --no-audit --no-fund | Node24/npm manifest and lock, registry access | recreates node_modules, network/local write; prohibited Phase3; exit0 reproducible |
| npm run dev | installed deps Vite, default Pages base (VERCEL truthy root), env configuration | server, cache, port; local-write/serve; no deploy |
| npm run build | installed deps, VERCEL unset, source/HTML/public | dist with /KAUSHIK/ paths and dependency licenses; local-write, may empty intended output; exit0 |
| VERCEL=1 npm run build -- --outDir dist-vercel.local (POSIX); PowerShell set process env VERCEL to 1 then same npm run build args | Vercel root build in isolated expected output | separate local-write, no deployment; exit0 |
| npm run preview / node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 4173 --strictPort | built Pages dist | local HTTP /KAUSHIK/, serve not publish |
| VERCEL=1 node node_modules/vite/bin/vite.js preview --outDir dist-vercel.local --host 127.0.0.1 --port 4174 --strictPort | root built output | local root HTTP with configured CSP, not all Vercel headers |
| npx --no-install tsc --noEmit -p tsconfig.app.json ; npx --no-install tsc --noEmit -p tsconfig.node.json | local tsc, source/API and vite config respectively | read-only checks, exit0; type not runtime |
| npx --no-install eslint . | local ESLint config and source | no fix/no cache specified; read-only, exit0 errors not required zero warnings |
| node --test tests/*.test.mjs | installed deps and Node native test; unset optional output env, no private settings, mocks | tests to stdout, incidental ignored Vite cache; expected all pass |
| node tests/assistant-benchmark.mjs --check / node tests/assistant-acceptance.mjs --check | Vite SSR evidence, no provider | stdout JSON metrics/exit0 threshold, no tracked writes |
| node scripts/build-assistant-evidence.mjs --check (option --coverage) | tracked canonical approvals, public JSON/TS, digest | comparisons/stdout, ignored cache, no tracked writes; fail on drift |
| node scripts/build-assistant-evidence.mjs (without --check) | approved content update ONLY | writes tracked generated excerpts; prohibited for preservation |
| npm audit --omit=dev --audit-level=high / npm audit --audit-level=high | current lock, advisory registry | network, high/critical gate; not a live exploit test, no fix |
| node tests/browser/tour.mjs ; node tests/browser/run.mjs ; node tests/browser/minime.mjs ; node tests/browser/events.mjs | two previews as above, Playwright 1.56.1/@axe-core/playwright4.10.2, browser installation/runner; toolchain env | browser sessions/temp/optional screenshots; expected all assertions; no production traffic |
| PORTFOLIO_VERCEL_OUTPUT=.vercel/output node --test tests/portfolio-chat.test.mjs | packaged Vercel function previously generated in isolated CI | synthetic tests, no deployment; package smoke is not live hosting |
| npm run deploy | predeploy auto build, gh-pages -d dist | writes remote Pages branch, network publication; PROHIBITED without owner approval |

Commands with POSIX inline env assignments require equivalent process-local setting on Windows; restore previous env after future checks. Do not run build in pre-existing output without verifying scope; no deleting existing files. Exact test commands in [regression](VERIFICATION_AND_REGRESSION_FRAMEWORK.md).

## Configuration boundaries

| Variable | Scope / purpose / safe default |
|---|---|
| VERCEL | process build base selector truthy, server address trust check ===1; not a credential |
| BASE_URL | Vite-generated browser path, used Router/media/links; keep correct Pages/root |
| VITE_GA_MEASUREMENT_ID | public build value, valid approved stream only; sample empty |
| VITE_GA_PRIVACY_REVIEWED | public build flag true required, sample false; keep off |
| VITE_CLARITY_PROJECT_ID | public reserved, validated but no loader; keep blank |
| VITE_BUTTONDOWN_USERNAME | optional public form destination validated syntax, separate reader approval; not a secret |
| PORTFOLIO_PAID_AI | server opt-in on only; default off; injected store absent in production handler |
| OPENROUTER_API_KEY / MODEL / SITE_URL / SITE_NAME | server-only provider key/config; optional compatibility path conditions; never VITE_ secrets |
| PORTFOLIO_QA_TOOLCHAIN, PORTFOLIO_ROOT_PREVIEW, PORTFOLIO_PAGES_PREVIEW, MINIME_NON_LOOPBACK_PREVIEW, __VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS | isolated testing dependencies/URLs and named host; not production flags |
| PORTFOLIO_VERCEL_OUTPUT, PORTFOLIO_RC_RESULTS, PORTFOLIO_SECURITY_RESULTS, PORTFOLIO_RETRIEVAL_RESULTS, PORTFOLIO_EVENT_SCREENSHOTS, PORTFOLIO_TOUR_SCREENSHOTS, MINIME_SCREENSHOTS | optional tests' packaged output/report/capture paths; avoid preexisting data, unset for no output |

## GitHub Actions — validation and manual backup

```mermaid
flowchart TD
  Change["Approved commit / PR"] --> CI["Newsletter integration checks"]
  CI --> Lock["npm ci + evidence check"]
  Lock --> Builds["Pages + Vercel builds"]
  Builds --> QA["type / lint / Node / assistant"]
  QA --> Smoke["standalone function smoke + audits"]
  Smoke --> Browser["dual-base Playwright / axe"]
  Owner["Separate owner authorization"] --> Pages["workflow_dispatch Deploy Portfolio"]
  Owner --> Vercel["Authorized Vercel release"]
  Pages --> GH["gh-pages static dist"]
```

[newsletter-check.yml](../../.github/workflows/newsletter-check.yml) name Newsletter integration checks; on push and pull_request. contents:read; frontend ubuntu-24.04 timeout10m; checkout@fbc6f3992d24b796d5a048ff273f7fcc4a7b6c09 (v5) persist-credentials:false; setup-node@a0853c24544627f65ddf259abe73b1d18a591444 (v5), Node24 npm cache. npm ci --no-audit --no-fund; evidence --check; build dist and VERCEL=1 dist-vercel.local; two tsc, eslint, node --test, benchmark and acceptance. Packaging creates synthetic .vercel/project.json (no actual remote env/project fetched), VERCEL_TELEMETRY_DISABLED=1/npm_config_audit/fund=false; npm exec --yes --package=vercel@54.4.1 -- vercel build --standalone --non-interactive --no-color; PORTFOLIO_VERCEL_OUTPUT=.vercel/output chat tests and git diff --exit-code package manifest/lock. Production/full high-advisory audits. Browser step temp toolchain npm install --prefix ... --no-package-lock --no-audit --no-fund --ignore-scripts playwright@1.56.1 @axe-core/playwright@4.10.2; previews ports4173/4174, named portfolio.test permitted for MiniMe; readiness curl loop up to40 attempts then fail; trap kills preview processes; run tour/run/minime/events. No upload artifact or deployment step. Exit failures, audit gate, browser assertions and timeout fail job. These are CI instructions, not Phase3 commands to launch.

[deploy.yml](../../.github/workflows/deploy.yml) Deploy Portfolio: workflow_dispatch only, not auto push. Top-level contents read, deploy job contents write, ubuntu-latest, same immutable checkout/setup Node24 pins and credentials false, npm ci, npm run build, peaceiris/actions-gh-pages@373f7f263a76c20808c831209c920827a82a2847 (v3), github_token secrets.GITHUB_TOKEN, publish_dir ./dist, default gh-pages target. Explicit manual backup; workflow does not itself run all validation tests. Pages backup depends on repo Pages entitlement/settings/branch/visibility (actual settings not inspected Phase3); confirm before any release. Do not use deployment script or dispatch without approval.

## Deployment specifics

- **Primary Vercel** canonical https://kaaush.vercel.app/; root Vite when VERCEL set, serverless api/portfolio-chat.ts, [vercel.json](../../vercel.json) routes global headers+enforcing CSP, retirement 410, immutable fingerprint assets, filesystem first, GET/HEAD SPA excludes api/assets; git.deploymentEnabled disables portfolio-upgrades-2026 branch only, does not prove any other project's production branch or aliases. Preview vs production env/account/dashboard require explicit owner confirmation. Current source config not proof of actual response headers.
- **GitHub Pages backup** /KAUSHIK/, static dist, [public/404.html](../../public/404.html) boot encodes deep path; [index.html](../../index.html) reconstructs history path without reload, manifest and source base correct. No Vercel API here; browser assistant works without it. Primary canonical preserved on backup. Do not assume Pages visibility entitlement or server headers. Verify asset URLs/deep route refresh/404/links on approved deployment separately.
- Verification future: determine exact deployed SHA and branch/alias from authorized deployment records; compare config/env intent without exposing values; verify all deep links/POST compatibility with synthetic clients only in approved preview, response headers/410/cache/range/HTTPS/HSTS, media/fonts, metadata, both themes and mobility. No actual production probing in this phase.

## Git history and release relationships

Local Git history verified baseline; Phase1 GitHub connector independently matched main and successful CI then, public visibility and one remote branch historical, no new fetch/ref mutation here. Cached origin/main matches. Other local/archive/worktree refs remain out of scope. Exact baseline commit above is merged PR #4 on 2026-12-15 23:36:28 +0530 (parents 89f46e3 and 488953e). Historical milestones abbreviated SHAs resolve in local history; not blanket policy.

| Commit | Change |
|---|---|
| ab88226 / 14440b8 / f7fa4f0 | Playfair professional type, skills/credentials/case details |
| e735964 / 89c2990 | initial comet implementation and report (later changed) |
| 803173e / 0377564 / 6b2f96f / d5050b1 | MiniMe sprite, motion, integration and dual-base tests |
| a4b7e91 / b00e79b / 69f6342 | selected work, binary theme, events archive and sitemap |
| 024312e / 0359504 | technical writing and shared footer |
| 57e05e9 / 4504482 / b368734 | earlier MiniMe preference and automatic comet stage |
| 310f58d / 66886ce / 8ddfad9 | deterministic delivery, PR2, enforcing CSP |
| c9869f4 / 89f46e3 | walkthrough and PR3 |
| fe6204c / e7e30d9 / 7afb225 / 355e454 / 37f6ae3 | corpus, retrieval, grounded answers, server evidence, cross-site/no-store |
| 0967941 / 517c648 / a3f1b0c / 6e0f85f / 9cbf988 | analytics, consent, comet/footer and integrated tests |
| c4a5498 / 488953e / cb50808 | licenses+CSP preview, safe defaults and PR4 consolidation |

See [Phase1](PHASE_01_CODEBASE_DISCOVERY.md) and [changelog](../../DEVELOPMENT_CHANGELOG.md) historical evidence; do not mix earlier release state or stale audit metrics with present baseline. Branch/commit conventions observed: scoped feat/fix/test/docs/build/chore messages, release branches and reviewed PRs; not policy mandating branch creation. Repository protection/MFA/required checks actual account settings unverified. Never assume permission to push based on existing branch.

## Future publication and recovery protocol

1. Establish cwd/root, HEAD/branch/upstream, git status and owner's diff/untracked files; do not reset/stash/clean; read relevant preservation and canonical owners. Confirm remote with read-only method when approved; do not confuse cached ref with actual.
2. Make minimal authorized changes, preserve design/data/feature invariants. Run appropriate regression tests and both builds in isolated outputs, check actual outputs and diffs, evidence/secret review.
3. Obtain explicit owner approval of the final diff and publication target before stage/commit/push/PR/merge/deploy. Do not publish unrelated work or assume CI green proves production.
4. Verify published revision, environment and actual behavior using approved minimal checks (no real private input/inference/analytics). Update preservation records with dates/SHA/test observations.
5. Recovery guidance in [threat model](../../docs/PORTFOLIO_THREAT_MODEL.md): if suspected provider cost/leak, separately authorize off flag deployment and key revocation; confirm rollback revision also has paid off before traffic routing. Historical report describes rollback choices, not current verified rollback capability; use known approved deployment/commit only after owner confirmation, never reset or discard local work. No rollback, branch or account configuration operation performed in Phase3.
