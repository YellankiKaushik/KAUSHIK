# Pages and content

`src/App.tsx` owns React Router routes. `Navigation` keeps the KY home link, a centered desktop capsule, a compact disclosure and a Signal Daily link. Both menus follow Home, Experience, Skills, Projects, Events, Education, Certificates, Achievements and Contact. Education shares its active state with the homepage Scroll Index. The capsule uses the disclosure below 79rem to fit the labels. The assistant floats at the lower-right.

The same header provides the Light/Dark switch and MiniMe mouse-tracking control on all routes. Appearance and MiniMe preferences persist independently. Golden Comet starts automatically when eligible. [Appearance and motion controls](KAUSHIK_DESIGN_SYSTEM.md#appearance-preference)

| Destination | Component and content |
| --- | --- |
| `/#home` | `HeroSection` with introduction, portrait and optional personal reel, CTAs and social links. The former `/#about` and `/#FeaturedInSection` anchors map here. |
| `/#projects` | `ProjectsSection` with six Selected Work records in configured order. Missing image files use the card fallback. |
| `/#experience` | `ExperienceSection` with roles and challenge entry |
| `/#skills` | `SkillsSection` with a nine-category skills inventory |
| `/#community` | `CommunitySection` with four featured events |
| `/#education`, `/#certifications`, `/#achievements` | Education, credential categories and achievement milestones |
| `/#contact` | Contact invitation and direct email within the global footer |
| `/projects` | `ProjectsArchive`, 45 project summaries with query-based search, six filter dimensions and sorting |
| `/project/:slug` | `ProjectDetail`, conditional engineering sections, permitted public references and optional confirmed media |
| `/events` | `EventsArchive`, 34 public event summaries with seven filter dimensions |
| `/event/:slug` | `EventDetail`, event context, deep-linked narrative chapters and public references |
| `/experience/:slug` | `ExperienceDetail` and existing role evidence |
| `/experience/challenge-participation`, `/challenges/:slug` | `ChallengeOverview`, `ChallengeDetail` and typed evidence links |
| `/newsletter`, `/newsletter/:slug` | `NewsletterPage` in `SignalDaily`, published editions only |
| `/writing` | Lazy-loaded authored articles, guides and event reflections. `/#writing` redirects here on both hosting bases. |

The homepage closes with achievements and a single footer surface. Its Get in Touch invitation and email action lead into Explore, Community, Professional and Connect. Connect holds GitHub, LinkedIn, Medium and Dev.to. Project, experience, challenge and event details keep a compact email row within the same footer. Archives, Technical Writing and Signal Daily share the navigation footer and link to the homepage contact anchor.

Use the [project showcase guide](PROJECT_SHOWCASE.md) for taxonomy, archive state, media rules and the route matrix.
