# Portfolio structure

Vite builds the React application for Vercel at the root and supports the GitHub Pages base under `/KAUSHIK/`. Route-level lazy loading separates the overview pages from long-form narratives.

| Surface | Route | Editorial source |
| --- | --- | --- |
| Selected work | /#projects | [Project inventory](PROJECTS.md) |
| Project archive | /projects | [Engineering case studies](PROJECTS.md) |
| Technology Events and Community Meetups | /events | [Event presentation](events/presentation-matrix.md) |
| Professional journey | /experience | [Experience inventory](EXPERIENCE.md) |
| Challenges and participation | /experience/challenge-participation | [Competition relationships](COMMUNITY_AND_EVENTS.md) |
| Signal Daily | /newsletter | [Newsletter architecture](NEWSLETTER_ARCHITECTURE.md) |
| Technical Writing and Reflections | /writing | [Community and events](COMMUNITY_AND_EVENTS.md) |

[Design and implementation guides](../docs/portfolio-design/README.md)

## Content ownership and public boundaries

The canonical documents describe information approved for the repository. The website uses selected fields from typed data and approved assistant excerpts. Keep original research, internal evidence, consent decisions and unapproved media outside the repository and build. A public artifact can support a claim about implementation without establishing job affiliation, evaluation outcomes or authority to reuse a photo.

| Record | Owner |
| --- | --- |
| Technical implementation and evidence | Owning [project](PROJECTS.md) or [experience](EXPERIENCE.md) record, indexed by [skill](SKILLS.md) |
| Role, ownership and handover | [Professional experience](EXPERIENCE.md) |
| Design and implemented project behavior | [Engineering project records](PROJECTS.md) |
| Event participation and writing attribution | Individual [event record](events/presentation-matrix.md) or [writing inventory](COMMUNITY_AND_EVENTS.md#authored-writing-and-event-reflections) |
| Award, certification, training or simulation type | [Credentials](CREDENTIALS.md) |
| Approved visual provenance | [Media inventory](MEDIA_ASSETS.md) |

The local implementation moves technical writing to `/writing`, with a redirect from the earlier `/#writing` address. Each publication keeps its original venue and byline, and links to its associated event or project where available. The global footer provides entry points to writing, Signal Daily, professional records and public profiles.

The desktop and compact header menus link to `/#education`. The homepage `/#contact` anchor lands on the email invitation within the footer. Detail pages with contact keep a compact email row, and all public routes share one Connect group for GitHub, LinkedIn, Medium and Dev.to.

The full project archive supports search by project, technology, or event, along with filters and sorting.

The Portfolio Assistant answers from approved public evidence in the browser. Visitor questions and transcripts stay in the tab. The browser uses no external inference.
