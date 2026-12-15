# Portfolio knowledge base

The portfolio shares my technical work, community experience and learning through [the live site](https://kaaush.vercel.app/). The published engineering case studies, event narratives and professional journey use stable records across the website and this repository.

## Documentation map

- [Public profile](PERSONAL_PROFILE.md)
- [Experience](EXPERIENCE.md)
- [Projects](PROJECTS.md)
- [Applied skills](SKILLS.md)
- [Technology Events and Community Meetups](COMMUNITY_AND_EVENTS.md)
- [Credentials](CREDENTIALS.md)
- [Media](MEDIA_ASSETS.md)
- [Site structure](PORTFOLIO_STRUCTURE.md)
- [Signal Daily](NEWSLETTER_ARCHITECTURE.md)

## Who owns each fact

| Content | Canonical owner | Public projection |
| --- | --- | --- |
| Profile, positioning and contact | [PERSONAL_PROFILE.md](PERSONAL_PROFILE.md) | `src/data/publicProfile.ts`, `src/data/socialProfileLinks.ts` |
| Project scope, work and limitations | Individual files in [projects/](projects/), indexed by [PROJECTS.md](PROJECTS.md) | `src/data/projectCatalog.ts`, `src/data/case-studies/<slug>.json` |
| Events and participation | Individual files in [events/](events/), indexed by the [event matrix](events/presentation-matrix.md) | `src/data/eventCatalog.ts`, `src/data/event-narratives/<slug>.json` and the existing challenge mapping |
| Roles, training and simulations | Individual files in [experience/](experience/), indexed by [EXPERIENCE.md](EXPERIENCE.md) | `src/data/experiences.ts`, `src/data/experienceNarratives.ts` |
| Education, standalone credentials and achievement index | [CREDENTIALS.md](CREDENTIALS.md). Related event, project or experience records own the account of the work and outcome. | `src/data/careerRecords.ts` |
| Skill classification and writing | [SKILLS.md](SKILLS.md) and the publication inventory in [COMMUNITY_AND_EVENTS.md](COMMUNITY_AND_EVENTS.md) | `src/data/skillEvidence.ts` and `src/data/publications.ts` |
| Visual permissions and site behavior | [MEDIA_ASSETS.md](MEDIA_ASSETS.md), [PORTFOLIO_STRUCTURE.md](PORTFOLIO_STRUCTURE.md) and [NEWSLETTER_ARCHITECTURE.md](NEWSLETTER_ARCHITECTURE.md) | Approved assets and the relevant site components. Editions come from the separately approved Signal Daily export. |

Master inventories link to the owning record for detail. A public website summary or assistant excerpt is a projection of the approved record. Correct the owning record first when a fact changes.

## Review and publish an update

1. Keep owner-supplied drafts, original certificates, unredacted photos and consent records outside the repository and build. Record the intended slug, first-person statement, source or issuer, date, project or event relationship, verification status and proposed public wording. For media, include creator, permission scope, intended crop, caption and alt text.
2. Review the evidence and choose which facts can be published. Preserve the distinction between organizer material, first-person participation, independently documented outcomes and unconfirmed details. Save approved facts in the owning record using the existing identity, template and headings. Link the record from its existing master inventory.
3. Project only the approved web fields into the mapped data module. Preserve slugs and use the public detail route for citations. Update related registries when the relationship changes. See [Media intake](MEDIA_ASSETS.md#media-intake) for asset destinations.
4. The assistant reads the shared published records. After changing approved case-study or event chapters, regenerate with `node scripts/build-assistant-evidence.mjs`. A Markdown-only excerpt needs a specific approval in `scripts/assistant-canonical.mjs`. Review generated excerpts and the full assistant fingerprint before accepting a change. Keep raw Markdown and intake files outside browser assets.
5. Run `node scripts/build-assistant-evidence.mjs --check`, `node --test tests/canonical-content.test.mjs`, `node tests/assistant-acceptance.mjs --check` and both builds. Verify the visible content, public citations and their links before publishing. Send any unresolved source conflict back for review.

## Historical execution roadmap

The 31 task identifiers and definitions below are preserved from the original roadmap.

| Task | Definition |
| --- | --- |
| 00.1 | Framework initialization |
| 01.1 | Personal profile and identity |
| 01.2 | Target roles and professional interests |
| 01.3 | Public information boundaries |
| 02.1 | GitHub project discovery and inventory |
| 02.2 | Project classification and prioritization |
| 02.3 | Individual engineering case studies |
| 02.4 | Selected Work and archive placement |
| 02.5 | Project-specific media requirements |
| 03.1 | Individual professional experience case studies |
| 03.2 | Technical skills and expertise mapping |
| 03.3 | Hackathons and competitive participation |
| 03.4 | Achievements and recognition |
| 04.1 | Technology events and community engagement |
| 04.2 | LinkedIn posts and event reflections |
| 04.3 | Technical writing and insights |
| 04.4 | Education and certifications |
| 05.1 | Professional summary and positioning |
| 05.2 | Contact and collaboration information |
| 05.3 | Media asset inventory and production |
| 05.4 | Cross-document consistency review |
| 05.5 | Evidence and approval validation |
| 05.6 | GitHub documentation synchronization |
| 06.1 | Selected Work — Level 1 |
| 06.2 | Explore All Work — Level 2 |
| 06.3 | Engineering Case Studies — Level 3 |
| 06.4 | Experience detail pages |
| 06.5 | Evidence-backed skills section |
| 06.6 | Community, events and writing sections |
| 06.7 | Portfolio assistant synchronization |
| 06.8 | Final visual and functional validation |

## Historical Phase 06 release

| Milestone | Current state |
| --- | --- |
| 06A | Experience audit and source inventory recorded |
| 06B | Owner-supplied role and submission updates recorded |
| 06C | Canonical experience, training, event and project records reconciled in the candidate |
| 06D | Professional journey, role pages and the challenge journey implemented in the candidate |
| 06E | Application, editorial, media and publication checks recorded in the release review |
| 06F | Published. GitHub Actions and Vercel production verified for source commit `9d5bb3d52e5f13d0bfd47fbf5a5f568a0e7b22ca`. |

## Historical follow-up milestones

| Phase | Repository outcome |
| --- | --- |
| 07 · Technical skills | The homepage uses the original nine skill categories. The skills record owns the links to demonstrated work, training and community exposure. |
| 08 · Education and credentials | Education, credential and achievement presentation share the reviewed public records. Credential cards identify their record type. |
| 09 · Writing | The writing archive links authored publications and guides to their original venues and records supported event and project relationships. |
| 10 · Profile | The homepage, canonical metadata and profile documentation use the AI Software Engineer title and a first-person introduction. |
| 11 · Media | Existing visuals are preserved. The Granular Git Commit Push case study has a source-grounded workflow figure. New photos and sensitive captures require clearance. |
| 12 · Knowledge base | Skills, credentials, writing and site structure records document content ownership and reuse. Public documentation remains separate from local source research. |
| 13 · Website refinement | The local owner-review candidate restores the Skills layout and refines the event and achievement presentation. Writing remains reachable from Achievements. |
| 14 · Assistant | Deterministic answers use current public catalog summaries and role records. Existing provider policy, fallback and limits remain in place. |
| 15 · Final acceptance | The current design refinements are for local owner review. A future publication requires separate authorization and production verification. |

Historical affiliation, official outcome and media permissions remain open where the owning record lacks acceptable evidence.
