# Portfolio Knowledge Framework

## Contents

- [Purpose and vision](#purpose)
- [Architecture and navigation](#document-map)
- [Master execution roadmap](#execution-roadmap)
- [Phase objectives and tracked tasks](#phase-objectives)
- [Current progress tracker](#documentation-progress-tracker)
- [Collaborative working methodology](#one-document-review-workflow)
- [Information ownership](#information-ownership)
- [Evidence and verification](#evidence-approval-and-reuse)
- [Owner approval and permitted reuse](#owner-approval-and-reuse)
- [Reusable templates](#reusable-templates)
- [Outstanding gaps and conflicts](#outstanding-information)
- [Documentation update procedures](#documentation-updates)
- [GitHub synchronization](#github-synchronization)
- [Website implementation boundaries](#website-boundaries)
- [Session handoff and context recovery](#session-handoff)
- [Current task and next action](#current-task)

<a name="purpose"></a>

## Knowledge base purpose and vision

Use `portfolio-docs/` as the canonical source for Kaushik's professional identity, work and portfolio claims. This README governs how to review, verify and reuse that information across sessions. The inventory includes the original 19 documents, three new inventories and a shared template collection. Review and approval apply to specific claims or wording.

**Knowledge → Documentation → Verification → Approval → Visual Presentation**

Gather knowledge for one record, draft it in its owning document, verify material claims and record Kaushik's approval for the exact wording and intended use. Complete the documentation phase before implementing new portfolio content. In a separately requested phase, use the approved records to shape presentation for recruiters, technical reviewers and collaborators. Use the synchronization guide for any later authorized website, SEO or assistant implementation. [Update Instructions](#website-boundaries)

Approved records govern portfolio claims. Source files describe behavior at a particular revision, and dated deployment evidence describes what was observed in a particular environment. Preserve those distinctions when the docs and code disagree. Keep reviewed prose and evidence in place when reconciling changes from the codebase. Repository publication, website deployment and Signal Daily publication each follow their existing authorization workflows.

Initialized on 3 December 2026. Phase 00 established the framework. The initial Phase 01 review is complete with deferred follow-ups.

<a name="document-map"></a>

## Documentation architecture and navigation

| Document | Owns |
| --- | --- |
| [README.md](README.md) | Roadmap, progress, governance, templates, gaps and update procedures |
| [PERSONAL_PROFILE.md](PERSONAL_PROFILE.md) | Public identity, profile decisions and boundaries, summary preparation, contact and collaboration |
| [PROJECTS.md](PROJECTS.md) | Project inventory, engineering case studies and approved placements |
| [EXPERIENCE.md](EXPERIENCE.md) | Roles, engagement types and individual contributions |
| [SKILLS.md](SKILLS.md) | Competencies and evidence mapping |
| [COMMUNITY_AND_EVENTS.md](COMMUNITY_AND_EVENTS.md) | Competitive participation, community engagement and writing |
| [CREDENTIALS.md](CREDENTIALS.md) | Education, professional credentials and recognition |
| [MEDIA_ASSETS.md](MEDIA_ASSETS.md) | Asset inventory, creation requirements, accessibility and publication rights |
| [PORTFOLIO_STRUCTURE.md](PORTFOLIO_STRUCTURE.md) | Overview, implementation maps, codebase and design reference |
| [NEWSLETTER_ARCHITECTURE.md](NEWSLETTER_ARCHITECTURE.md) | Signal Daily reader and its independent editorial and publishing workflow |

### Repository snapshot

| Surface | Current local architecture | Documentation implication |
| --- | --- | --- |
| Website | React and TypeScript SPA built with Vite. [App.tsx](../src/App.tsx) defines the routes and shared shell. [Index.tsx](../src/pages/Index.tsx) composes the homepage. | Use [Portfolio Structure](PORTFOLIO_STRUCTURE.md) for the page and content map. Recheck claims about current sections against these entry points. |
| Portfolio content | [Projects](../src/data/projects.ts), [experiences](../src/data/experiences.ts) and [challenges](../src/data/challenges.ts) use typed source records. Other facts also appear in section components, assistant data and [HTML metadata](../index.html). | Write each fact in its owning document. Map each duplicate implementation surface for a future authorized sync. |
| Projects | The homepage uses the selected set. The [archive](../src/pages/ProjectsArchive.tsx) and [detail pages](../src/pages/ProjectDetail.tsx) have their own selection rules. Six projects are on the homepage. Four additional records are included in the archive and retain detail routes. | Track homepage placement, archive listing, detail access and assistant coverage separately. Record existing behavior separately from proposed changes. |
| AI portfolio assistant | [Portfolio knowledge](../src/data/portfolioKnowledge.ts) feeds the [local answer engine](../src/utils/portfolioChatbotEngine.ts). The [Vercel endpoint](../api/portfolio-chat.ts) can use OpenRouter to rewrite grounded local answers for eligible questions. Markdown is a review source for future syncs. | Map approved facts and wording to applicable answer categories. Preserve evidence qualifiers and permitted reuse in both local and rewritten answers. |
| Signal Daily | [Signal Daily](../src/components/SignalDaily.tsx) reads the public [JSON catalog](../src/data/newsletters.json), which is empty at this revision. The archive and edition routes are declared in `App.tsx`. | [Newsletter Architecture](NEWSLETTER_ARCHITECTURE.md) governs the reader, export and mail boundaries. Real editions remain subject to the separate editorial approval workflow. |

The current homepage source has no dedicated `FeaturedInSection.tsx` or `SignalDailySection` mount. Signal Daily is linked from navigation and has its own routes. Reconcile older section references and any descriptions that imply archive projects are inaccessible during their owning-document reviews. This snapshot reflects local source inspection at the stated revision.

Repository snapshot baseline: local `3c54ee9ce16ec4963e7bd27f1e6b2c0435194206`, inspected on 3 December 2026.

<a name="execution-roadmap"></a>

## Master execution roadmap

The seven phases and 31 tasks run from framework initialization through final implementation. Project discovery starts at 02.1 after separate approval. Phase 05 uses the reviewed project, experience and skills records to develop the final professional summary. Phase 06 applies approved content after the documentation is ready.

<a name="phase-objectives"></a>

## Phase objectives and tracked tasks

### Phase 00 — Framework initialization

Define the document map, evidence model, templates and review workflow.

| Task | Description | Progress |
| --- | --- | --- |
| 00.1 | Framework initialization | Complete |

### Phase 01 — Professional foundation

Establish the professional identity, career direction and publication boundaries.

| Task | Description | Progress |
| --- | --- | --- |
| 01.1 | Personal profile and identity | Initial review complete; evidence follow-ups deferred |
| 01.2 | Target roles and professional interests | Owner decisions recorded |
| 01.3 | Public information boundaries | Boundaries defined; remaining permissions deferred |

### Phase 02 — Projects and engineering knowledge

Verify the inventory and document one project at a time.

| Task | Description | Progress |
| --- | --- | --- |
| 02.1 | GitHub project discovery and inventory | Awaiting explicit approval |
| 02.2 | Project classification and prioritization | Queued |
| 02.3 | Individual engineering case studies | Queued |
| 02.4 | Selected Work and archive placement | Queued |
| 02.5 | Project-specific media requirements | Queued |

### Phase 03 — Experience and competencies

Document individual contributions and their supporting evidence.

| Task | Description | Progress |
| --- | --- | --- |
| 03.1 | Individual professional experience case studies | Queued |
| 03.2 | Technical skills and expertise mapping | Queued |
| 03.3 | Hackathons and competitive participation | Queued |
| 03.4 | Achievements and recognition | Queued |

### Phase 04 — Professional ecosystem

Develop the records for engagement, writing and credentials.

| Task | Description | Progress |
| --- | --- | --- |
| 04.1 | Technology events and community engagement | Queued |
| 04.2 | LinkedIn posts and event reflections | Queued |
| 04.3 | Technical writing and insights | Queued |
| 04.4 | Education and certifications | Queued |

### Phase 05 — Knowledge base finalization

Resolve relevant gaps, confirm reuse and prepare approved documentation for publication.

| Task | Description | Progress |
| --- | --- | --- |
| 05.1 | Professional summary and positioning | After project, experience and skills reviews |
| 05.2 | Contact and collaboration information | Queued |
| 05.3 | Media asset inventory and production | Queued |
| 05.4 | Cross-document consistency review | Queued |
| 05.5 | Evidence and approval validation | Queued |
| 05.6 | GitHub documentation synchronization | Queued |

### Phase 06 — Portfolio implementation

Apply approved content to the appropriate website surfaces and validate the result.

| Task | Description | Progress |
| --- | --- | --- |
| 06.1 | Selected Work — Level 1 | Queued |
| 06.2 | Explore All Work — Level 2 | Queued |
| 06.3 | Engineering Case Studies — Level 3 | Queued |
| 06.4 | Experience detail pages | Queued |
| 06.5 | Evidence-backed skills section | Queued |
| 06.6 | Community, events and writing sections | Queued |
| 06.7 | Portfolio assistant synchronization | Queued |
| 06.8 | Final visual and functional validation | Queued |

<a name="documentation-progress-tracker"></a>

## Current progress tracker

Tracker initialized on 3 December 2026. Record review uses **Draft**, **In review** and **Reviewed**. Update the relevant row as individual records move through review, with the record ID or heading link, date and next action. Track claims and approval in each owning record.

| Domain | Status | Next record or action |
| --- | --- | --- |
| Phase 00 — Framework and governance | **Complete**, 3 December 2026 | Apply the framework to each owning record as its review opens |
| Phase 01 — [Professional Foundation](PERSONAL_PROFILE.md#profile-kaushik-yellanki) | **Initial review complete**, 3 December 2026 | Carry forward the [intentionally deferred follow-ups](#phase-01-profile-follow-ups) and preliminary project references. Review state and publication approvals are tracked independently. |
| [Professional Summary](PERSONAL_PROFILE.md#summary-variants) | Existing draft | Develop the final summary after reviewing projects, experience and skills |
| [Projects](PROJECTS.md) | Existing inventory and extracted details | [Phase 02.1 handoff](#phase-021--github-project-discovery-and-inventory) awaits explicit approval |
| [Experience](EXPERIENCE.md) and [skills](SKILLS.md) | Existing drafts | Review one role for scope and ownership, then link demonstrated competencies to evidence |
| [Challenges](COMMUNITY_AND_EVENTS.md#competitive-participation) and [achievements](CREDENTIALS.md#achievements-and-recognition) | Existing drafts | Verify one participation record and any linked recognition with their own evidence |
| [Education](CREDENTIALS.md#academic-qualifications) and [certifications](CREDENTIALS.md#professional-certifications) | Existing drafts | Review one qualification or credential against a suitable issuer source |
| [Community](COMMUNITY_AND_EVENTS.md), [writing](COMMUNITY_AND_EVENTS.md#writing-and-insights) and [media](MEDIA_ASSETS.md) | Inventories initialized | Add the first entry to each inventory after its targeted review |
| [Portfolio overview](PORTFOLIO_STRUCTURE.md#portfolio-overview), [services](PERSONAL_PROFILE.md#services-and-collaboration), [contact and links](PERSONAL_PROFILE.md#professional-contact) and technical references | Existing material retained | Review these as their owning records change or a source discrepancy is confirmed |

Use the gap queue for unresolved evidence, questions and historical items that need a fresh source check. [Content Gaps](#framework-initialization-queue)

<a name="one-document-review-workflow"></a>

## Collaborative working methodology

1. Select one document or individual record and identify its owning file.
2. Read its existing content and relevant cross-references. Record the local base revision and any relevant working-tree changes.
3. Identify source repositories, revisions and supporting evidence for that record.
4. Conduct targeted technical research where authorized. Record what each source can establish.
5. Identify missing or conflicting information. Keep both values and their sources until a conflict is resolved.
6. Ask Kaushik a focused batch of questions about gaps that affect the story, attribution, accuracy or permission.
7. Draft with the relevant template. Preserve accurate content, connect related records and explain the problem, contribution and outcome at the appropriate depth.
8. Distinguish facts, owner accounts and interpretations. Record evidence status, approval and scope of reuse for material claims.
9. Review the draft with Kaushik, including proposed wording, evidence limits and remaining questions.
10. Update the owning Markdown record after approval. Record the exact decision, date and permitted uses. Revisit affected approval when a material value changes.
11. Update related references, the progress tracker and the gap queue. Keep unresolved items visible with their next action.
12. Check the Git diff, links, names, dates, attribution, privacy and evidence coverage. Report the approved scope, changed files and next review.

A review can close with named follow-ups. Design, code synchronization, publishing and deployment each require their own authorization. Use the review handoff format to carry the base revision, decision and next action into a later session. [Review handoff](#review-handoff) · [Content Gaps](#outstanding-information)

<a name="information-ownership"></a>

## Information ownership and source-of-truth rules

Record a stable ID in the form `domain:slug`. Use existing source IDs or slugs for projects, experiences and challenges, such as `project:vaaniplan`. Use a unique descriptive slug within the domain for records without a source ID. The domain names are `project`, `experience`, `skill`, `challenge`, `community`, `writing`, `asset`, `achievement`, `education`, `certification`, `profile` and `summary`. Keep IDs across title changes and preserve existing public URLs and aliases. Assign IDs when each existing record is reviewed.

For a reviewed record, add an explicit Markdown anchor using its domain and slug joined by a hyphen, such as `project-vaaniplan`. A related record lists the ID, links to the owning section and describes the relationship, such as “built for,” “demonstrates,” “recognized by” or “documents.” Use existing heading links while legacy records await review. Add reciprocal references where they help readers find relevant work. Link to the specific claim or evidence when a relationship depends on it. Update a fact in its owning record, then review downstream summaries and permitted presentation copy for drift.

For example, the VaaniPlan project owns the implementation and personal contribution. Its challenge record owns participation and submission status. A future skill record can cite a verified implementation claim using the project ID, and a media record can link to the project while owning the asset's file path and rights. [VaaniPlan project](PROJECTS.md#project-vaaniplan---voice-first-ai-daily-planning-assistant) · [VaaniPlan challenge](COMMUNITY_AND_EVENTS.md#verified-challenge-vaaniplan---unleash-llm-innovation-challenge)

## Fixed project presentation architecture

These three levels are the requirements for future presentation. The current local implementation is documented in the repository snapshot. Keep one canonical project record per project and adapt approved wording from it for each level. [Project case-study template](#project-case-study)

| Level | Purpose | Required content |
| --- | --- | --- |
| **Level 1 — Selected Work** | Homepage showcase of Kaushik's strongest approved projects | Name and category, concise value proposition, representative visual, key technologies and a link to the engineering case study |
| **Level 2 — Explore All Work** | Dedicated archive of approved projects, applications, prototypes, experiments and technical explorations | Comprehensive approved inventory, categories and filtering, descriptions, covers and screenshots, promotional videos, product demos, repository and deployment links, and individual case-study links |
| **Level 3 — Engineering Case Study** | Individual page explaining the engineering journey | Overview, problem and motivation, research and solution, system architecture, implementation, personal contribution, engineering decisions, challenges and problem-solving, testing and deployment, outcomes, limitations and learnings, media and supporting evidence |

Track current placement and future approval separately for Selected Work, archive listing and case-study access. Track assistant reuse on its own. Manage artwork, screenshots and video through asset IDs. If a level needs an asset or link and it is unavailable, document the gap and what would satisfy it. Preserve the distinction between implementation proof, deployment availability and adoption or impact.

<a name="evidence-approval-and-reuse"></a>

## Evidence and verification standards

Record evidence at the claim level when a statement concerns a role, date, attribution, metric, recognition, disputed fact or other material detail. Group related claims only when the same source supports all of them.

| Label | Meaning | How to handle it |
| --- | --- | --- |
| **VERIFIED** | A reviewer checked the exact claim against suitable evidence. | Record the source, scope, reviewer and date checked. |
| **OWNER APPROVED** | Kaushik approved a specific value or wording for an identified use. | Record the date, exact scope and permitted surfaces on the approval axis. |
| **EXTRACTED** | A value comes from source code, existing copy, an earlier brief or another record. | Keep the source and revision. A code value establishes what the program contains. Check the underlying professional claim against suitable evidence. |
| **NEEDS VERIFICATION** | A claim exists and its evidence is incomplete, conflicting or unchecked. | Capture the competing values or missing proof and specify the next check. |
| **INFERRED** | An interpretation is drawn from available context. | Label the interpretation and record the question or evidence that would confirm it. |
| **MISSING** | A needed value or source is absent. | Record what is missing and who or what can supply it. |
| **OUTDATED** | A value or observation has been superseded or evidence shows it no longer describes the current state. | Preserve the historical value and its date. Link to the replacement or record the check needed to establish the current value. |

<a name="owner-approval-and-reuse"></a>

## Owner approval and permitted reuse

Maintain three fields independently. **Evidence status** describes what has been established. **Approval** records Kaushik's decision, with `Pending` or `Restricted` available before or in place of `OWNER APPROVED`. **Permitted reuse** records the exact audience or surface, such as private review, website, assistant or a specified public asset. Owner approval can coexist with an unverified claim. Verification does not establish approval or permission. A new factual claim is ready for a public surface once suitable evidence supports the wording and Kaushik has approved that use. Label any approved interpretation as such. Mark legacy or superseded values with the appropriate status as their owning records are reviewed.

A title preference, interest or personal reflection may use Kaushik's dated account as the primary source for what he said. A credential or award should cite an issuer or organizer source. A source repository can support implementation details. Attribute individual contribution with evidence such as commits, pull requests, documented responsibilities or a dated account that specifies scope. For code use a commit SHA and path or a stable line permalink. For live behavior record the URL, environment, observed result and date. For metrics record the baseline, method, sample or test context, time period and attribution. Place limits on what each source supports. Keep credentials, sensitive proof, confidential work and job-specific résumés outside the public repository. Use a brief approved reference for private evidence where permitted.

The challenge data's `verified` flag describes a site record. Review the event, personal contribution and award wording independently. Keep VaaniPlan's extracted percentage claims as **NEEDS VERIFICATION** until evidence establishes the baseline, method, context and attribution. Preserve shipped versus planned capabilities and personal versus team outcomes. [Content Gaps](#outstanding-information)

Keep drafts and evidence with restricted reuse outside public Git history. Publication in GitHub documentation, the website and the assistant each require approval for the intended content. A reviewed profile can retain open publication and verification decisions.

<a name="reusable-templates"></a>

## Reusable documentation templates

These blocks are copyable prompts. Use them in the owning document during a record review. Apply the shared header and claim table, then add the relevant domain fields. Omit irrelevant prompts, and label a relevant absent value `MISSING`. Keep template placeholders here until there is a real record to review. [Framework and document map](README.md#document-map)

### Shared record and evidence

```markdown
<a name="domain-slug"></a>
## Record title

| Field | Value |
| --- | --- |
| Stable ID | `domain:slug` |
| Summary and intended audience | |
| Related record IDs, links and relationships | |
| Source revision or observation date | |
| Review state and last review date | Draft / In review / Reviewed |

### Claims and evidence

| Claim ID and exact wording | Evidence status | Source, revision, checked date and reviewer | What the source establishes and limits | Approval, decision date and approved wording | Permitted reuse |
| --- | --- | --- | --- | --- | --- |
| Give each material claim a stable key within the record | | | | | |

### Open questions

- Gap ID, question, why it matters and next source or owner input.
```

Use the evidence classifications and approval fields from the framework. Cite source documents at the level of detail they support. Record the environment for live observations. Record the baseline, method, sample or test context, time period and attribution for a metric. For sensitive evidence, add an approved description of what was checked and keep the artifact itself outside the repository. [Evidence, approval and reuse](README.md#evidence-approval-and-reuse)

### Project case study

Scale the depth to the work. A small experiment can group related prompts into a few paragraphs. A larger system can include diagrams, evaluation and decision records. Mark what was proposed, shipped, tested or observed in operation. If AI is relevant, describe the model's specific role, data provenance, output checks, failure modes and safeguards that actually exist.

```markdown
1. **Project identity and metadata** — Name, slug, category, maturity, dates, team and repository identity.
2. **Executive summary** — What it does, for whom and strongest supported outcome.
3. **Origin and motivation** — Trigger, context and reason for building it.
4. **Problem statement** — Concrete need and the shortcomings of the existing workflow.
5. **Target audience and use cases** — Intended users, representative tasks and known user evidence.
6. **Research and problem discovery** — Sources, observations, alternatives and assumptions.
7. **Objectives and requirements** — Success criteria, scope, constraints and exclusions.
8. **Proposed solution** — Approach and intended behavior. Record what reached implementation.
9. **System architecture** — Components, boundaries, integrations and linked diagram if useful.
10. **Technology stack and selection rationale** — Technology, purpose, alternatives and fit.
11. **Application workflow and data flow** — Inputs, sequence, transformations, storage and outputs.
12. **Features and functionality** — Implemented capabilities, representative flows and maturity.
13. **Personal ownership and contributions** — Specific decisions and work Kaushik owned, with team and external contributions attributed.
14. **Engineering decisions and trade-offs** — Options, constraints, chosen approach and consequences.
15. **Technical challenges** — Failure mode, complexity or constraint and its effect.
16. **Problem-solving approaches** — Diagnosis, iterations, chosen fix and how it was checked.
17. **Security and reliability** — Relevant trust boundaries, data handling, safeguards and failure recovery.
18. **Testing and validation** — Method, environment, cases, results and coverage limits.
19. **Deployment and operational status** — Environment, deployment approach, exact link, dated availability check and maintenance state.
20. **Results and measurable outcomes** — Deliverables and observed outcomes, with measurement context or verified qualitative evidence.
21. **Limitations** — Known constraints, unsupported cases and unresolved risks.
22. **Technical and professional learnings** — What changed in the approach and why.
23. **Future improvements** — Prioritized ideas and what evidence or constraints justify them.
24. **Supporting evidence and links** — Repository permalinks, demo, deployment, submission, tests and claim references as applicable.
25. **Media assets** — IDs for approved covers, screenshots, clips, demos or diagrams. Record creation gaps.
26. **Presentation requirements** — Complete the placement table using the same record and asset IDs.
27. **Verification status and unresolved information** — Claim-level status, approval, gaps and next check.

| Presentation | Current placement and evidence | Approved placement and wording | Content and asset references | Gaps |
| --- | --- | --- | --- | --- |
| Level 1 — Selected Work | | | Name/category, concise value, representative visual, key technologies, case-study link | |
| Level 2 — Explore All Work | | | Archive category/filter terms, description, covers/screenshots, promo video, demo, repository/deployment and case-study links | |
| Level 3 — Engineering Case Study | | | Full engineering narrative, testing, outcomes, limitations, linked media and evidence | |
| Assistant reuse | | | Approved answer scope and claim references | |
```

### Experience case study

Tell one specific contribution story per case within a role. Explain how Kaushik understood the problem, decided what to do and checked the result. Attribute team deliverables and Kaushik's contribution in their own terms. [STAR method](https://career.virginia.edu/resources/star-method/)

```markdown
### Role and context

- Organization, exact role, dates/duration, engagement type, team and professional context.
- Purpose of the engagement and the scope of Kaushik's responsibility.

### Situation

- Initial problem, stakeholders, prior process and why it mattered.

### Task

- Requirements, constraints, responsibilities, ownership boundaries and success criteria.

### Action

- Research and exploration, solution development and technical implementation.
- Personal decisions and actions, collaborations, challenges, alternatives and problem-solving approaches.

### Result

- Deliverables and accomplishments, verified outcomes and impact within the evidenced scope.
- Practical applications, professional growth and lessons carried into later work.

### Evidence and confidentiality

- Supporting links or approved description of private proof, attribution, permission and redaction boundaries.
```

### Skill and expertise

```markdown
| Competency and category | Demonstrated or developing | Practical application and personal contribution | Related project, experience, education or credential IDs | Claim and evidence references | Current learning goal or gap |
| --- | --- | --- | --- | --- | --- |
```

Mark a skill as demonstrated when a specific application is supported. Record courses and ongoing practice as development evidence at the scope they establish. Use specific capabilities in place of unsupported proficiency ratings.

### Challenge or competition

```markdown
- Event, organizer/platform, date and stage.
- Challenge objective, constraints, judging criteria and participation type.
- Team, personal role, scope and submission or deliverable link.
- Technical execution, implementation decisions and validation during the challenge.
- Exact outcome and status, such as entered, submitted, accepted, finalist or placed, with organizer evidence where available.
- Related project, experience, recognition, writing and media IDs. Link to the record that owns each result.
```

### Community or industry event

```markdown
- Event name, organizer, date, location or format, and participation type.
- Motivation for attending or contributing, sessions and discussions.
- Key takeaways, personal reflections and practical applications or follow-up.
- Gratitude and named acknowledgments approved for public use.
- Organizer and participation evidence, links to LinkedIn writing records and approved media IDs.
- Related experience, challenge or achievement record where relevant.
```

### Writing or insight

```markdown
- Publication title, platform, publication date and canonical link.
- Topic, motivation, audience and key insights.
- Author contribution, sources for material claims and any correction or revision date.
- Related project, experience, challenge or community IDs and approved media IDs.
- Approved excerpt, attribution and reuse permissions where relevant.
```

### Media asset

```markdown
| Asset ID | Related record IDs | Type | Description and purpose | File path or URL | Availability | Creation requirements | Intended level or surface | Accessibility | Ownership and publication permission |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
```

Record provenance, capture date and the version, environment or event shown when known. Track publication permission on each intended surface, including any attribution, consent, redaction or license conditions. Use alt text or a text equivalent for meaningful images and diagrams, and record caption and transcript needs for video or audio. [Media inventory](MEDIA_ASSETS.md)

### Achievement

```markdown
- Exact recognition title, awarding organization, recipient (individual or team), award date and category.
- Basis or scope of recognition and Kaushik's contribution, with precise rank or wording only where supported.
- Related challenge, project or experience IDs, primary proof and approved public wording.
```

### Education

```markdown
- Institution, qualification, discipline, dates and completion status.
- Location and grade or honors only at the approved level of detail.
- Relevant coursework, projects and academic evidence, with related skill or project IDs.
```

### Certification

```markdown
- Exact credential title, type, issuer, issue date, validity and current status.
- Verification URL or permitted credential identifier and date checked.
- Related skills and projects. Record what the credential verifies and any limitations on reuse.
```

### Personal profile

```markdown
- Name and preferred display name, title, location at the approved level of detail, and short and long biographies.
- Personal interests, motivations and professional direction.
- Role and domain interests, availability as of a specific date, and related education or experience IDs.
- Approved wording and public/private boundaries, including any optional identity fields.
```

### Professional summary

```markdown
- Audience, professional positioning, value proposition and links to approved identity and career direction.
- Short and long variants with surface-specific approval.
- Supporting strengths with project, experience, skill or achievement IDs and claim references.
- Last review date, outstanding wording decisions and triggers for review.
```

### Technical reference or workflow

```markdown
- Scope, source revision, environment and entry points.
- Inputs, outputs, dependencies, current behavior and intended behavior.
- Verification method, dated observations, known limitations and maintenance steps.
- Owning records, downstream surfaces and applicable authorization boundaries.
```

### Gap or conflict

```markdown
| Gap ID | Owning record | Missing item or competing values and sources | Consequence | Next action or source | State and resolution date |
| --- | --- | --- | --- | --- | --- |
```

### Review handoff

```markdown
- Record ID and owning document, review state and date, and base revision.
- Material claims checked, evidence limits and exact owner decisions with permitted uses.
- Open gap IDs, linked downstream records, and the next review action.
- Changed Markdown files and Git diff or validation summary.
```

<a name="outstanding-information"></a>

## Outstanding information gaps and conflicts

### Evidence Status

EXTRACTED from repository audit. This file identifies what needs manual review or enrichment; it does not change the application.

### Framework initialization queue

Added on 3 December 2026. Use this queue to select a single record for review, then link its gap IDs from the owning record. Assign an individual gap ID when a review confirms a specific question. The audit below preserves earlier observations. Check dates and the current source before carrying those observations forward as present-day facts. [Gap template](#gap-or-conflict) · [Progress tracker](README.md#documentation-progress-tracker)

| Owning document | Open question or missing evidence | Next action |
| --- | --- | --- |
| [Personal profile](PERSONAL_PROFILE.md#profile-kaushik-yellanki) | Employment status, availability, graduation evidence, final biography, publication and reuse permissions, and repository verification | Carry forward the [intentionally deferred follow-ups](#phase-01-profile-follow-ups). Work preferences, relocation and basic motivation were resolved in Phase 01. |
| [Projects](PROJECTS.md) | Personal ownership, architecture and decisions, evaluation, demo availability, media, and outcome proof | Start with one project repository and dated supporting evidence. For VaaniPlan metrics, ask for the baseline, measurement method, test context and attribution when reviewing that record |
| [Experience](EXPERIENCE.md) and [Skills](SKILLS.md) | Engagement types, individual contribution, impact and proof, including the UptoSkills work link. Demonstrated versus developing skills | Verify one role and map one supported competency to its evidence |
| [Challenges](COMMUNITY_AND_EVENTS.md#competitive-participation) and [Achievements](CREDENTIALS.md#achievements-and-recognition) | Event dates, organizers, participation and recognition proof, including Farmer OS Top 50 wording and VaaniPlan acceptance | Review an organizer source and the exact result for one record |
| [Education](CREDENTIALS.md#academic-qualifications) and [Certifications](CREDENTIALS.md#professional-certifications) | Exact issuer or institution wording, dates, status and verification links as applicable | Review one issuer or institution source and confirm permitted public detail |
| [Community](COMMUNITY_AND_EVENTS.md), [Writing](COMMUNITY_AND_EVENTS.md#writing-and-insights) and [Media](MEDIA_ASSETS.md) | First reviewed event, publication and media records. Relevant media may need creation, accessibility deliverables or permission | Collect dates, canonical links and approved assets as part of each targeted review |
| [Portfolio Structure](PORTFOLIO_STRUCTURE.md) and [Newsletter Architecture](NEWSLETTER_ARCHITECTURE.md) | Historical implementation notes need dated reconciliation | Use the current repository snapshot as the local starting point. For example, current source includes an archive and project and experience detail SEO. Check deployment behavior only in a separately authorized review |

### Phase 01 profile follow-ups

Kaushik intentionally deferred these items at the close of the initial Phase 01 review.

| Gap ID | Deferred item | Evidence or approval status | When to revisit |
| --- | --- | --- | --- |
| `profile-employment-status` | Current professional or employment status | **MISSING**. The profile records opportunity preferences. | When Kaushik chooses to provide current status for the biography or other career material. |
| `profile-availability` | Current availability and joining timeline | **MISSING**. Timing and constraints are undecided. | When an availability statement is needed. Record an effective date. |
| `profile-graduation-evidence` | Independent verification of graduation year | **NEEDS VERIFICATION**. 2025 is owner-reported. | When reviewing the qualification against suitable education evidence. |
| `profile-public-biography` | Final public biography wording | Approval pending. The introduction is working copy, and the expanded motivation is a private editorial draft. | When reviewing the exact short and long public wording. |
| `profile-surface-reuse` | Website and AI portfolio assistant reuse | Approval pending for both surfaces. | Before any authorized content synchronization. |
| `profile-publication-permissions` | Final publication permissions, including public GitHub reuse for restricted material | Approval pending for uses without an explicit decision. India is the approved public location. | Before publishing content with pending reuse permissions. |
| `profile-repository-verification` | Preliminary repository count, technical evidence and individual contribution | **EXTRACTED**. Technical and attribution claims **NEED VERIFICATION**. | During the authorized GitHub inventory and later project reviews. [Preliminary project evidence](PERSONAL_PROFILE.md#preliminary-project-evidence) |

| Resolved gap ID | Decision recorded on 3 December 2026 |
| --- | --- |
| `profile-work-preferences` | Employment preferences, collaboration interests, remote/hybrid/on-site work and openness to relocation are owner-confirmed. [Career direction](PERSONAL_PROFILE.md#career-direction) |
| `profile-motivations` | Kaushik confirmed his basic motivation. Publication of the editorial expansion is covered by `profile-public-biography` and `profile-publication-permissions`. [Personal motivation](PERSONAL_PROFILE.md#personal-motivation) |

### Repository Sources

- `src/data/projects.ts`
- `src/data/experiences.ts`
- `src/data/challenges.ts`
- `src/data/portfolioKnowledge.ts`
- `src/components/*`
- `src/pages/*`
- `index.html`
- `public/*`
- `README.md`
- `docs/FINAL_PORTFOLIO_REBUILD_REPORT.md`

### Critical / High Priority

### Projects Lack Case-Study Depth

Most projects have strong card/detail summaries but still miss deeper engineering context:

- exact personal contribution;
- architecture explanation;
- technical challenges;
- important decisions/tradeoffs;
- target users;
- timeline;
- lessons learned;
- impact context;
- screenshots.

The project detail renderer supports optional `caseStudy` fields, but current project records mostly do not use them.

### Missing Project Assets

Project data references `public/projects/*.png`, but `public/projects/` was not found during repository scan.

This affects:

- AGROGUIA.AI
- Integrated Review of YouTube Videos
- Hazlo
- AI Crowd Intelligence Assistant
- Sistemaa Electoral
- FitZone Gym Membership Management System
- Krishi Seva AI Agent
- PsyMatch
- VaaniPlan
- Public Interest Analysis of Google Products

The UI has image error fallbacks, but the portfolio loses visual proof.

### Missing Project Links

- All project-level Medium fields are empty.
- AGROGUIA.AI has no live link.
- Integrated Review of YouTube Videos has no live link.
- Krishi Seva AI Agent has no live link.
- PsyMatch has no live link.
- Public Interest Analysis of Google Products has no GitHub link.

### Metrics Require Verification

VaaniPlan includes:

- reduced daily planning effort by 60-70%;
- productivity improvement by about 50%.

These are in repository data but need proof/context before approval.

Other projects generally lack metrics.

### Experience Proof Gaps

UptoSkills `projectLink` is empty, so its detail page has no proof/work link.

Challenge participation includes several needs-details records with no proof links.

### Medium Priority

### Duplicated Content Sources

Several facts exist in multiple places:

- identity/title: `HeroSection.tsx`, `portfolioKnowledge.ts`, `index.html`, `README.md`;
- contact links: `HeroSection.tsx`, `GetInTouchSection.tsx`, `portfolioKnowledge.ts`, `index.html`;
- education: `EducationSection.tsx`, `portfolioKnowledge.ts`;
- certifications: `CertificationsSection.tsx`, `portfolioKnowledge.ts`;
- achievements: `AchievementsSection.tsx`, `portfolioKnowledge.ts`;
- skills: `SkillsSection.tsx`, `portfolioKnowledge.ts`;
- project/challenge relationships: `projects.ts`, `challenges.ts`, `portfolioKnowledge.ts`.

This can cause content drift in future edits.

### Hidden Projects Need Strategy

Four projects are preserved but hidden from the homepage:

- Krishi Seva AI Agent
- PsyMatch
- VaaniPlan
- Public Interest Analysis of Google Products

Each needs a decision:

- keep hidden;
- restore to homepage;
- use as archived/secondary work;
- remove from public detail routing;
- expand and feature.

### Dynamic SEO Is Partial

Challenge overview/detail routes set runtime SEO.

NEEDS VERIFICATION:

- Project detail pages do not set route-specific SEO.
- Experience detail pages do not set route-specific SEO.
- Challenge routes are not listed in `public/sitemap.xml`.
- Open Graph image is missing.

### Experience Type Is Ambiguous

The experience data does not distinguish:

- employment;
- internship;
- program;
- community role;
- challenge track.

This makes future synchronization and application-material reuse less precise.

### Low Priority

### Formal Services Are Not Defined

The portfolio has an "open to" statement but no formal services section. This is fine unless Kaushik wants consulting/freelance positioning.

### Footer Is Missing

No dedicated footer component was identified. Contact acts as the closing section.

### Profile copy across portfolio surfaces

The homepage, metadata and assistant contain positioning written before Phase 01. Use the approved profile and its reuse boundaries during a future authorized synchronization. [Local reference material](PERSONAL_PROFILE.md#local-reference-material)

### Missing Quantitative Evidence

Need manual evidence for:

- VaaniPlan 60-70% planning-effort reduction.
- VaaniPlan about 50% productivity improvement.
- Any future claims about users, adoption, revenue, time saved, accuracy, rank, or production usage.
- Experience outcomes.
- Community event scale.
- Certification dates/validity.

### Missing Technical Depth

Add for top projects:

- architecture diagrams or bullet architecture;
- data flow;
- API flow;
- auth/security decisions;
- state management;
- deployment details;
- error handling;
- test coverage;
- limitations.

Priority projects for technical depth:

1. AGROGUIA.AI.
2. Hazlo.
3. Integrated Review of YouTube Videos.
4. Sistemaa Electoral.
5. AI Crowd Intelligence Assistant.
6. FitZone Gym Membership Management System.

### Missing Ownership / Responsibility Information

Most project entries do not explicitly answer:

- What exactly did Kaushik personally build?
- Was it solo or team work?
- Which parts were designed, coded, integrated, deployed, documented, or tested by Kaushik?
- Which parts came from templates, APIs, collaborators, or challenge scaffolds?

### Missing Career Context

Phase 01 established the title, role priorities, technical focus, target industries, employment and collaboration preferences, work arrangements, openness to relocation and basic motivation. Current employment status and availability are intentionally deferred. [Personal Profile](PERSONAL_PROFILE.md#profile-kaushik-yellanki) · [Phase 01 follow-ups](#phase-01-profile-follow-ups)

### Missing Links

See [Contact and links](PERSONAL_PROFILE.md#professional-contact).

Priority missing links:

- UptoSkills proof/work link.
- Project screenshots.
- Project-specific demo links.
- Project-specific writeups.
- Challenge proof links.
- Exact Tableau workbook link.
- OG image.

### Missing Assets

- `public/projects/` image files.
- `public/og-image.png`.
- Project screenshots.
- Challenge proof screenshots/certificates, if allowed.
- Experience proof screenshots, if allowed.

### Potentially Outdated Information

NEEDS VERIFICATION:

- Historical primary-URL ambiguity: resolved locally on 25 October 2026 using the owner-selected canonical host and Vercel redirect mapping; see the Live Portfolio URL entry below. Deployment verification of the correction is still pending.
- Challenge dates and statuses.
- Certification validity.
- UptoSkills period ended May 2026 in current data; verify no newer status exists.

### Contradictions And Inconsistencies

### Live Portfolio URL

RESOLVED LOCALLY, 25 October 2026: the owner selected `https://kaaush.vercel.app/`; authenticated project-domain inspection confirms `kaaushik.vercel.app` redirects there (307). Local static metadata, robots/sitemap, package homepage, README and newsletter metadata now agree. No alias was changed. These uncommitted corrections require a new tested preview before release. Historical reports retain original alternate-host/GitHub Pages observations; they are not current canonical authority.

### Education Date Formatting

- `EducationSection.tsx`: periods use en dashes with spaces.
- `portfolioKnowledge.ts`: periods use hyphen ranges.

Low severity; values are consistent.

### Certification Issuer Spelling

- Repository says `Wipro Talentext`.

NEEDS VERIFICATION: confirm issuer spelling.

### Project Images

- `src/data/projects.ts` says image paths exist under `public/projects`.
- Actual `public/projects` directory was not found.
- `portfolioKnowledge.projectMetadata.imageStatus` says project image paths are defined but `public/projects` was missing during source-of-truth audit.

This is a confirmed implementation/content mismatch.

### Information Requiring Verification

- All challenge entries marked `needs-details`.
- Farmer OS Top 50 proof and exact wording.
- VaaniPlan challenge acceptance proof.
- VaaniPlan metrics.
- AI for Good Hackathon year and organizer.
- UptoSkills AI Building Hackathon details.
- UptoSkills internship proof link.
- External credential links.
- Project live demo availability.

### Unsupported Claims To Avoid

The repository already lists unsafe claim boundaries. Do not claim:

- real users;
- production adoption;
- revenue;
- sales;
- healthcare approval;
- government approval;
- certified medical or blood-safety compliance;
- verified clinical accuracy;
- official election authority endorsement;
- employment beyond listed items;
- job offers;
- project article links where `medium` fields are empty;
- live deployments for projects without live links;
- challenge wins/rankings/dates/certificates/organizers unless present in challenge data.

<a name="documentation-updates"></a>

## Documentation update procedures

Use the [one-record workflow](#one-document-review-workflow) and [templates](#reusable-templates). Update the owning record, links, gaps and tracker after approval. A documentation-only change calls for review of its sources, IDs, links, privacy and complete diff. Record the exact base revision and any pre-existing working changes.

<a name="github-synchronization"></a>

## GitHub synchronization procedures

Review tracked and untracked paths against the intended documentation scope. Include only content with permission for public GitHub reuse. Keep private evidence and drafts in a private local recovery area. Confirm relative links and whitespace, inspect the complete staged diff after staging is authorized and check Git status. Commit and push require explicit owner approval. A documentation commit does not authorize a merge, deployment or newsletter release.

<a name="website-boundaries"></a>

## Website implementation boundaries and synchronization

### Purpose

Use this file for a separately authorized website or assistant sync after the relevant portfolio documentation is complete, verified and approved for the intended use. Handle record research, drafting, review and Markdown updates using the master workflow. [Portfolio Knowledge Framework](README.md#one-document-review-workflow)

The safe synchronization model is:

```text
APPROVED DOCUMENTATION
        -> DIFF AGAINST CURRENT IMPLEMENTATION
        -> TARGETED CODE CHANGES
        -> VALIDATION
```

The unsafe model is:

```text
blindly regenerate entire website
```

Do not do that.

### Core Rules

1. Use canonical records in `portfolio-docs/`. Check evidence status, Kaushik's approval and permitted reuse for each material claim. Preserve relevant qualifications in every surface.
2. Treat the codebase as implementation and presentation.
3. Compare documentation against implementation before editing.
4. Determine exactly what changed.
5. Do not blindly dump Markdown into UI components.
6. Adapt content to the presentation surface.
7. Keep compact UI surfaces concise.
8. Use detailed information on suitable detail pages.
9. Preserve the existing visual hierarchy unless the user explicitly asks for redesign.
10. Preserve existing architecture unless content changes require structural changes.
11. Do not redesign merely because content changed.
12. Follow record IDs to the applicable presentation surfaces and update their representations consistently.
13. Update metadata and SEO when facts that affect search/social previews change.
14. Preserve valid functionality not mentioned in Markdown.
15. Never invent missing information.
16. Flag contradictions before choosing.
17. Maintain links consistently.
18. Validate using commands that actually exist in the repository.
19. Review resulting changes.
20. Summarize exactly what was synchronized.

### Recommended Synchronization Process

1. Read `portfolio-docs/README.md`.
2. Read the [codebase reference](PORTFOLIO_STRUCTURE.md#codebase-reference).
3. Read the content file(s) relevant to the requested change.
4. Inspect the implementation paths listed in `PORTFOLIO_STRUCTURE.md`.
5. Compare the owning records and their permitted surface wording against current source. Identify related records, media rights and downstream surfaces affected by the change.
6. Create a small change plan.
7. Edit only the needed files.
8. Update all duplicate content surfaces.
9. Update SEO/metadata/sitemap when affected.
10. Run available validation commands.
11. Inspect the git diff.
12. Report changed files, validation results, and any remaining gaps.

### Content Adaptation Rules

#### Hero

Use only the tightest approved identity, title, and value proposition. Do not paste long biography text into the hero.

#### About

Use approved profile and professional summary material, but keep it readable as short cards or brief paragraphs.

#### Project Cards

Follow Level 1 Selected Work and Level 2 Explore All Work in the fixed architecture. Use the canonical project entry for names, categories and approved summaries. Check each placement and use approved assets from the media inventory. Preserve existing slugs and URLs. [Project presentation architecture](README.md#fixed-project-presentation-architecture) · [Media Assets](MEDIA_ASSETS.md)

#### Project Detail Pages

Build Level 3 Engineering Case Study from the canonical project record and its approved evidence and media. A new factual claim needs suitable evidence and approval for the intended reuse. Record limitations and clearly label any approved interpretation. [Evidence, approval and reuse](README.md#evidence-approval-and-reuse) · [Project case-study template](#project-case-study)

#### Experience

Preserve the distinction between:

- employment;
- internship;
- program;
- community experience;
- challenge participation.

Do not convert challenge participation into employment.

#### Skills

Use the competencies in `SKILLS.md` at the level the evidence supports. Preserve the distinction between demonstrated application and active development. [Skill and expertise template](#skill-and-expertise)

#### Certifications And Achievements

Preserve exact titles, issuers, years, and links. Verify external links when asked or when changing them.

#### Contact And Links

Update all duplicate contact surfaces:

- `HeroSection.tsx`
- `GetInTouchSection.tsx`
- `portfolioKnowledge.ts`
- `index.html` structured data / metadata if relevant
- README if relevant

### Metadata And SEO Rules

For Signal Daily follow [NEWSLETTER_ARCHITECTURE.md](NEWSLETTER_ARCHITECTURE.md). Portfolio documentation edits do not approve news. Real editions require private factual review, explicit approval, online-only local publication with email disabled, then the approved allowlist exporter and reviewed public JSON diff. Keep the committed catalog empty until those actions are separately authorized. Never put the private database, drafts, subscribers, tokens or internal Markdown into `public/` or client imports.

Use canonical host `https://kaaush.vercel.app/`, verified from owner direction and Vercel project redirect configuration on 25 October 2026. Newsletter metadata reuses `setPageSeo`; derive actual edition title/intro from exported data, clear canonical metadata for missing editions and preserve homepage metadata on return. Test both direct entry and client navigation. Keep `VITE_BUTTONDOWN_USERNAME` unset and provider sending off until separate live consent/delivery acceptance.

For a future release, record local HEAD plus dirty state, new tested commit SHA, preview SHA and production SHA separately. Do not label an old preview or zero-step GitHub failure as a passing check of newer code. No commit, push or release follows automatically from this synchronization workflow.

When title, positioning, primary URL, project visibility, or public routes change, inspect:

- `index.html`
- `src/utils/seo.ts`
- `src/pages/Index.tsx`
- `src/pages/ChallengeOverview.tsx`
- `src/pages/ChallengeDetail.tsx`
- `public/sitemap.xml`
- `public/robots.txt`
- `public/site.webmanifest`

Add or update route-specific SEO only if the implementation supports it or the task requires it.

### AI Assistant Rules

The chatbot must remain knowledge-first. Use approved claim wording or approved summaries, restricted to the assistant's permitted use. The rewrite layer must preserve the grounding and any evidence qualifications.

When content changes, update:

- `src/data/portfolioKnowledge.ts`
- `src/utils/portfolioChatbotEngine.ts` if aliases, categories, or answer logic must change
- `src/components/PortfolioChatbot.tsx` if starter questions or UI text must change
- `api/portfolio-chat.ts` only if server behavior changes

Do not allow the OpenRouter rewrite layer to invent facts beyond verified local answers.

### Validation Commands

Read the current `package.json` and [repository guidance](../AGENTS.md) for applicable checks. A Markdown-only review checks links, attribution, consistency and the Git diff. For UI changes, run the build, TypeScript and ESLint checks and review rendered desktop and mobile when available. Report source and simulated checks separately from rendered results. Run release commands only after explicit authorization.

### Handling Missing Information

Keep `EXTRACTED`, `NEEDS VERIFICATION`, `MISSING`, `INFERRED` and `OUTDATED` material in its documented context. Open or update the gap for each affected claim. Continue with other eligible claims within scope. Record any owner confirmation and verify independently where the kind of claim calls for it. [Content Gaps](#outstanding-information)

### Handling Contradictions

When docs and code disagree:

1. Identify both values.
2. Identify source files.
3. Distinguish the canonical professional claim from dated implementation behavior.
4. Resolve the discrepancy in the owning record with suitable evidence and update approval for any material change before synchronizing it. Record unresolved discrepancies in the gap queue.

### Repository Safety

Do not:

- update dependencies during a content sync unless explicitly requested;
- refactor unrelated components;
- redesign styling;
- remove hidden projects without approval;
- delete `dist/` or generated files unless requested;
- alter deployment configuration unless content/SEO changes require it;
- change secrets or `.env` files.

### Final Report Requirements For Sync Tasks

After synchronization, report:

- docs read;
- implementation areas compared;
- files changed;
- facts synchronized;
- facts skipped because missing/inferred/unverified;
- validation commands run and results;
- remaining manual review items.

<a name="session-handoff"></a>

## Session handoff and context recovery

Start with this roadmap, the tracker and the owning record. Recover the base Git revision and working-tree status, the last evidence review, owner decisions by surface, any open conflicts, and the next authorized action. Use the [review handoff template](#review-handoff). The full Phase 01 record and evidence held for local review are retained separately from the public documentation.

<a name="current-task"></a>

## Current task and next action

Phase 00 and the initial Phase 01 review are complete. The consolidated documentation awaits explicit approval for its GitHub commit and push. The review of repository evidence and the other [Phase 01 follow-ups](#phase-01-profile-follow-ups) remains open.

### Phase 02.1 — GitHub Project Discovery and Inventory

On explicit approval, start with the existing project inventory and the preliminary references supplied during Phase 01. Reconcile the reported count and representative list against the authorized GitHub repository scope. Record repository name and link, portfolio slug or candidate match, purpose, known project status, evidence references and unresolved attribution or visibility for each item. Use the approved role priorities and areas of focus to identify candidates for a later case-study review. [Project inventory](PROJECTS.md#project-inventory) · [Preliminary project evidence](PERSONAL_PROFILE.md#preliminary-project-evidence)

Bring the inventory and shortlist to Kaushik for review before opening a detailed project case study. Use its evidence to inform subsequent project, experience and skills reviews.

## Editorial references

- Diátaxis informs how the framework organizes reference material, explanatory case studies and operational guidance. [Diátaxis](https://diataxis.fr/)
- Google's style guide covers clear, consistent technical writing for the intended reader. [Google developer documentation style guide](https://developers.google.com/style)
- GitHub explains how to link to the exact version of repository evidence. [Permanent links to files](https://docs.github.com/en/repositories/working-with-files/using-files/getting-permanent-links-to-files)
- The experience template uses Situation, Task, Action and Result to show context, personal responsibility, actions and outcomes. [University of Virginia Career Center](https://career.virginia.edu/resources/star-method/)
