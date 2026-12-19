# KAUSHIK — Technical architecture

Baseline main `cb5080817da27a7c57cf4b8d17e377f5c893c52a`. Source and configuration snapshot; no new execution evidence. Design and facts remain owned by [Phase 2](COMPONENT_AND_MOTION_PATTERNS.md) and [canonical records](../README.md). See [feature catalog](FEATURE_CATALOG.md), [data flows](DATA_AND_CONTENT_FLOWS.md), [security](SECURITY_AND_PRIVACY_ARCHITECTURE.md), [CI](CI_DEPLOYMENT_AND_GIT_WORKFLOWS.md).

## Local contact-form extension (2026-12-19)

The authorized working-tree addition at HEAD `0e0e0d848c5db986f5c5c132aa1b3af7e3840ba1` adds [ContactForm](../../src/components/ContactForm.tsx) to full [GetInTouchSection](../../src/components/GetInTouchSection.tsx) only. Shared [validation](../../src/utils/contactValidation.ts) runs in browser and [contact API](../../api/contact.ts); browser → same-origin POST → server validation/rate limiter → Resend HTTPS API → minimal result. No assistant or analytics dependency; no new package. Existing Vercel filesystem API routing and CSP apply; static Pages build has email-only fallback. See [contact setup](CONTACT_FORM_SETUP.md) for environment gates, local review and unverified deployment/delivery boundaries.

## Stack and dependency boundaries

| Technology | Actual use / version | Evidence and maintenance contract |
|---|---|---|
| React/React DOM | locked 18.3.1; createRoot client SPA, props/local hooks/context; no SSR hydration in production | [main](../../src/main.tsx), [App](../../src/App.tsx); React DOM server used in test, not production architecture |
| React Router DOM | exact 7.18.7; BrowserRouter, Routes, Link/location/params/search params | App, ScrollToTop/Navigation, detail pages; maintain both base paths |
| TypeScript | locked 5.6.3 (manifest ^5.5.3), bundler module resolution, isolated modules/noEmit, ES2020/DOM app includes src/api, ES2022/ES2023 node strict for Vite | [tsconfig.app](../../tsconfig.app.json), [tsconfig.node](../../tsconfig.node.json), [root](../../tsconfig.json); app strict false, not a new migration |
| Vite/SWC | Vite locked 7.3.7, plugin-react-swc locked 3.11.0; build time alias @ → src, JSON/assets, dynamic imports, output licenses | [vite.config](../../vite.config.ts); root only preview CSP; no server-side CMS |
| Tailwind/PostCSS | locked 3.4.19 / Tailwind animate plugin, semantic token map in [tailwind](../../tailwind.config.ts), global and scoped CSS, Autoprefixer | CSS remains primary authored UI; local WOFF2 assets and licensed icons |
| Framer Motion | locked 12.7.4; SkillsSection and CertificationsSection use motion components, in-view and reduced-motion behavior | no global animation engine substitution |
| Lucide/Heroicons | locked .462.0/2.2.0, component icons | retain accessible text/icon labels and license notices |
| Radix, Sonner, class utilities | toast/tooltip/slot primitives, toaster and sonner mount, class-variance-authority, clsx, tailwind-merge | [ui](../../src/components/ui/), [utils](../../src/lib/utils.ts); do not infer all manifest Radix packages are used |
| Testing | Node native test/assert, Vite SSR load with env disabled, React static rendering, Chrome/Playwright 1.56.1 and axe 4.10.2 installed separately by CI, Vercel 54.4.1 packaging smoke | [tests](../../tests/), [workflow](../../.github/workflows/newsletter-check.yml); not runtime dependencies |
| Other manifest packages | Query, next-themes, embla, forms, charts, etc. retained in lock; no implication of an active data-fetching/react-query store, next-themes or embla carousel | [manifest](../../package.json), [lock](../../package-lock.json) v3; keep npm lock consistent, bun.lockb historical retained, avoid opportunistic removals |

## Runtime and module relationship

```mermaid
flowchart TD
  HTML["index.html boot: appearance / Pages path"] --> MAIN["main.tsx initializeAnalytics + React root"]
  MAIN --> TP["ThemeProvider"]
  TP --> APP["App"]
  APP --> HOOKS["useCometMotion / useMiniMeTracking"]
  HOOKS --> FX["Canvas / pointer sprite"]
  APP --> ROUTER["BrowserRouter BASE_URL"]
  ROUTER --> TOUR["PortfolioTour"]
  TOUR --> NAV["Navigation"]
  TOUR --> PAGES["PortfolioPages / Routes / ScrollToTop"]
  TOUR --> MEASURE["SiteMeasurements"]
  TOUR --> CHAT["PortfolioChatbot"]
  PAGES --> CONTENT["Public typed catalogs + JSON / media"]
  PAGES --> FOOTER["SiteFooter"]
  CHAT --> ENGINE["Lazy deterministic engine"]
  ENGINE --> EVIDENCE["Public evidence / retrieval"]
  API["Explicit serverless API clients"] --> ENGINE
```

HTML boot sets appearance and native scheme before React, restores Pages fallback path (public/404.html redirects by encoding path; index decodes with history.replaceState). main initializes analytics before mount (no collection without gate); ThemeProvider supplies appearance state, storage synchronization and meta theme-color; App owns independent motion hooks, global canvas, load-deferred MiniMe, toast roots. BrowserRouter uses import.meta.env.BASE_URL. PortfolioTour render prop shares previews/menu state and replay callback; real route remains mounted during preview. Shared footer and assistant survive regular navigation. No application database, authentication, queue or global reducer is established.

[App.tsx](../../src/App.tsx) maps /, /projects, /project/:slug, /events, /event/:slug, /experience, /experience/:slug, /experience/challenge-participation, /challenges/:slug, /writing, /newsletter, /newsletter/:slug and wildcard. [Phase2 route matrix](COMPONENT_AND_MOTION_PATTERNS.md) names renderer and source, [feature catalog](FEATURE_CATALOG.md) adds runtime contracts. Lazy routes deferred via `loadRoute`; eager Index/NotFound. `RoutePrefetch` listens pointerover/focusin/touchstart, validates origin and base; `prefetchRoute` matches known route family, skips Save-Data and 2g, caches promises, only two simultaneous speculative loads; failed import deletes cached promise. Actual route loads are not bounded by speculative cap. React.lazy catches failed load, returns RouteUnavailable with reload/home; Suspense status during load. No generic guaranteed catch for arbitrary render errors. Case narratives have their own loaders; content lookup missing slug displays fallback. See [routeChunks](../../src/routeChunks.ts), [projectCaseStudies](../../src/data/projectCaseStudies.ts).

```mermaid
flowchart LR
  Action["Link / hash / POP"] --> Router["BrowserRouter"]
  Router --> Chunk["loadRoute or eager route"]
  Chunk --> Render["page + data or fallback"]
  Render --> Focus["ScrollToTop / ReadingChapters"]
  Focus --> Nav["active anchor and rail"]
  Render --> SEO["usePageSeo / setPageSeo"]
```

[ScrollToTop](../../src/components/ScrollToTop.tsx) owns legacy hash replace and location change effects, ref map for archives, session event return; anchorScroll performs cancellable same-page navigation, header offset, direct history/reduced instant. Navigation measures active capsule with ResizeObserver and updates section from scroll; ScrollIndex progress corresponds to actual section scroll positions. Tour uses temporary route location with actual route hidden, PageSeoEnabled context false for hook-based SEO. Direct setPageSeo callers in SignalDaily, EventDetail, EventsArchive, ExperienceDetail/Overview and ChallengeDetail/Overview may bypass this guard: regression debt, not a claim of proven bug. [seo](../../src/utils/seo.ts) updates title/description/OG/Twitter/canonical, noindex with canonicalPath null, resets on valid page; sitemap/robots are curated static files, not automatically generated from router; primary canonical domain even on backup path.

### Module boundaries

| Layer | Owner and inputs | Outputs / dependent modules |
|---|---|---|
| App routing/shell | App, routeChunks, Navigation, ScrollToTop | router context, common shell, route/anchor state |
| Appearance | theme.ts, ThemeProvider, ThemeSelector, HTML boot | binary data-theme, theme-color; consumed by global/scoped CSS |
| Interaction | useCometMotion/useMiniMeTracking, HeroIntro/useViewportPlayback, ScrollIndex, CertificationsSection, PortfolioTour | independent state/hooks, CSS/DOM/RAF; refer [behavior contracts](ACCESSIBILITY_AND_BEHAVIOR_CONTRACTS.md) |
| Public catalogs | src/data typed registries and JSON, curated featured selections | components, pages and portfolioKnowledge; not arbitrary Markdown loader |
| Media | [ProjectMedia](../../src/components/ProjectMedia.tsx), [ProjectScreenshotFigure](../../src/components/ProjectScreenshotFigure.tsx), [projectMedia](../../src/utils/projectMedia.ts), [eventMedia](../../src/utils/eventMedia.ts), HeroMedia | local approved path + BASE_URL, intrinsic ratio, alt, lazy/async loads, fallback/omission; local import fingerprinted by build; public reel/project screenshots copied static |
| Evidence | portfolioKnowledge, assistantEvidence/Policy, generated excerpts, retrieval, engine | structured evidence IDs, public routes and text; lazy browser module / server shared engine |
| Telemetry | analytics/policy, SiteMeasurements/useSearchMeasurement | consent-scoped sanitized events only; no text from messages |
| Server | api/portfolio-chat.ts, src/server limits/admission/evidence | explicit compatibility endpoint; default local deterministic response; no browser dependency |
| Operations | package + lock + tsconfigs + ESLint, vite, vercel, workflows, public SEO | local/build/validation and approved deployment boundaries |

## Portfolio Assistant engineering — active local path

```mermaid
flowchart TD
  Q["Visitor prompt / starter"] --> UI["PortfolioChatbot: trim, bound, context refs"]
  UI --> ENG["getPortfolioAnswer"]
  ENG --> Guard["Disclosure / unsupported premise guards"]
  Guard --> Entity["Alias + intent + conversation resolution"]
  Guard --> Abstain["Refusal / fallback"]
  Entity --> Rank["Field + lexical ranking / curated collection"]
  Rank --> Compose["Deterministic composition + citations"]
  Compose --> UI2["Plain text and public source links"]
  Data["Public typed catalogs + reviewed excerpts"] --> Rank
```

[PortfolioChatbot](../../src/components/PortfolioChatbot.tsx) loads engine on open/submission; form textarea maxLength1000; prompt trimmed and capped, starters feed same path. Local AbortController suppresses stale async import result (not network cancellation); on reset/close/navigation pending work is aborted; transcript limited to 25 messages in current tab, no localStorage; contextId/priorId refs support comparisons/follow-up. On import failure show reload guidance. `getPortfolioAnswer` from [engine](../../src/utils/portfolioChatbotEngine.ts) returns ChatbotAnswer category/content/optional context and priorContext/evidence IDs. UI renders text and application-generated internal citation links (external URLs in answer text are not auto-linked) with base-aware routes, public sources list, no raw provider HTML. Prompt text never sent to external inference, logs or analytics.

### Normalization, recognition and retrieval

- [portfolioKnowledgeRetrieval](../../src/utils/portfolioKnowledgeRetrieval.ts) `normalizeRetrievalText`: NFKD lowercase, remove marks, punctuation folded to spaces, limited term normalization. Alias index ranks titles/slugs 4, explicit aliases 3, yearless event/challenge alias one lower; longest overlapping match suppresses contained alias, preferred kind inference, supports related/compare mixed kind. No match: one edit/transposition for single words 6–24 chars, max24 candidate words; ambiguous unrelated editions prompt clarification; explicit named entities outrank context. `resolveQuestionEntities` allows at most four entities, current+previous IDs for comparison and pronoun/narrow follow-up, not free-form chat history.
- `words` removes stopwords, expands fixed synonyms (e.g. UI/interface), normalizes limited stems; lazy lexical inverted postings over approved records, field weight 2 for label/title vs 1 body, IDF length-adjusted score. No embeddings/vector DB/LLM. `siteEvidence` site scope score ≥5 and ≥2 matching words; `searchPublishedEvidence` query ≥2 terms, score≥7 and ≥2 matches incl distinctive term (frequency ≤max(3,9% corpus)), unique entity max3, direction/domain guards. `selectDetail` combines weighted field match, capped lexical contribution, project field priority (architecture/workflow/validation/etc), threshold≥2; max2 non-project, up to4 detailed non-comparison project; explicit architecture chooses architecture ID. Named project/tool/maturity inference uses actual taxonomy/technologies and evidence; unknown technologies not invented.
- Engine guards length/empty first, explicit disclosure precedence over architecture, legitimate discussion of security design separate from request for actual values; refusal for restricted/nonpublic intent, unverified adoption/quantitative outcome handled as lack of evidence, not fabricated. Splits up to three clauses when safe, handles site/newsletter/education/writing, resolved entities/relations/comparisons, passage search/tool/topic, collection/role categories and fallback. `answerCitations` resolves evidence IDs to approved route/labels; citations may also appear in deterministic text. Keep IDs, date precision/attribution/outcome type and narrow context; avoid broad lexical answer to out-of-scope question. No guarantee of perfect intent classification.
- [assistantEvidence](../../src/data/assistantEvidence.ts) creates typed public approved entities and collections from public knowledge, summaries and generated excerpts; `findApprovedEvidence`, `isPublicEvidence`, `findAssistantEntity` enforce lookup; exact approved records and stable chapter/route links. [Data guide](DATA_AND_CONTENT_FLOWS.md) covers generation, fingerprint, explicit Markdown approvals. Runtime numbers 854 entity +57 collection passages (911 total) and 533 generated narrative passages were measured Phase1, not newly executed.

### Compatibility API and optional provider

[API](../../api/portfolio-chat.ts) explicit POST clients only; same engine computes trusted result, ignores legacy proposed category/answer for decision. Default export `createPortfolioChatHandler()` receives NO shared store, so provider admission is impossible regardless of key/flag. Injected test/extension handler can authorize only with valid trusted client address, non-null store, valid server config including PORTFOLIO_PAID_AI=on, allowed category in [policy](../../src/utils/portfolioChatPolicy.mjs), approved canonical record, local slot and shared reservation (300ms, atomic20/min); recheck config before dispatch. Provider receives only canonical {id,excerpt}, returns strict evidenceIds single exact ID; no provider-authored text displayed. API returns already-computed answer/category/context with source openrouter or local_fallback. Timeout, bad JSON, selection, denied store, missing identity, limit or config all preserve trusted fallback (invalid requests rejected before answer). No approved shared adapter exists; adding one, spending/retention and deployment changes need owner approval. See [security](SECURITY_AND_PRIVACY_ARCHITECTURE.md) for exact limits.

## Invariants and unresolved behavior

Keep owner-approved identity/media/projections, stable route and chapter IDs, base-correct links, separate preferences, semantic controls, deterministic evidence and no external inference in browser. No rewrite of working system without authority. No distributed service or live parity claimed. Config/SSR tests are not production enforcement, and actual browser font loading, 360px overflow, accessibility/manual motion, deployment SHA remain open. See [verification framework](VERIFICATION_AND_REGRESSION_FRAMEWORK.md).
