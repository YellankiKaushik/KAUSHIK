# KAUSHIK preservation documentation

Start with [AI_HANDOFF.md](AI_HANDOFF.md), after [repository instructions](../../AGENTS.md). This is the navigation hub for the preservation snapshot and future maintenance framework, not a replacement for [canonical content ownership](../README.md) or [established design guidance](../../docs/portfolio-design/README.md).

Audited source baseline: `cb5080817da27a7c57cf4b8d17e377f5c893c52a` (main, 2026-12-19 IST). A new checkout must establish its own SHA and working-tree state. Source observations are bounded to that baseline; owner-approved future changes are possible. Production revision/configuration and comprehensive rendered acceptance remain unverified.

## Orientation and audit history

| Document | Purpose |
|---|---|
| [Phase 1 discovery](PHASE_01_CODEBASE_DISCOVERY.md) | Source inventory, routes, documentation conflicts, original baseline and metrics |
| [Phase 2 audit](PHASE_02_VISUAL_EDITORIAL_AUDIT.md) | Visual/editorial coverage and measured limitations |
| [Phase 3 audit](PHASE_03_ENGINEERING_AUDIT.md) | Engineering coverage, tests and historical reconciliation |
| [Phase 4 audit](PHASE_04_AI_HANDOFF_AUDIT.md) | Framework verification, dry runs and integration |
| [Phase 5 final audit](PHASE_05_FINAL_PRESERVATION_AUDIT.md) | Final verification, outstanding limitations and exact owner-review publication manifest |
| [Visual baseline](VISUAL_BASELINE.md) | Actual observations, missing evidence, reproducible QA |

## Visual and editorial preservation

| Document | Use when |
|---|---|
| [Design identity](DESIGN_IDENTITY.md) | Changing appearance, surfaces, accent or effects |
| [Typography and layout](TYPOGRAPHY_AND_LAYOUT.md) | Font, hierarchy, geometry, responsive layout |
| [Component and motion patterns](COMPONENT_AND_MOTION_PATTERNS.md) | UI reuse, route/section composition and interaction/motion |
| [Writing and content standards](WRITING_AND_CONTENT_STANDARDS.md) | Editing approved professional or editorial records |

## Engineering and verification

| Document | Use when |
|---|---|
| [Feature catalog](FEATURE_CATALOG.md) | Locating feature owners and contracts |
| [Technical architecture](TECHNICAL_ARCHITECTURE.md) | Modules, runtime, routing, assistant and dependencies |
| [Data and content flows](DATA_AND_CONTENT_FLOWS.md) | Canonical records, projections, evidence, identities |
| [Security and privacy architecture](SECURITY_AND_PRIVACY_ARCHITECTURE.md) | Trust boundaries, API, consent and CSP |
| [Accessibility and behavior contracts](ACCESSIBILITY_AND_BEHAVIOR_CONTRACTS.md) | Focus, keyboard/touch, theme, motion and storage |
| [CI deployment and Git workflows](CI_DEPLOYMENT_AND_GIT_WORKFLOWS.md) | Commands, CI, hosting and release evidence |
| [Verification and regression framework](VERIFICATION_AND_REGRESSION_FRAMEWORK.md) | Selecting and reporting tests |
| [Contact form setup](CONTACT_FORM_SETUP.md) | Two-stage contact, server-only delivery, abuse controls, local review and Pages fallback |

## Future-session governance

| Document | Use |
|---|---|
| [README.md](README.md) | This index |
| [AI handoff](AI_HANDOFF.md) | First preservation reading, task routing and quick-start |
| [Documentation authority](DOCUMENTATION_AUTHORITY.md) | Resolve differences by domain and owner |
| [Future development playbook](FUTURE_DEVELOPMENT_PLAYBOOK.md) | End-to-end scoped changes and release review |
| [Portfolio research and integration framework](PORTFOLIO_RESEARCH_FRAMEWORK.md) | Content intake, project and event research, evidence review, execution modes, and handoff |
| [Content update playbook](CONTENT_UPDATE_PLAYBOOK.md) | Canonical record and approved website and assistant projection procedures |
| [Preservation and maintenance rules](PRESERVATION_AND_MAINTENANCE_RULES.md) | Guardrails, versioning and persistent verification debt |
| [AI task templates](AI_TASK_TEMPLATES.md) | Copy-ready future requests |

Read the handoff and authority rules first; choose task-specific references, then inspect actual owning code and relevant canonical records. Read all affected contracts for broad changes, not all historical reports on every small task. Earlier reports and [changelog](../../DEVELOPMENT_CHANGELOG.md) describe dated states, not necessarily current behavior. Test results are dated; do not equate assertions, screenshots or CI with current live acceptance. See the [debt register](PRESERVATION_AND_MAINTENANCE_RULES.md#verification-debt-register) before any release review. No assumption of automatic repository access or persistent assistant memory; provide authorized repository access in each session.
