# Signal Daily portfolio integration

## Current reader and publication

The portfolio header and footer link to the [independent Signal Daily site](https://yellankikaushik.github.io/AI-el-bolet-n/). New editions publish from the [Signal Daily repository](https://github.com/YellankiKaushik/AI-el-bolet-n) through its approved GitHub Pages workflow. The portfolio keeps the historical archive and edition routes for compatibility, and the latest-edition card at `/newsletter` reads the public independent summary on each visit. Its fallback continues linking directly to the independent reader even before the summary endpoint is promoted. Follow the [maintained architecture](../portfolio-docs/NEWSLETTER_ARCHITECTURE.md) for the current boundaries. The October export instructions below describe the previous integration.

## 31 December 2026 — latest-edition preview candidate

This change is scoped to the portfolio reader and footer navigation. It depends on the separate Signal Daily public summary introduced by [Signal Daily PR #7](https://github.com/YellankiKaushik/AI-el-bolet-n/pull/7); until that source is merged and separately promoted, the safe unavailable state and direct reader link remain useful. No real edition is inserted into the portfolio catalog.

Local verification used an isolated copy of 474 Git blobs matching the current main revision `1c7422d023b5eb105dd4bb064e8b52b9c8ff2c57`; the unrelated 37.6 MB public personal reel was omitted from this test copy only. Both Vite bases compiled, TypeScript, ESLint, 310 Node tests, approved assistant evidence, 24 assistant benchmark cases, 145 acceptance cases and both public artifact boundary scans passed. On both local preview bases, Chromium verified the fictional latest summary, null summary, invalid slug response, unavailable server, links, both themes, no horizontal overflow and no CSP violations at 1440 and 390px. No live publishing, subscriber form submission, or server-side account setting change occurred. The actual public response/CORS and complete media build remain release acceptance checks.

## Historical local preparation — 25 October 2026

See [maintained reader architecture](../portfolio-docs/NEWSLETTER_ARCHITECTURE.md) for exact file mapping and editorial/public data boundaries. Phase 3 removes unused Zod and adds archive/detail/missing-edition metadata via the existing SEO helper. Canonical host `https://kaaush.vercel.app/` is owner-selected and confirmed by Vercel's existing 307 redirect from `kaaushik.vercel.app`; no alias was changed. Full local audit now has 6 moderate findings and production audit 2 moderate, both with zero high/critical. See [current dependency evidence](DEPENDENCY_SECURITY.md).

These are **uncommitted local edits** over feature HEAD `7909c58e409bf316d57d2c2d17c85f6ea144979f`. The existing preview still serves that committed SHA; production remains `fd0f0be68e9434854ffb702928c2fadd92ced17d`. Phase 2's 60 effective checks apply to that old preview; fresh local Phase 3 checks are recorded separately in Signal Daily `docs/PHASE_3_LOCAL_VERIFICATION.md`. The catalog remains empty, signup disabled, and no real edition, provider draft or email was published. GitHub release verification remains unresolved. No commit, push, merge or deployment occurred.

## Historical integration and release preparation — 23 October 2026

23 October 2026. Feature branch only; production aliases are unchanged.

The existing Vite/React/TypeScript portfolio retains all routes and homepage sections. `SignalDaily.tsx` adds the homepage section, `/newsletter` and `/newsletter/:slug`. `src/data/newsletters.json` is deliberately empty until an edition has been reviewed, approved, published locally and explicitly exported. No database, private draft, API token or subscriber list belongs in this repository.

In the private Signal Daily checkout run `python tools/publish_portfolio.py --database PRIVATE_DATABASE --issue ID --version VERSION --output PORTFOLIO/src/data/newsletters.json`. Review that JSON diff, commit on a feature branch and validate a Vercel preview before merging. Duplicate exports are no-ops; stale/conflicting versions are rejected. Never copy the whole editor database or API response.

Vercel builds use root `/`; local Vite uses the existing `/KAUSHIK/` base. Existing rewrites support direct newsletter routes. No rewrite or API behavior was changed.

Subscriptions remain disabled unless `VITE_BUTTONDOWN_USERNAME` identifies the owner's actual newsletter. That username is public, not a credential. The standard hosted Buttondown signup form handles confirmation/unsubscribe without a second subscriber database. Never put `BUTTONDOWN_API_KEY` into any `VITE_` variable. Preview tests intercept the fictional signup URL; no real mail is sent.

Validation: production build and `tsc --noEmit -p tsconfig.app.json` pass. The repository had no existing test script. Twelve actual local Chromium scenarios tested original section IDs, archive/search/topic/edition/private-route behavior, 390px layout, scoped Axe A/AA, mocked signup and the separate private editor's topic UI. Two existing type errors were repaired with optional property typing without changing data or rendered content. Build warnings about the old Browserslist database and a >500KB bundle remain.

Release preparation removed unused Transformers/tagger dependencies and applied compatible security updates. The full audit now reports 12 findings (7 high, 5 moderate, 0 critical); production dependencies report 2 moderate and 0 high/critical. Remaining high entries derive from an unpatched build-only brace parser with repository-controlled patterns. They remain visible and are not claimed fixed. See [dependency review](DEPENDENCY_SECURITY.md). The workflow now rejects high/critical production dependency advisories in addition to build/TypeScript checks.

Full engineering reports live in [Signal Daily](https://github.com/YellankiKaushik/AI-el-bolet-n/blob/main/docs/PORTFOLIO_RELEASE_READINESS.md). Production promotion remains gated on release verification; GitHub currently reports an account billing/spending restriction before starting its runner. Local and Vercel checks do not convert this into a passing GitHub result. A reader-only release may have an empty catalog; each real edition still requires human approval. Email delivery requires a connected provider, authorized mailbox test and explicit delivery approval.
