# Portfolio research and integration framework

Start here when Kaushik supplies a project, event, experience, credential, publication, media asset, correction or research dossier. Accept partial context and infer the relevant workflow from the request. Use [documentation authority](DOCUMENTATION_AUTHORITY.md) to resolve ownership and [writing standards](WRITING_AND_CONTENT_STANDARDS.md) for canonical prose. Check actual source and repository state through the [AI handoff](AI_HANDOFF.md).

## Choose the execution mode

Natural-language requests count. Select the narrowest mode that satisfies the requested outcome and record any missing authorization by surface. A request can cover multiple modes across a batch.

| Mode | Authorized outcome | Work boundary |
| --- | --- | --- |
| **RESEARCH ONLY** | Investigate and deliver a private dossier with evidence and open questions. | Read authorized sources. Keep canonical records, investigated application code and Git remote state untouched. |
| **DOCUMENTATION UPDATE** | Research and integrate approved facts into the owning canonical record and indexes. | Prepare local documentation. Website and assistant projections need their own scope, and release needs explicit approval. |
| **FULL PORTFOLIO INTEGRATION** | Update canonical documentation, approved site presentation and approved assistant knowledge. | Review each surface and validate locally. Obtain explicit approval for any commit, push, merge or deployment outside the request. |
| **FULL PORTFOLIO INTEGRATION AND PUBLISH** | Complete integration and explicitly authorized commit, push and merge through the protected workflow. | Apply disclosure and validation gates. Verify automatic deployments. Manual deployments require their applicable authorization. |
| **AUDIT AND RECONCILIATION** | Trace duplicates, outdated facts, link and relation drift, unsupported claims, gaps and conflicts. | Return findings with proposed owners and evidence. Make scoped corrections only where authorized and preserve historical accounts. |

Permissions to access sources, disclose approved facts, show them on the site, include them in assistant answers and publish a Git change are distinct. Record each decision. Homepage placement and use of identifiable media need explicit clearance. If a request is ambiguous, resolve routine details from sources and proceed with authorized work while isolating the blocked claim or action.

## Lifecycle and reusable artifacts

`Raw intake → Research dossier → Evidence validation → Approved canonical record → Public presentation → Portfolio assistant knowledge`

- [Content intake](templates/CONTENT_INTAKE.md) captures rough inputs, deduplicates a batch and tracks relationships and approvals.
- [Project research](templates/PROJECT_RESEARCH.md) defines the 27-section dossier and the depth of first-party technical inspection.
- [Event research](templates/EVENT_RESEARCH.md) defines the 25-section dossier, exact-edition matching and the personal participation boundary.
- [Evidence and claims](templates/EVIDENCE_AND_CLAIMS.md) owns the register format, status meanings, attribution and reuse decisions.
- [Research-to-publication checklist](templates/RESEARCH_PUBLICATION_CHECKLIST.md) records stage completion and handoff. [Task invocations](AI_TASK_TEMPLATES.md) provide brief prompts for future sessions.

KAUSHIK is a public repository. Anything committed and pushed is a public disclosure, including Markdown omitted from the build. Store raw inputs, private notes, unredacted credentials, approvals, restricted sources and unapproved dossiers outside the tracked repository and public build, in a permitted private or local location. Review ignored directories as needed and never rely on an ignore pattern as the only privacy barrier. A private dossier can use `<project-slug>-comprehensive-research.md` or `<event-slug>-comprehensive-research.md`. Put each new dossier in a unique per-run directory under the approved private location to avoid overwriting another session. Reuse a dossier only for an intentional continuation, and reconcile parallel dossiers explicitly while preserving their sources and outstanding questions. Include source references, inspected versions, relevant findings, the claim register and a re-entry path so an authorized assistant can resume without the original conversation. Share its location privately and use only approved, appropriately redacted references in tracked files.

## A. Discover

1. Capture the supplied material and classify each item using the intake template. A competition can produce an event, one or more projects and, if supported, an outcome or credential. Preserve those as separate identities with explicit relationships. Route writing, experience, skills, credentials and media to their existing owners.
2. Search indexes, individual records, the event presentation matrix and the actual public data. Match names, alternate names, normalized source URLs, repository identity, dates, venues, organizers, slugs, alternate editions, releases and relationships. Use stable source identifiers and matching context, because a rename, shared title or URL redirect can be misleading.
3. Record the matching canonical ID, candidate sources, contradictions and permitted surfaces. Assign provisional IDs to unmatched items and merge duplicate leads before drafting. When two entities use the same name, preserve separate identities if the implementation, issuer or event edition is distinct.
4. Derive questions from the evidence gaps. Continue other batch items while investigating a conflict or awaiting owner confirmation.

## B. Research

**Projects.** Inspect the repository at an identified revision. Follow first-party execution paths from entry points through UI, services, workflows, APIs and persistence. Read configuration, manifests, tests, deployment files and relevant history, branches, tags, releases and diffs. Trace architecture, data movement, algorithms, AI behavior, security and reliability, supported features and limitations. Match Git evidence to concrete changes before attributing contributions. Distinguish owner, author, team, starter code and third parties. Report source revision, local changes and deployed revision separately when available. Inspect demos or run safe checks only when authorized and useful. Keep the investigated project's working tree intact. Use official technical sources, published submissions, papers and standards to explain context and document their relevance.

**Events.** Confirm the edition using date, city, venue or format and organizer. Search official registration, organizer announcements, agenda, speaker material, slides, recordings, media and results. Locate direct event-specific LinkedIn posts and articles from relevant owner, organizer, partner, speaker, sponsor, attendee or team accounts. Record what was read, what a title or snippet supports, and what was inaccessible. Use clean public URLs and omit tracking or private registration parameters. Identify whether a technical explanation comes from a presentation, organizer summary, attendee account or retrospective research. Treat advertised sessions as agenda evidence. Personal attendance, workshops completed, conversations, contributions and awards each need their own source or appropriately attributed owner account.

**Other records.** Follow the owning record and comparable entries. Check issuer and exact credential category, engagement classification and dates, original byline and publication venue, demonstrated skills, or media provenance and clearance as appropriate. Preserve the owner's account and verified dates at their actual precision.

**Imports.** Read the supplied report in full, record its origin and inspected version, extract usable claims and follow its citations. Keep a record of links and contradictions even when a conclusion is withheld. AI-generated analysis and secondary summaries are research leads. Revalidate material facts at their original source whenever available.

Use official or original sources where practical. Label snapshot dates, retrospective analysis, and gaps. Cite meaningful facts, diagrams and milestones where relevant. Scale research depth to complexity and state why a section is inapplicable or what remains unresolved.

## C. Validate

Build the [evidence and claim registers](templates/EVIDENCE_AND_CLAIMS.md) for material facts, especially ownership, contributions, deployment, metrics and recognition. Resolve source disagreement at the claim level by checking edition, version, date, attribution and definitions. Record both accounts and why one applies, or leave the claim unresolved. Separate competitive registration, attendance, building, submission, shortlisting, winning and recognition. Treat owner approval as separate from verification and record allowed reuse by surface. Flag conflicting canonical values for reconciliation instead of silently rewriting history. Use verified or clearly attributed, approved wording at the supported level of certainty.

## D. Update canonical documentation

Use the [canonical ownership map](../README.md). Before creating a record, recheck the current canonical inventory and any accessible in-flight changes for matching identities. Reconcile overlaps and adopt the existing ID when a match has appeared since intake. Update the owner first, then its indexes and approved relations. Preserve stable IDs, slugs, chapter and route anchors, historical implementations, known limitations and attribution. Map dossier sections to existing chapters instead of forcing a 27- or 25-heading migration. Keep approved engineering detail in canonical records. Reference cleared evidence IDs where useful and keep private locators outside the repository. Reapplying the same input should produce the same record identity and update only factual or authorized differences.

## E. Update public presentation

Follow the [content update playbook](CONTENT_UPDATE_PLAYBOOK.md) and [data and content flows](DATA_AND_CONTENT_FLOWS.md). Project only approved subsets into existing typed catalogs, case-study and event narratives, experience and career data, skills, writing, relationships and media registries. Selected Work highlights are explicitly curated, Explore All Work is the searchable inventory, and Engineering Case Studies provide the detailed technical narrative. Match the equivalent event and experience surfaces. Review search taxonomy, route registration, metadata, sitemap, citation targets, and linked events, challenges or projects as applicable. Use existing layouts and media rules.

## F. Synchronize portfolio assistant knowledge

When the approved assistant corpus is affected, inspect its [current data flow](DATA_AND_CONTENT_FLOWS.md#evidence-generation-eligibility-and-consistency), including public typed sources, exact Markdown passage approvals, evidence generation, retrieval and citation routes. Review entity and relationship edits and generated excerpt changes, including the eligibility and scope of each passage. Keep private dossiers out of all inputs. A Markdown edit alone does not approve an excerpt. Change the fingerprint only after reviewing intentional approved changes to the complete evidence payload. Use the existing retrieval, citation and abstention contracts. Test examples that should answer from the new evidence and examples that should withhold unsupported claims.

## G. Validate the implementation

Reopen affected docs, check links and anchors, and review the complete diff for scope, evidence, duplicates, relations, publication rights and private material. Use the [regression framework](VERIFICATION_AND_REGRESSION_FRAMEWORK.md) and [current CI commands](CI_DEPLOYMENT_AND_GIT_WORKFLOWS.md). Run canonical checks and the applicable assistant evidence checks. For public runtime edits, run the required type, lint, tests and both build targets and verify the affected pages with rendered desktop and mobile checks. Report what actually ran and distinguish scripted checks, browser observations and live deployment evidence.

## H. Publish

Confirm Git identity, local status, staged and untracked work, branches and worktrees. Fetch the intended baseline and isolate the change when local history differs. Before publishing a new record, recheck the refreshed target branch and relevant open changes for duplicate identities and relations. Reconcile any overlap before release and rerun the affected checks. Stage only reviewed paths and inspect the staged diff before the authorized commit. Use the [protected Git workflow](CI_DEPLOYMENT_AND_GIT_WORKFLOWS.md), normal pushes, and the repository checks and approvals. Stop for unmet protection requirements. After authorized publication, verify the remote commit, branch state, framework files, CI and any automatic deployment separately. Report a pending or blocked release accurately.

## I. Handoff

Record the scope and modes used, canonical IDs and relationships, examined source revisions and dates, dossier location where safe to share, evidence coverage, unresolved items and excluded private material. List actual changes and checks, remaining authorization, commit, remote and deployment state. Use the [checklist](templates/RESEARCH_PUBLICATION_CHECKLIST.md) and [AI handoff](AI_HANDOFF.md) as the starting point for the next update.
