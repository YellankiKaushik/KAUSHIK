# KAUSHIK — Data and content flows

Baseline `cb5080817da27a7c57cf4b8d17e377f5c893c52a`. Source/config verified; canonical authority is [portfolio-docs README](../README.md) and [PORTFOLIO_STRUCTURE](../PORTFOLIO_STRUCTURE.md). This describes technical projection, not new facts. Read [writing standards](WRITING_AND_CONTENT_STANDARDS.md) for factual voice, evidence and privacy rules.

## Contact submission boundary (local extension, 2026-12-19)

Approved email still comes from [PERSONAL_PROFILE](../PERSONAL_PROFILE.md); visitor input is **not** professional content or assistant evidence. [ContactForm](../../src/components/ContactForm.tsx) holds the draft and retry ID in volatile component state; [contact API](../../api/contact.ts) validates it and forwards plain text to the configured recipient via Resend. No canonical mutation, analytics event containing visitor data, generated record, or browser persistence. Provider and recipient mailbox process the message; review retention before enabling. [Setup and privacy contract](CONTACT_FORM_SETUP.md).

## Canonical ownership and identity

Tracked corpus: 99 Markdown (10 master, 45 project, 34 event + matrix, 8 experience + leads). Matching public JSON has 45 case studies and 34 event narratives; individual roles are TypeScript narratives, not automatically generated Markdown conversion. Phase1 reported 45 projects, six featured, 34 events, four featured, eight experiences, 29 challenge journey entries, eight legacy challenges, 9 display vs8 knowledge skills, education3, certifications15, achievements10, publications9. Runtime counts historical, not a new execution result. Project/event file identities are slug-based; stable route and chapter IDs serve links, sitemap, analytics allowed paths and evidence. Preserve identities even when editing title/description.

```mermaid
flowchart LR
  Intake["Private intake / owner review"] --> Approved["Approved canonical facts"]
  Approved --> Manual["Manual reviewed typed + JSON projection"]
  Manual --> UI["Component / route / static public assets"]
  Manual --> Knowledge["portfolioKnowledge"]
  Manual --> Gen["build-assistant-evidence"]
  Approved --> Select["Explicit exact Markdown passage approval"]
  Select --> Gen
  Gen --> Excerpts["assistantPublishedExcerpts.json"]
  Knowledge --> Evidence["assistantEvidence entities + collections"]
  Excerpts --> Evidence
  Evidence --> Engine["Local deterministic answer + public citations"]
```

No direct import of full canonical/private Markdown into browser, no CMS ingestion, no automatic approval. Generator projects already published paragraphs/items/steps and exact named approved excerpts. Canonical-to-data editing normally manual. Assets are separately approved; see [media](../MEDIA_ASSETS.md).

| Content owner and stable identity | Website projection and renderer / path | Assistant contribution / validation and restrictions |
|---|---|---|
| [PERSONAL_PROFILE](../PERSONAL_PROFILE.md), profile identity | [publicProfile](../../src/data/publicProfile.ts), [socialProfileLinks](../../src/data/socialProfileLinks.ts) → HeroSection, GetInTouchSection, SiteFooter, SEO /#home, #contact | identity/contact collections, only approved public contact/role; canonical-content, refinements |
| [PROJECTS](../PROJECTS.md), [projects](../projects/), slug | [projects](../../src/data/projects.ts), [projectCatalog](../../src/data/projectCatalog.ts), [projectTaxonomy](../../src/data/projectTaxonomy.ts), [case-studies](../../src/data/case-studies/), [projectCaseStudies](../../src/data/projectCaseStudies.ts), featuredProjects/projectWorkflows/projectScreenshots → ProjectCard/ProjectsArchive/ProjectDetail /projects, /project/:slug | entity summary, published chapters, status/tech/relations, reviewed media/links; canonical-content, refinements, retrieval, generator |
| [EXPERIENCE](../EXPERIENCE.md), [experience records](../experience/) slug | [experiences](../../src/data/experiences.ts), [experienceNarratives](../../src/data/experienceNarratives.ts), careerRecords → ExperienceSection/Overview/Detail /experience, /experience/:slug | entity summary/chapter and related, exact approved Markdown only if listed; training/simulation not role employment; refinements/canonical |
| [COMMUNITY_AND_EVENTS](../COMMUNITY_AND_EVENTS.md), [events](../events/) and matrix slug | [eventCatalog](../../src/data/eventCatalog.ts), eventTypes, featuredEvents, [event-narratives](../../src/data/event-narratives/) → EventCard/CommunitySection/EventsArchive/EventDetail /events, /event/:slug | entity summary, narrative excerpts, relationship/participation; agenda-only never attendance; event-discovery/retrieval/generator |
| Challenge, related event/project/experience record and preserved legacy slug | [challenges](../../src/data/challenges.ts), [competitionJourney](../../src/data/competitionJourney.ts), challengeNarratives → ChallengeOverview/Detail/Evidence /experience/challenge-participation, /challenges/:slug | related event competition entities + retained unlinked legacy, exact outcome qualifiers; refinements/retrieval |
| [CREDENTIALS](../CREDENTIALS.md), issuer/credential id, achievement id | [careerRecords](../../src/data/careerRecords.ts) → EducationSection/CertificationsSection/AchievementsSection #education/#certifications/#achievements | collections from reviewed public records, not unknown results; canonical/refinements |
| [SKILLS](../SKILLS.md), group & technology | [skillEvidence](../../src/data/skillEvidence.ts), local SkillsSection list → #skills | portfolioKnowledge groups distinct from display, evidence-linked not score; refinements |
| COMMUNITY_AND_EVENTS publication inventory, publication id | [publications](../../src/data/publications.ts) → WritingPage /writing | collections, original venue links and related content; refinements/canonical |
| [NEWSLETTER_ARCHITECTURE](../NEWSLETTER_ARCHITECTURE.md), public edition slug | [newsletters.json](../../src/data/newsletters.json) → historical SignalDaily /newsletter and /newsletter/:slug; independent public latest.json → [bounded summary client](../../src/data/signalDailyLatest.ts) → latest-edition card | published-only summary and historical catalogue availability, not unpublished content; historical catalogue empty; fixture/refinements, safe link/slug/date/shape; separate publication review |
| [MEDIA_ASSETS](../MEDIA_ASSETS.md), approved media path/owner | [projectScreenshots](../../src/data/projectScreenshots.ts), projectWorkflows, projectMedia/eventMedia, HeroMedia | screenshot/alt/caption approved; no raw photo/certificate/proof/private directory in public assets; refinements/event-discovery |

[portfolioKnowledge](../../src/data/portfolioKnowledge.ts) joins public records for answers; assistant evidence uses independent stable IDs kind:slug:section (+ digest suffix for additional passages). Do not confuse entity, passage, publication or challenge counts. Catalog visibility ordering and allowed routes reflect actual data; no hidden demo links, no inference of awards.

## Evidence generation, eligibility and consistency

[build-assistant-evidence.mjs](../../scripts/build-assistant-evidence.mjs) initializes Vite SSR module loader configFile:false/envFile:false middleware/no watch, cache in node_modules. For each published project/event, validates slug pattern lowercase letters/digits/hyphen, unique directory/slug, realpath equality (no linked sources), expected JSON chapters nonempty, valid unique IDs, titles/text, reserved summary/legacy-published-status, required architecture passage for projects. It selects paragraph/item/step text ≤550 chars that passes [eligibleExcerpt](../../src/data/assistantEvidencePolicy.mjs), rejects empty/secret markers, injected instructions, links/local paths, markup/control characters, private document markers; de-duplicates normalized text per record and adds stable 16-hex digest suffix for later entries in same chapter. This is a content eligibility filter, not proof of privacy for every possible string. Do not ingest unapproved facts.

[assistant-canonical.mjs](../../scripts/assistant-canonical.mjs) enumerates six explicit exact passage approvals at baseline, key/label/file/route/text. Generator uses git ls-files -z portfolio-docs, only tracked Markdown shape, realpath, exact passage match and eligible text/title. A Markdown edit does not auto-promote an excerpt. Existing public route and approval is mandatory. Normal mode writes tracked assistantPublishedExcerpts.json. --check compares normalized line endings and full SHA256 of JSON.stringify([assistantEntities,assistantCollections]) including non-generated summaries, aliases, dates, relationships. Mismatch fails and requires human review; do not update fingerprint to silence regression. --coverage reports counts, excluded/duplicate/missing and matched heading/text drift (use --check --coverage for non-regenerating report). No regeneration this phase. Earlier 533 narrative passages and 911 runtime passages are different scopes; six approved Markdown excerpts are not full canonical inventory.

[assistantEvidence.ts](../../src/data/assistantEvidence.ts) maps entities and collections to PortfolioEvidence fields id/entityId/entityType/sourceReference/publicRoute/approvedExcerpt/section/knowledgeCategory/attribution/date/datePrecision/verification/outcomeType/classification/relatedEvidence; approved + public checks, fixed lookup map; no visitor-supplied evidence. Preserve attribution, role/participation vs published outcomes and route validity. [Engine](TECHNICAL_ARCHITECTURE.md) builds deterministic answers and citations; no externally paid browser inference.

## Validation boundaries

| Mechanism | Checks | Not a guarantee |
|---|---|---|
| [canonical-content test](../../tests/canonical-content.test.mjs) | tracked Markdown topology, relative links, record slug uniqueness and projections, safe portfolio case study | external sources verified, all claims accurate, untracked docs automatically included |
| [event-discovery](../../tests/event-discovery.test.mjs) | event catalog/chapters/project/sitemap consistency, filters, chronology, media paths and agenda/attendance | every historical event fact |
| [refinements](../../tests/portfolio-refinements.test.mjs) | SSR route/card/links, 6 featured order, chapter anchors, all public cases, skills/experience/competition/writing/edition fixtures | rendered geometry, live layout or owner approval |
| [generator](../../scripts/build-assistant-evidence.mjs) --check | exact generated output, whole public evidence digest | new owner approval, independent external evidence |
| [retrieval](../../tests/portfolio-knowledge-retrieval.test.mjs), [release](../../tests/assistant-release.test.mjs), acceptance/benchmark | ID/citation existence, evidence rejection, scope/comparison and unsupported claims | exhaustive language safety, test-proven live deployed handler |
| [deployment](../../tests/portfolio-deployment.test.mjs) | canonical domain/base paths, sitemap/robots and headers config | effective live headers/SHA |

## Future approved change impact map

Mandatory = update canonical owning fact + public projection if visitor-visible, review identity/relationships, run appropriate checks. Conditional = only where related/visibility changes; no creation or regeneration here.

| Owner addition or correction | Mandatory implementation review | Conditional dependencies / acceptance |
|---|---|---|
| Project | master + slug record, projects/catalog/taxonomy, case JSON/loader, public route and sitemap, assistant evidence check | featured selection/approved screenshots/workflow, related challenge/event/experience, skills/analytics route registry via sitemap; canonical/refinements/retrieval/acceptance, archive + detail browser |
| Experience | index/record, experiences/narratives, role classification and route/sitemap | careerRecords (training credential), related projects, skillEvidence/assistant; overview + details |
| Event | community index/record/matrix, catalog/narrative/type and route/sitemap | featured, challenge journey/related project, publications, approved media; event tests, browser/events |
| Achievement | Credentials owner/evidence, careerRecords id/related | approved related event/project/experience or writing; collection fingerprint and cards |
| Certification/education | Credentials owner and careerRecords, issuer & category/verified link | learningExperiences and related record; assistant list and carousel |
| Skill | SKILLS and evidence scope, existing display categories and skillEvidence if relevant | project taxonomy only if real, assistant collection; no invented scores |
| Writing | community publication owner, publications id/category/original link | related event/project slug, writing collection fingerprint |
| Newsletter edition | separate author review/public export, schema/slug/date/source, newsletter JSON, sitemap if published | reader filter/topics, optional subscription remains independently authorized, SEO/fixture/assistant availability |
| Media | permission owner/asset registry and alt, local asset | screenshot workflow and licenses, no private originals; base-path visual QA |
| Approved evidence or fact | update owning record FIRST, project only reviewed fields, reconnect links; deliberate evidence generation and diff | exact Markdown-only approval + digest after review, all assistant acceptance, no unapproved disclosure |

Future flow: verify identity and source, keep drafts outside repo, canonical record first, curated projection, source + generated evidence review, run checks both bases, privacy scan, owner approval before publication. [CI workflow](CI_DEPLOYMENT_AND_GIT_WORKFLOWS.md) and [regression](VERIFICATION_AND_REGRESSION_FRAMEWORK.md) specify exact commands. This audit did not change facts, slugs, generated output, catalog or website, and did not independently verify every external link.
