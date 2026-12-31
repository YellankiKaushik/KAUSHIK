# Dependency release review

## PR #12 development dependency remediation

The [original frontend run](https://github.com/YellankiKaushik/KAUSHIK/actions/runs/52812076610/job/163476129438) failed `npm audit --audit-level=high` with one high and three moderate affected package entries. Its production audit reported zero. A fresh registry audit of the original lockfile reported five affected entries, including the newly reported glob matcher dependency.

| Development dependency path | Locked update | Evidence |
| --- | --- | --- |
| ESLint → `@eslint/eslintrc` → `js-yaml` | 4.3.2 → 4.3.3 within `^4.1.1` | [GHSA-2xrw-5p2q-h55j](https://github.com/advisories/GHSA-2xrw-5p2q-h55j) |
| `typescript-eslint` → `@typescript-eslint/typescript-estree` → `minimatch` | 11.0.10 → 11.0.31 within `^11.0.1`. Its dependencies resolve `@isaacs/nonrecursive-glob-match` 1.1.0 → 1.1.14 and `brace-expansion` 5.0.12 → 5.1.6. Node 24 satisfies the engine requirement. | [Minimatch fixed range](https://github.com/advisories/GHSA-p9q2-3w37-w9wr), [glob matcher advisory](https://github.com/advisories/GHSA-69rp-mmxg-f33g) |
| Tailwind and `postcss-nested`, plus `@tailwindcss/typography` via its existing scoped override → `postcss-selector-parser` | 6.1.5 → 6.1.6. The patched parser replaces its external `cssesc` dependency with an internal implementation. | [GHSA-67xj-gfww-g738](https://github.com/advisories/GHSA-67xj-gfww-g738) |

Updated the existing typography override and ran `npm audit fix --package-lock-only --ignore-scripts --no-fund`. The remaining changes are transitive lockfile resolutions. A clean `npm ci --no-audit --no-fund` on Node 24.16.0 and npm 11.9.0 installed 397 packages. Fresh `npm audit --omit=dev --audit-level=high` and `npm audit --audit-level=high` both exited successfully with zero vulnerabilities. The workflow retains its existing audit gates.

## 8 December 2026 appearance and showcase review

`npm ls cross-spawn` and `npm explain cross-spawn` identified ESLint 9.39.2 as the sole parent of `cross-spawn` 7.1.0. The full audit flagged the dependency and the dependent ESLint entry. The existing `overrides.eslint.cross-spawn` now selects 7.1.1, and npm regenerated the package's resolution and integrity entry in `package-lock.json`. ESLint's declared range accepts the patched release. [GHSA-w3gc-668g-rf8f](https://github.com/advisories/GHSA-w3gc-668g-rf8f)

Fresh `npm audit --omit=dev` and `npm audit` requests both completed with zero vulnerabilities. The full and production CI audit gates retain their previous thresholds.

## 2 December 2026 engineering upgrade

A clean `npm ci --no-audit --no-fund` installed 398 packages from the unchanged npm lockfile in an isolated directory using Node 24.16.0. Both `npm audit --omit=dev --audit-level=high --fetch-retries=0` and `npm audit --audit-level=high --fetch-retries=0` ran against that install, exited successfully and reported zero vulnerabilities. Both lockfiles and the package manifest are unchanged. React Query and the unused tooltip provider left the application entry tree. Their package declarations were retained to avoid changing the secondary lockfile without validating its consumers.

## Stage 2 dependency remediation - 1 December 2026

The Windows audit blocked Stage 2 before publication. The installed `cross-spawn` 7.0.6 is shared by ESLint and `tailwindcss → sucrase → glob → foreground-child`. The current [critical Windows advisory](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) lists 7.1.0 as the fix for the 7.x line. Both callers declare compatible 7.x ranges.

The dependency update uses Sucrase 3.35.1 under Tailwind 3.4.19. Sucrase [replaced `glob` with `tinyglobby`](https://github.com/alangpierce/sucrase/blob/main/CHANGELOG.md), removing that path to the affected `glob` and `minimatch` versions. `typescript-eslint` 8.73.0 keeps its packages on the same release and [requires patched `minimatch`](https://github.com/typescript-eslint/typescript-eslint/blob/v8.73.0/packages/typescript-estree/package.json). ESLint's `minimatch` 3.1.5 is outside the [affected 7.x–11.0.0 range](https://github.com/advisories/GHSA-g3hv-75wg-m249).

React Router DOM 7.18.7 uses React Router 7.18.7 through its supported v7 compatibility exports. The two advisories first identify 7.18.0 as fixed. In the v6 portfolio, route destinations use fixed paths, bundled records, and validated newsletter slugs. No user-supplied redirect target was identified. The application renders with `createRoot` and `BrowserRouter`, so it has no SSR error hydration path. These are properties of this application. The older dependencies still fall within the advisory ranges. [Open redirect](https://github.com/advisories/GHSA-wrjc-x8rr-h8h6) and [SSR hydration](https://github.com/advisories/GHSA-337j-9hxr-rhxg).

Release verification requires the generated lockfile, a clean install and fresh production and full dependency audits. The existing high and critical audit checks remain active. Browser coverage checks both deployment paths, anchors, history, focus restoration and route refresh. See the candidate commit's Actions run for the actual outcomes.

## Historical local Phase 3 remediation - 25 October 2026

Portfolio HEAD remains `7909c58e409bf316d57d2c2d17c85f6ea144979f` on `feat/signal-daily-newsletter`, plus uncommitted changes. The old protected preview still serves that committed SHA; production remains `fd0f0be68e9434854ffb702928c2fadd92ced17d`. This local audit does not update or certify either deployed build.

Phase 2 found 1 high/6 moderate overall and 1 high/2 moderate in production, differing from the historical snapshot below. The new high was Zod 3.23.8, [GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5). `npm ls zod` and `npm explain zod` identified only the direct root requirement. Frontend/API/config/build searches found no imports, runtime calls or resolver integration using Zod. The installed `@hookform/resolvers` Zod adapter is an unimported separate entry point; that package's required peer is React Hook Form, not Zod.

Removed only the unused root Zod dependency with `npm uninstall zod --ignore-scripts --no-audit --no-fund`. npm updated its manifest/lockfile entries and removed one package. No other locked version changed, no override was added and no forced upgrade was used. Verified `npm ci --no-audit --no-fund`; `npm ls zod` is empty and `npm explain zod` reports no matching dependency (expected).

Fresh local full audit: **6 moderate, 0 high, 0 critical**. Fresh production audit: **2 moderate, 0 high, 0 critical**. `npm audit --omit=dev --audit-level=high` passes; ordinary full/production audits remain nonzero because moderate findings remain. Counts are affected package entries, not distinct CVEs.

Remaining moderate packages: build-only `@tailwindcss/typography`, `postcss-nested`, `postcss-selector-parser`, `tailwindcss` via GHSA-rj75-hqrm-r3gf; production `react-router`/`react-router-dom` via GHSA-wrjc-x8rr-h8h6 and GHSA-337j-9hxr-rhxg. Vite 7.3.7, Router/Router DOM 6.30.6, Tailwind 3.4.19 and typography 0.5.20 remain unchanged. The old seven-high braces chain is not reproduced by the fresh registry evaluation; do not claim those packages were upgraded or patched here.

Build and TypeScript pass locally; fresh browser/Python results are recorded in sibling Signal Daily `docs/PHASE_3_LOCAL_VERIFICATION.md`. GitHub's last exact-commit run remains runnerless/failed with a payment/spending annotation; current account clearance is unverified. Local passing checks do not substitute for a successful GitHub run. A new commit and protected preview require authorization; none were created in Phase 3.

## Historical release review — 23 October 2026

The inherited audit contained 32 affected package entries: 2 critical, 23 high and 7 moderate. Removed unused `@huggingface/transformers` and its ONNX/protobuf/tar/sharp dependency tree after confirming no source imports. Removed unused `lovable-tagger`. Applied `npm audit fix --ignore-scripts` without `--force`, retaining the existing major versions. `tailwindcss-animate` is now a development dependency because its sole import is the Tailwind build configuration; it has no application/API import.

After the compatible fixes: **12 full-tree findings: 0 critical, 7 high, 5 moderate**. Production dependency audit: **2 moderate, 0 high/critical**. These are affected-package counts, not distinct CVE counts.

Remaining high entries (`braces`, `chokidar`, `micromatch`, `fast-glob`, `globby`, `gh-pages`, `tailwindcss`) derive from [GHSA-vfj7-8cjw-p6xm](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm). No upstream patch is listed. The actual `fast-glob` call passes developer-supplied patterns into `micromatch.braces`; Tailwind patterns are fixed in `tailwind.config.ts`. The public deployment serves compiled static files and the unchanged portfolio-chat API; neither accepts glob patterns nor imports these tools. Do not build untrusted pull requests with secrets or treat this exposure analysis as an audit suppression. The high finding remains unresolved in the tooling tree.

Remaining build-only moderate entries (`postcss-selector-parser`, `postcss-nested`, `@tailwindcss/typography`) derive from [GHSA-rj75-hqrm-r3gf](https://github.com/advisories/GHSA-rj75-hqrm-r3gf). The maintained 6.x parser consumers need a coordinated major dependency migration to use the patched 7.x parser. Current inputs are repository CSS, not public request bodies.

Remaining production moderate entries (`react-router`, `react-router-dom`) derive from [navigation](https://github.com/remix-run/react-router/security/advisories/GHSA-wrjc-x8rr-h8h6) and [SSR hydration](https://github.com/advisories/GHSA-337j-9hxr-rhxg) advisories. The retained Router 6.30.6 portfolio is a client-rendered BrowserRouter application without SSR hydration/error deserialization. Newsletter links use fixed internal paths plus validated exported slugs; existing navigation uses repository data. No attacker-controlled redirect target or hydration payload was identified. Moving to Router 7 is a separate compatibility migration, not an automatic audit force fix.

Clean install, build, TypeScript and browser acceptance passed after remediation. Full package/advisory/version classification is published in the [Signal Daily dependency report](https://github.com/YellankiKaushik/AI-el-bolet-n/blob/main/docs/DEPENDENCY_REMEDIATION_REPORT.md). The GitHub runner is currently blocked by the owner's account billing/spending restriction; no setting, payment, repository visibility or runner infrastructure was changed to bypass it. Production is unchanged while that release verification gate is unresolved.
