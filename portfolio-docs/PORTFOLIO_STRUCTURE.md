# Portfolio structure

Vite builds the React application for Vercel at the root and the GitHub Pages backup under /KAUSHIK/. Route-level lazy loading separates the overview pages from long-form narratives.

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

The canonical documents here describe the information approved for the public repository. Publish runtime fields from typed data only. Keep original research, internal evidence, consent decisions and unapproved media in local excluded storage. A public artifact can support a claim about implementation without establishing job affiliation, evaluation outcomes or authority to reuse a photo.

| Record | Owner |
| --- | --- |
| Technical claims and evidence level | [Applied skills](SKILLS.md) |
| Role, ownership and handover | [Professional experience](EXPERIENCE.md) |
| Design and implemented project behavior | [Engineering project records](PROJECTS.md) |
| Event participation and writing attribution | [Community and events](COMMUNITY_AND_EVENTS.md) |
| Award, certification, training or simulation type | [Credentials](CREDENTIALS.md) |
| Approved visual provenance | [Media inventory](MEDIA_ASSETS.md) |

The local implementation moves technical writing to `/writing`, with a redirect from the earlier `/#writing` address. Each publication keeps its original venue and byline, and links to its associated event or project where available. The global footer provides entry points to writing, Signal Daily, professional records and public profiles.

The desktop and compact header menus link to `/#education`. The homepage `/#contact` anchor lands on the email invitation within the footer. Detail pages with contact keep a compact email row, and all public routes share one Connect group for GitHub, LinkedIn, Medium and Dev.to.
