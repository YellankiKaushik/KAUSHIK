# Preservation and maintenance rules

Reference snapshot `cb5080817da27a7c57cf4b8d17e377f5c893c52a`. These are preservation defaults, not permanent technical prohibitions. Use [authority](DOCUMENTATION_AUTHORITY.md) and [playbook](FUTURE_DEVELOPMENT_PLAYBOOK.md).

## Design and feature guardrails

| Contract | Maintain unless owner explicitly authorizes changed scope |
|---|---|
| Visual/UI | Black/amber, semantic light/dark surfaces, original typography and composition; rounded 9:16 portrait/reel (not circular); reuse [SectionHeading](../../src/components/SectionHeading.tsx), existing cards, layout, links and controls. [Identity](DESIGN_IDENTITY.md), [type/layout](TYPOGRAPHY_AND_LAYOUT.md), [components](COMPONENT_AND_MOTION_PATTERNS.md). |
| New pages/sections | Follow existing [App](../../src/App.tsx), route chunks, header/footer, stable anchor identity, both hosting bases, metadata/sitemap and focus; don't add a competing visual language. |
| Motion and accessibility | Preserve theme `kaushik:appearance`, independent Comet `kaushik:comet-paused:v1` and MiniMe `kaushik:minime-motion` per [behavior contracts](ACCESSIBILITY_AND_BEHAVIOR_CONTRACTS.md); respect reduced motion, keyboard/touch, cleanup, scroll and overlays; no visual removal as a performance shortcut. |
| Content and evidence | Canonical approved records first, manual public projection, exact evidence approvals and fingerprint, first-person qualified claims; stable slugs, attribution, media permission, no private content. [Writing](WRITING_AND_CONTENT_STANDARDS.md), [data](DATA_AND_CONTENT_FLOWS.md). |
| Assistant | Preserve browser-local deterministic retrieval, evidence IDs/citations, abstention/restriction, API compatibility and no provider spend by default; optional path not authorization. [Architecture](TECHNICAL_ARCHITECTURE.md), [security](SECURITY_AND_PRIVACY_ARCHITECTURE.md). |
| Security and privacy | Preserve enforcing CSP config, request/rate/budget limits (not assumed distributed), consent and sanitization, no analytics activation without explicit review; no secrets or private intake. |
| Performance/build/release | Measure reproducibly, avoid unrelated modernization and new deps, preserve Vercel root and Pages backup behavior, test both bases. No commit, push, merge or deploy without explicit owner approval. [CI](CI_DEPLOYMENT_AND_GIT_WORKFLOWS.md). |

## Classification and authorization

A routine maintenance request (approved fact, link, localized bug) permits only the specified scope. Significant changes (route, persistence, new interaction, assistant retrieval, deployment integration) require dependency analysis and expanded regression; clarify scope when ambiguous. Identity/architecture changes (typeface, palette, hero, section hierarchy, replacement of motion/assistant, major security/hosting boundary) require explicit approval of scope and deliberate change to contracts. Owner may authorize intentional redesign; record previous/new choices and validation, not silently treat changed code as authorization. Publication approval always independent.

## Versioning, decision records and documentation drift

- Record audited SHA, date/timezone, working-tree modifications, environment, actual test/browser/production evidence, last known published SHA if verified, and pending checks. Preserve dated audits as dated snapshots. Do not retroactively report new source as old.
- For meaningful changes: current source → previous reference → observed behavior → affected documents. Compare Git history, determine intent and approval; verify affected consumers; update only evidence-backed owners and contracts. Keep unresolved conflicts with both sources. Do not duplicate facts or whole implementations.
- Documentation impact: token/font/layout → identity/type/component and visual baseline; new feature → catalog/architecture/behavior/regression; public fact → canonical owner/index, public projection/evidence; route → structure/catalog/architecture/sitemap and QA; security → threat model/security, tests; CI/base → CI/release and verification. Update historic audit only to correct demonstrable error with explicit correction log.
- Check local links and source names, test commands, cross-document claims and baseline drift on substantive releases; use dates and evidence labels. Owner reviews publication and unresolved debt.
- Lightweight decision record (add to appropriate existing changelog/guide if authorized; not an independent competing history): ID [unique], date [IST], context, previous behavior, approved decision/reason, affected paths, source SHA, trade-offs, actual validation and gaps, owner approval reference if available. Unknown approval remains unknown; consult Git and existing [changelog](../../DEVELOPMENT_CHANGELOG.md) first.
- No mass rewrite of unchanged documents. A future snapshot can supersede the earlier guidance only with scope and evidence; retain traceability.

## Verification debt register

All entries OPEN unless independently reverified; Phase 4 documentation does not close these. Evidence: [Phase 1](PHASE_01_CODEBASE_DISCOVERY.md), [Phase 2 visual evidence](VISUAL_BASELINE.md), [Phase 3 regression](VERIFICATION_AND_REGRESSION_FRAMEWORK.md), [security](SECURITY_AND_PRIVACY_ARCHITECTURE.md). Phase 5 acceptance may record limitation instead of executing unsafe/unavailable checks. No fixes in preservation.

| ID / finding (origin) | Evidence and impact | Safe procedure / special access | Closure criteria / recommended phase |
|---|---|---|---|
| VD01 local rendered browser (P2) | Vite started; local Chrome crashpad/CDP denied; no source-render parity | authorized installed isolated browser/preview both bases, no private env; tooling permission if missing | real local route observations with SHA/env; P5 or authorized QA |
| VD02 durable screenshots (P2) | transient live screenshot/DOM only; none durable | capture compressed approved route/theme/viewport shots in evidence dir; no private data; capture support needed | dated manifest with existing files and scope; P5 |
| VD03 keyboard (P2/3) | source/DOM semantics not manual focus acceptance | tab/shift-tab/Enter/Space/Escape, skip, modal/tour/focus restoration and rail; isolated local browser | recorded routes and pass/fail, manual and axe limits; P5 |
| VD04 touch (P2/3) | narrow width not actual coarse pointer | mobile/touch emulation and preferably device; menu, filters, carousel, overlays | actual touch conditions/results; P5 |
| VD05 reduced motion (P2/3) | source/unit/simulated only for relevant effects | OS/media feature and browser; hero, scroll, Comet/MiniMe/tour/carousel | rendered independent controls and reduced-motion observations; P5 |
| VD06 zoom (P2) | 125/200% untested | actual zoom, long titles, controls/focus/scroll clipping, short height | record both zoom levels, themes and failures; P5 |
| VD07 narrow header (P2) | live 360x640 dark scrollWidth/right edge366 vs innerWidth360, client345; ~6px overflow relative viewport; no local reproduction | measure actual current source and production separately, 320/360/390/zoom, utility controls; no fix absent separate scope | reproducible measurements + owner-reviewed issue disposition; P5 verification, fix later |
| VD08 motion and overlay lifecycle (P2/3) | observed trails/controls, no visual lifecycle proof; simulation tests dated | browser motion controls, independent pause/reload storage, hidden/resize/cleanup, tour and assistant overlays/focus | repeatable results without leaks/obstruction; P5 |
| VD09 deployed SHA (P1–3) | cached origin equals local; host exact SHA unknown | authorized Vercel deployment metadata read-only | exact deployment/revision and alias verified; P5, owner access |
| VD10 production/source parity (P1–3) | representative live observations not parity | compare exact SHA, build/base, reviewed nonsecret settings and local render | same revision/config proven or difference documented; P5 owner/host access |
| VD11 live headers (P1/3) | Vercel enforcing CSP configured, live effective headers not checked | normal read-only HTTP GET/HEAD of known pages/assets, compare expected headers, cache/redirect; no probing | dated actual response headers and discrepancy log; P5 |
| VD12 production env (P1–3) | flags in source/config don't prove hosted values | owner verifies nonsecret enablement states/preview vs production; do not retrieve secret values | approved state and SHA recorded, sensitive values omitted; P5 owner access |
| VD13 analytics compatibility (P1–3) | gate code and synthetic tests, no live activation verification | preserve off/consent, synthetic intercepted tag/fixture, owner review of nonsecret config and enhanced measurement; no real event | disabled/enabled reviewed state and consent/privacy checks; P5/authorized QA |
| VD14 dependency advisory freshness (P1/3) | historical audit/lock, current advisory database not queried P3/4 | authorized registry read-only audit, no install or audit fix | dated audit output, risks reviewed; P5 |
| VD15 font delivery/contrast (P2) | computed stack not loaded font proof, no complete contrast audit | isolated local browser font readiness/network + theme/long text/contrast, approved local assets | recorded loaded families, geometry and accessibility results; P5 |
| VD16 full regression/build/API packaging (P3) | 255 tests and assistant checks dated, browser/type/lint/build/network packaged smoke not freshly run P3/4 | exact [CI commands](CI_DEPLOYMENT_AND_GIT_WORKFLOWS.md), isolated outputs and synthetic providers, owner approval for network | dated actual results, both bases, scoped smoke; P5 |

Review register on every release; status changes require new dated evidence, owner disposition and remaining limits. Preserve historical finding even if a later check closes it.
