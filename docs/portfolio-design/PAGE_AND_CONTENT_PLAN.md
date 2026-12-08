# Pages and content

`src/App.tsx` owns React Router routes. `Navigation` keeps the KY home link, a centered desktop capsule, a compact disclosure on mobile and a Signal Daily link. The capsule follows Home, Experience, Skills, Projects, Certificates, Achievements and Contact. The mobile disclosure and homepage Scroll Index also include Education. The assistant floats at the lower-right.

The same header provides the Light/Dark switch and independent comet pause button on all routes. Light is the default and an explicit selection carries across routes and refreshes. [Appearance and motion controls](KAUSHIK_DESIGN_SYSTEM.md#appearance-preference)

| Destination | Component and content |
| --- | --- |
| `/#home` | `HeroSection` with introduction, portrait and optional personal reel, CTAs and social links. The former `/#about` and `/#FeaturedInSection` anchors map here. |
| `/#projects` | `ProjectsSection` with six Selected Work records in configured order. Missing image files use the card fallback. |
| `/#experience` | `ExperienceSection` with roles and challenge entry |
| `/#skills` | `SkillsSection` with a nine-category skills inventory |
| `/#education`, `/#certifications`, `/#achievements` | Original education, credential and achievement sections |
| `/#contact` | Warm `GetInTouchSection` with the existing invitation and five contact links |
| `/projects` | `ProjectsArchive`, 45 project summaries with query-based search, six filter dimensions and sorting |
| `/project/:slug` | `ProjectDetail`, conditional engineering sections, permitted public references and optional confirmed media |
| `/experience/:slug` | `ExperienceDetail` and existing role evidence |
| `/experience/challenge-participation`, `/challenges/:slug` | `ChallengeOverview`, `ChallengeDetail` and typed evidence links |
| `/newsletter`, `/newsletter/:slug` | `NewsletterPage` in `SignalDaily`, published editions only |

The home page follows hero, experience, skills, projects, education, certifications, achievements and contact. The archived About layout belongs to the earlier design. The project archive and Signal Daily use their own routes and omit the shared contact footer.

Use the [project showcase guide](PROJECT_SHOWCASE.md) for taxonomy, archive state, media rules and the route matrix.
