# Future development playbook

Baseline reference: `cb5080817da27a7c57cf4b8d17e377f5c893c52a`. Apply to authorized future development, not permission for changes today. Start with [handoff](AI_HANDOFF.md) and [authority](DOCUMENTATION_AUTHORITY.md).

## Twelve-step workflow

| Step | Procedure / acceptance |
|---|---|
| 1. Baseline | Confirm repository identity, HEAD, branch/tracking, staged/unstaged/untracked, cached vs remote. Inspect owner changes before edits; avoid reset/stash/clean. Record applicable instruction files. |
| 2. Task intake | Identify requested result, affected facts/behavior, design, security/privacy, excluded scope and owner approval. Ask only for missing facts or authorization preventing safe work. |
| 3. Read | Use handoff routing and existing project skill/guides. Read owning canonical record for content; inspect actual code and tests. Mark historical and unresolved conflicts. |
| 4. Dependencies | Trace imports, route/slug/anchor, props/state, storage, style tokens, data projections, assistant evidence, analytics, SEO, tests and deployment base. Use [features](FEATURE_CATALOG.md), [architecture](TECHNICAL_ARCHITECTURE.md), [data flows](DATA_AND_CONTENT_FLOWS.md). |
| 5. Scope | Classify routine/significant/identity; propose smallest reliable diff and checks. Clarify broader scope before changing identity/security/architecture. Do not bundle unrelated cleanup. |
| 6. Implement | Reuse existing components, type roles, semantic tokens, public data, hooks, accessibility and reduced motion. Follow [content workflow](CONTENT_UPDATE_PLAYBOOK.md). Do not add dependencies or alternate architecture without justified authorized need. |
| 7. Validate | Read [regression matrix](VERIFICATION_AND_REGRESSION_FRAMEWORK.md) and [command reference](CI_DEPLOYMENT_AND_GIT_WORKFLOWS.md); run targeted regression, both builds, type/lint for UI, canonical/assistant checks for facts, relevant browser acceptance. Record actual environment/results. Isolate outputs and mocks; avoid new installs/mutating commands unless authorized. |
| 8. Docs | Update only affected owners and contracts; preserve dated audits, record new verification and decision evidence using [maintenance](PRESERVATION_AND_MAINTENANCE_RULES.md). |
| 9. Review | Inspect staged/unstaged/untracked diff versus baseline, link/slug validity, privacy/permissions, no unintended layout or behavior changes. Review evidence output/fingerprint changes rather than blind acceptance. Review public bundle boundary and [security](SECURITY_AND_PRIVACY_ARCHITECTURE.md). |
| 10. Owner approval | Present proposed change, scope, validation and limitations. Explicitly request authorization before commit, push, merge or deploy; approval to edit isn't approval to publish. Never include unrelated owner edits. |
| 11. Verify release | Only after authorization, follow existing Git/CI workflow. Establish reviewed commit, CI run for exact commit, deployment target, host revision and effective production behavior separately. Do not send live paid requests, subscriber forms or analytics events for test. |
| 12. Handoff | Record request/scope, baseline and final SHA/status, changed files, decisions and approvals, actual tests with dates/environment, observed vs inferred, doc updates, unresolved findings, publication status/next steps. |

## Change classification and preservation

Routine: typo with verified source, approved record within existing structure, localized bug/link fix. Trace consumer impact and validate affected surfaces; no redesign. Significant: new route/interaction, retrieval/persistence change, deployment integration; explicitly scope dependencies and more extensive regression. Identity or architecture: replacement typeface, hero, palette, major navigation/hierarchy, Comet/MiniMe removal, assistant or security/hosting boundary; require explicit owner approval. Approved intentional redesign is possible; document new decision/snapshot and regression.

Use [design](DESIGN_IDENTITY.md), [typography](TYPOGRAPHY_AND_LAYOUT.md), [component/motion](COMPONENT_AND_MOTION_PATTERNS.md) and [accessibility](ACCESSIBILITY_AND_BEHAVIOR_CONTRACTS.md). New pages should reuse shared layout, SEO, routes, semantic controls, mobile and focus behavior. Performance fixes need measured reproducible baselines; no feature deletion by default. Protect facts, permissions, assistant constraints, privacy/consent and secure defaults.

## Release/recovery checklist

Use [CI deployment workflows](CI_DEPLOYMENT_AND_GIT_WORKFLOWS.md), [GitHub Pages workflow](../../.github/workflows/deploy.yml), [validation workflow](../../.github/workflows/newsletter-check.yml) and [Vercel config](../../vercel.json). Main host and manual Pages backup differ. Confirm source revision and clean reviewed scope, validate both bases, inspect release evidence and outstanding [debt](PRESERVATION_AND_MAINTENANCE_RULES.md#verification-debt-register). Keep private files/local credentials out; review approved public docs/media. Present exact candidate and tests. After approval only, stage reviewed explicit paths, inspect staged diff, commit and separately obtain push/deploy approval; do not stage all. Confirm CI/hosting independently. No branch/policy change by default. If release fails, stop, identify revision and failure, inspect existing recovery evidence; propose owner-authorized rollback/revert based on available host/Git controls, never destructive reset or assumed rollback capability.

## Handoff record template

- Objective / authorized scope / explicit exclusions:
- Repository identity, starting branch and SHA, initial/final status:
- Owner instructions, documents and source actually read:
- Decision, changed paths, preserved behavior and dependencies:
- Evidence labels (source/config/test/browser/live/historical/unverified):
- Commands actually run, environment/date, result and outputs:
- Canonical and preservation documents updated:
- Risks, outstanding debt, follow-up owner decision:
- Publication approval reference (if any), commit/push/CI/deployed SHA independently:
