# KAUSHIK AI handoff

Repository: YellankiKaushik/KAUSHIK; public URL https://kaaush.vercel.app/. Source snapshot `cb5080817da27a7c57cf4b8d17e377f5c893c52a`; never assume current HEAD, remote or deployment match it.

## Quick start (every new session)

1. Confirm authorized access and repo identity; run `git rev-parse --show-toplevel`, `git status --short --branch`, `git rev-parse HEAD`, `git diff --name-only`, `git ls-files`. Check staged and untracked work; sanitize remote URLs. Never reset/stash/clean or overwrite unrelated changes.
2. Read [AGENTS.md](../../AGENTS.md), applicable nested instructions, [this handoff](AI_HANDOFF.md), and [authority rules](DOCUMENTATION_AUTHORITY.md). Read the [canonical ownership guide](../README.md) for content and [design guide](../../docs/portfolio-design/README.md) plus the project [skill](../../.agents/skills/universal-design-development/SKILL.md) for design/UX/motion/QA. Use the [typography workflow](../../docs/portfolio-design/TYPOGRAPHY_WORKFLOW.md) for type changes.
3. Establish owner-authorized objective, scope and facts; use routing below. Inspect actual modules and dependencies before edits. Compare baseline and current source/history. Pause only the affected action when evidence or approval is missing.
4. Follow [development playbook](FUTURE_DEVELOPMENT_PLAYBOOK.md), [preservation rules](PRESERVATION_AND_MAINTENANCE_RULES.md) and [regression framework](VERIFICATION_AND_REGRESSION_FRAMEWORK.md). Make minimum authorized change; preserve design, public boundaries, identities and unrelated features.
5. Review diff (including untracked), test as appropriate, update affected references, report dated results and omissions. Explicit owner approval before committing, pushing, merging, triggering deployment or publication. Never equate permission to edit with release permission.

## Portfolio content requests

Start here for a project URL, event link, research document, rough notes, corrections, or a batch. Establish the scope from the request, then identify the input and look for existing record identities before adding anything. Use the [portfolio research and integration framework](PORTFOLIO_RESEARCH_FRAMEWORK.md) for the workflow and [short future requests](AI_TASK_TEMPLATES.md#portfolio-content-requests) for examples. Follow the reading paths below when the request reaches canonical records, the website, or the portfolio assistant.

## Reading depth

- **Quick orientation:** universal steps 1–3, index and relevant owner's source; answer with evidence without editing or loading unrelated records.
- **Task-specific development:** all universal steps, corresponding rows and relevant canonical records/tests; dependency map and targeted checks, standard build/type/lint for UI changes; broader suite if impact extends.
- **Full architectural review:** all impacted Phase 1–3 contracts, source and test suites, existing design/security guidance, CI/deployment, debt register and release review. Read dependent records, not arbitrary unrelated facts. Required for significant architectural/security/release work.

## Task-specific reading paths

The following keys link to required references. Every row additionally requires authority/playbook/regression rules and applicable root instructions; use the owning record and actual source, not solely this table.

| Key | Reference |
|---|---|
| D | [Design](DESIGN_IDENTITY.md), [typography/layout](TYPOGRAPHY_AND_LAYOUT.md) |
| U | [Component/motion](COMPONENT_AND_MOTION_PATTERNS.md), [visual baseline](VISUAL_BASELINE.md) |
| W | [Writing](WRITING_AND_CONTENT_STANDARDS.md), [content playbook](CONTENT_UPDATE_PLAYBOOK.md) |
| F | [Feature catalog](FEATURE_CATALOG.md), [architecture](TECHNICAL_ARCHITECTURE.md) |
| C | [Data flows](DATA_AND_CONTENT_FLOWS.md) |
| A | [Accessibility/behavior](ACCESSIBILITY_AND_BEHAVIOR_CONTRACTS.md) |
| S | [Security/privacy](SECURITY_AND_PRIVACY_ARCHITECTURE.md) |
| G | [CI/Git/deployment](CI_DEPLOYMENT_AND_GIT_WORKFLOWS.md) |
| V | [Verification](VERIFICATION_AND_REGRESSION_FRAMEWORK.md) |

Ck = canonical-content + refinements, assistant evidence check and acceptance when public knowledge changes; UI = both builds, type/lint, relevant browser checks; exact commands in V/G. Routine = scoped owner request; significant = confirm broader scope if not explicit; identity = explicit approval of identity/architecture change. All publication separately approved. Update column is conditional on actual change, not a mandate to churn snapshots.

| Task / read | Canonical and implementation owners | Preserve / impact and checks | Scope / update |
|---|---|---|---|
| Profile W C D | [profile](../PERSONAL_PROFILE.md), [publicProfile](../../src/data/publicProfile.ts), [social links](../../src/data/socialProfileLinks.ts), [hero](../../src/components/HeroIntro.tsx) | approved first-person public facts; contact/footer/metadata/assistant; Ck + UI | routine; owner record, C/W if convention changes |
| Add project W C U F | [projects](../PROJECTS.md), [records](../projects/), [catalog](../../src/data/projectCatalog.ts), [chapters](../../src/data/case-studies/), [detail](../../src/pages/ProjectDetail.tsx) | stable slug, taxonomy, archive/search, routes/sitemap, evidence; Ck + retrieval + UI | routine within pattern; C/F if new structure |
| Update case study W C U | same project owner, [case loader](../../src/data/projectCaseStudies.ts), [detail](../../src/pages/ProjectDetail.tsx) | chapter IDs, attribution, approved media and evidence; Ck + retrieval + UI | routine; canonical and C/W if changed |
| Experience W C U | [experience](../EXPERIENCE.md), [roles](../../src/data/experiences.ts), [narratives](../../src/data/experienceNarratives.ts), [overview](../../src/pages/ExperienceOverview.tsx) | distinguish employment/training/simulation; relationships/route; Ck + UI | routine; owner record |
| Achievement W C U | [credentials](../CREDENTIALS.md), related owning record, [career data](../../src/data/careerRecords.ts), [achievements](../../src/components/AchievementsSection.tsx) | recognition vs participation, approved issuer/outcome; Ck + card QA | routine; canonical |
| Certification W C U | [credentials](../CREDENTIALS.md), [career data](../../src/data/careerRecords.ts), [carousel](../../src/components/CertificationsSection.tsx) | credential type, link, carousel/long text; Ck + UI | routine; canonical |
| Event/meetup W C U | [community](../COMMUNITY_AND_EVENTS.md), [matrix](../events/presentation-matrix.md), [catalog](../../src/data/eventCatalog.ts), [narratives](../../src/data/event-narratives/), [detail](../../src/pages/EventDetail.tsx) | participation not agenda inference; related projects/challenges/search; Ck + event-discovery + UI | routine; canonical/relationships |
| Skills W C D | [skills](../SKILLS.md), [skillEvidence](../../src/data/skillEvidence.ts), [SkillsSection](../../src/components/SkillsSection.tsx) | distinguish nine display vs eight evidence groups; no scores; Ck + UI | routine; canonical |
| Technical writing W C U | [community](../COMMUNITY_AND_EVENTS.md), [publications](../../src/data/publications.ts), [WritingPage](../../src/pages/WritingPage.tsx) | original venue/byline, relation, route; Ck + links + UI | routine; canonical |
| Signal Daily approved edition W C S G | [newsletter architecture](../NEWSLETTER_ARCHITECTURE.md), [export](../../src/data/newsletters.json), [reader](../../src/components/SignalDaily.tsx) | separate approved authoring/export, safe URLs, empty/fixture/edition, no real submissions; Ck + deployment + UI | explicit edition approval; canonical/export |
| Visual design D U A | [CSS](../../src/index.css), [Tailwind](../../tailwind.config.ts), chosen renderer | black/amber, semantic light/dark, existing geometry; theme/refinements + UI | local routine; identity redesign explicit; D/U |
| Typography D U A | [fonts](../../src/assets/fonts/), [CSS](../../src/index.css), [Tailwind](../../tailwind.config.ts) | licenses/type roles, wrapping/zoom, both themes; theme/refinements + UI | replacement identity; D |
| Navigation F U A G | [App](../../src/App.tsx), [Navigation](../../src/components/Navigation.tsx), [anchorScroll](../../src/utils/anchorScroll.ts), [ScrollIndex](../../src/components/ScrollIndex.tsx) | stable routes, active/history/focus, direct refresh, overflow; deployment/refinements + UI | significant for route changes; F/U/A |
| Golden Comet F U A D | [background](../../src/components/GoldenCometBackground.tsx), [simulation](../../src/utils/goldenCometSimulation.ts), [animation](../../src/utils/goldenCometAnimation.ts), [hook](../../src/hooks/useCometMotion.ts), [footer](../../src/components/SiteFooter.tsx) | independent pause, RAF/resize/cleanup/theme; comets suite + browser/motion-controls | significant; removal identity; F/U/A |
| MiniMe F U A | [tracker](../../src/components/MiniMeCursorTracker.tsx), [hook](../../src/hooks/useMiniMeTracking.ts), [motion](../../src/utils/miniMeMotion.ts), [CSS](../../src/components/miniMe.css) | own persisted preference, fine pointer/reduced/park/cleanup; minime-motion + browser/minime | significant; removal identity; F/U/A |
| Guided tour F U A S | [tour](../../src/components/portfolio-tour/PortfolioTour.tsx), [steps](../../src/components/portfolio-tour/steps.ts), [layout hook](../../src/components/portfolio-tour/useTourLayout.ts) | persistence/targets/focus/preview no pageview leak; refinements + analytics + browser/tour | significant; F/A |
| Assistant F C S A | [UI](../../src/components/PortfolioChatbot.tsx), [engine](../../src/utils/portfolioChatbotEngine.ts), [retrieval](../../src/utils/portfolioKnowledgeRetrieval.ts), [evidence](../../src/data/assistantEvidence.ts), [API](../../api/portfolio-chat.ts) | local deterministic, approved citations, restrictions, no spend; evidence check, retrieval/release/benchmark/acceptance/chat/security + UI | significant; replace architecture explicit; F/C/S |
| Contact form F U A S G | [setup](CONTACT_FORM_SETUP.md), [ContactForm](../../src/components/ContactForm.tsx), [API](../../api/contact.ts), [profile](../PERSONAL_PROFILE.md) | full home only; native focus, validated same-origin JSON, server-only recipient/credentials, no visitor analytics/storage; contact Node and browser fixtures + UI | significant; live configuration/send/publication separately authorized; F/C/S/A |
| Analytics S F A | [analytics](../../src/utils/analytics.ts), [policy](../../src/utils/analyticsPolicy.ts), [privacy](../../src/components/PrivacySettings.tsx), [measurements](../../src/components/SiteMeasurements.tsx) | off unless valid reviewed configuration + consent; sanitize/withdraw; analytics synthetic tests | activation explicit; S/F |
| Security S G F | [security policy](../../SECURITY.md), [Vercel](../../vercel.json), [API](../../api/portfolio-chat.ts), [chat policy](../../src/utils/portfolioChatPolicy.mjs) | CSP, budgets/rate limits/public boundary; chat/security/deployment, audit if authorized | significant/major boundary explicit; S/G |
| Deployment G S F | [workflows](../../.github/workflows/), [Vite](../../vite.config.ts), [Vercel](../../vercel.json), [404](../../public/404.html) | root vs Pages base; CI/full checks, parity/headers | significant; no publish without approval; G/S |
| Bug fix F A V (+ domain) | reproduce, trace feature owner in F; no canonical edits unless factual | smallest localized fix, failing reproduction, relevant regression | routine unless broader scope; affected contract only |
| Refactor F C A S G | trace actual imports and affected feature owners | preserve public behavior, slugs/storage, tests and boundaries; full affected regression | significant, architecture identity explicit; F/C/A/S |
| Accessibility improvement A U D F | [Navigation](../../src/components/Navigation.tsx), [assistant](../../src/components/PortfolioChatbot.tsx), [carousel](../../src/components/CertificationsSection.tsx), actual affected component | preserve semantics, keyboard/focus, touch, reduced motion and zoom; targeted tests + manual/axe browser | routine localized or significant redesign with approval; A/U |
| Performance F U A G | [route chunks](../../src/routeChunks.ts), asset/motion/media owners per symptom | measure actual baseline, no arbitrary design removal, reduced work without functionality loss; targeted + UI | routine only localized; significant/identity otherwise; affected F/U |

For education and approved media use W/C/U, the [content workflows](CONTENT_UPDATE_PLAYBOOK.md), [credentials](../CREDENTIALS.md) or [media](../MEDIA_ASSETS.md), and actual renderer. Verify publication eligibility, not simply file presence.

## Handoff and missing information

Use [templates](AI_TASK_TEMPLATES.md). Missing documents: record missing path, inspect current source, don't invent claims. Conflicts: identify domain, inspect Git history and actual code, ask owner about intent if evidence cannot settle; retain historical account. No assumption of automatic GitHub access, deployment parity, production flags, paid inference, passed tests or persistent memory. Report actual files read, inferred/source/config/observed/historical facts separately; baseline and current diff, scope, tests/results, pending verification, affected documents, and approval status. See [audit](PHASE_04_AI_HANDOFF_AUDIT.md) for dry runs.
