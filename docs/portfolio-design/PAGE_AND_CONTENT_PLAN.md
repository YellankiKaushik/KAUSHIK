# Pages and content

`src/App.tsx` owns React Router routes. `Navigation` keeps the KY home link, a centered desktop capsule, a compact disclosure on mobile and Signal Daily on the right. The capsule follows Home, Experience, Skills, Projects, Certificates, Achievements and Contact. The mobile disclosure also includes About Me and Education. The assistant floats at the lower-right.

| Destination | Component and content |
| --- | --- |
| `/#home` | `HeroSection` with a compact introduction, original portrait, two CTAs and social links |
| `/#about` | `FeaturedInSection` with a first-person introduction and three practice cards linked to case studies. Legacy `/#FeaturedInSection` scrolls here through `ScrollToTop`. |
| `/#projects` | `ProjectsSection` with six image-ready projects in source order |
| `/#experience` | `ExperienceSection` with roles and challenge entry |
| `/#skills` | `SkillsSection` with four capability themes in a two-column layout, project proof and a collapsed nine-category inventory |
| `/#education`, `/#certifications`, `/#achievements` | Original education, credential and achievement sections |
| `/#contact` | Warm `GetInTouchSection` with the existing invitation and five contact links |
| `/project/:slug` | `ProjectDetail`, evidence, case study and optional confirmed media |
| `/experience/:slug` | `ExperienceDetail` and existing role evidence |
| `/experience/challenge-participation`, `/challenges/:slug` | `ChallengeOverview`, `ChallengeDetail` and typed evidence links |
| `/newsletter`, `/newsletter/:slug` | `NewsletterPage` in `SignalDaily`, published editions only |

The home page starts with the hero and About Me, then continues through work, experience, skills and credentials. The contact section is the page ending. Portfolio documentation and chatbot knowledge retain the underlying biographical record.
