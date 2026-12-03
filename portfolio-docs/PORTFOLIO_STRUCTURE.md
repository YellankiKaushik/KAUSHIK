# Portfolio structure, design and codebase

## Contents

- [Portfolio purpose and overview](#portfolio-overview)
- [Website information architecture](#implementation-map)
- [Three-level project presentation](#three-level-project-presentation)
- [Design system and branding](#design-system)
- [Codebase and integration reference](#codebase-reference)
- [Implementation and validation procedures](#implementation-and-validation)

<a name="portfolio-overview"></a>

## Portfolio purpose and overview

The portfolio presents evidence of software engineering, AI work and professional contributions. Canonical personal positioning is owned by the [Personal Profile](PERSONAL_PROFILE.md#profile-kaushik-yellanki). The following overview preserves earlier extracted observations, including Signal Daily facts checked on 25 October 2026. Reconcile source snapshots before relying on their “current” descriptions.

### Evidence Status

EXTRACTED from repository evidence, with gaps and ambiguity marked.

### Repository Sources

- `README.md`
- `index.html`
- `src/pages/Index.tsx`
- `src/components/HeroSection.tsx`
- `src/components/FeaturedInSection.tsx`
- `src/components/ExperienceSection.tsx`
- `src/components/ProjectsSection.tsx`
- `src/components/SkillsSection.tsx`
- `src/components/EducationSection.tsx`
- `src/components/CertificationsSection.tsx`
- `src/components/AchievementsSection.tsx`
- `src/components/GetInTouchSection.tsx`
- `src/data/portfolioKnowledge.ts`
- `src/data/projects.ts`
- `src/data/experiences.ts`
- `src/data/challenges.ts`
- `docs/FINAL_PORTFOLIO_REBUILD_REPORT.md`

### Earlier portfolio identity

EXTRACTED:

- Name: Kaushik Yellanki.
- Display name in knowledge base: Kaushik.
- Positioning: AI Systems Builder and Software Developer.
- Location: India.
- Education identity: Computer Science graduate from India.
- Main value statement: builds practical AI-powered products, full-stack applications, dashboards, automation tools, and secure AI integrations.

### Earlier homepage story

The current homepage presents Kaushik as a practical AI/software builder with:

- a direct hero identity and CTA row;
- an About Me section framed around builder mindset, what he builds, and direction;
- professional and challenge participation experience;
- categorized skills;
- a project showcase with detail pages;
- education;
- certifications;
- achievements;
- contact, writing, GitHub, and LinkedIn links;
- a floating portfolio assistant for recruiter questions.
- a Signal Daily section after Contact, with a deliberately empty public edition catalog and disabled email signup;
- `/newsletter` archive and `/newsletter/:slug` source-attributed reader routes.

Technical reader/deployment behavior was verified separately on 25 October 2026; this does not approve unreviewed personal claims elsewhere in this file. [Newsletter architecture and maintenance](NEWSLETTER_ARCHITECTURE.md) separates portfolio fact authority from Signal Daily's editorial approval/export authority. No real edition or provider email was published during this synchronization.

### Major Portfolio Sections

EXTRACTED:

- Navigation
- Hero
- About Me
- Professional Experience
- Challenge & Participation Experience
- Skills & Expertise
- Projects
- Education
- Professional Certifications
- Achievements
- Get in Touch
- Portfolio Assistant
- Project detail pages
- Experience detail pages
- Challenge detail pages

### Primary Content Themes

EXTRACTED:

- Practical AI systems.
- Full-stack applications.
- Secure AI integrations.
- Dashboards and data visualization.
- Automation tools.
- NLP and AI-assisted workflows.
- Agricultural and civic decision-support prototypes.
- Time-bound AI/software building.
- Proof-of-work through GitHub, live demos, certifications, challenge pages, and writing links.

### Strengths noted in the earlier audit

EXTRACTED / INFERRED from repository structure:

- The portfolio has structured project detail routes rather than only short cards.
- Project data includes problem, solution, results, highlights, technologies, and links.
- Challenge participation has dedicated data and routes, including verified and needs-details status.
- The chatbot includes explicit safe and unsafe claim boundaries.
- Contact and outbound portfolio actions are tracked.
- Metadata has been updated for Vercel production URL and AI systems builder positioning.
- The portfolio does not host or maintain a canonical resume; job-specific resumes are managed separately outside this repository.

### Important Draft Caveat

NEEDS VERIFICATION:

- Some repository content may already be generated or copied from earlier Codex work.
- Generated code/data should not be treated as personal truth until Kaushik reviews it.
- Metrics or outcomes present in the repo should be verified before being made more prominent.

### Most Important Manual Review Areas

- Project ownership and case-study depth.
- Project metrics and outcomes.
- Experience dates and proof links.
- Challenge participation proof links.
- Missing project screenshots.
- Missing project article links.
- Whether hidden projects should remain hidden, be expanded, or be removed from future portfolio surfaces.

<a name="implementation-map"></a>

## Website information architecture, homepage and routes

The [repository snapshot](README.md#repository-snapshot) and later source checks identify the current local starting point. The implementation mapping below includes original audit observations. Sections describing legacy components, media gaps or earlier SEO behavior remain historical unless checked at a stated revision.

[Navigation](#navigation) · [Homepage](#homepage-hero) · [Experience detail](#professional-experience) · [Competitive events](#challenge-detail-pages) · [Skills](#skills) · [Projects](#projects) · [SEO](#metadata-and-seo) · [Assistant](#ai-portfolio-assistant)

### Evidence Status

EXTRACTED from implementation files.

### Repository Sources

- `src/App.tsx`
- `src/pages/Index.tsx`
- `src/pages/ProjectDetail.tsx`
- `src/pages/ExperienceDetail.tsx`
- `src/pages/ChallengeOverview.tsx`
- `src/pages/ChallengeDetail.tsx`
- `src/components/*`
- `src/data/*`
- `src/utils/*`
- `api/*`
- `index.html`
- `public/*`

### Signal Daily reader mapping (25 October 2026)

The homepage's `SignalDailySection` follows `#contact` in `src/pages/Index.tsx` and exposes `#newsletter`. `src/components/SignalDaily.tsx` implements that section, the `NewsletterPage` archive at `/newsletter` and detail at `/newsletter/:slug`; routes live in `src/App.tsx`. The fixed navbar remains unchanged; the section's archive CTA supplies navigation.

`src/data/newsletters.json` is the static public catalog and remains `[]`. Search matches title/intro; topics come from catalog entries. Missing slugs display an absent-edition message. Newsletter metadata uses `src/utils/seo.ts`; detail text comes only from the matching exported edition. Signup is disabled while `VITE_BUTTONDOWN_USERNAME` is unset. Source authority, content-to-code mapping, publishing and deployment are in [NEWSLETTER_ARCHITECTURE.md](NEWSLETTER_ARCHITECTURE.md). This technical inventory does not approve personal facts or newsletter content.

### Navigation

#### Knowledge Domain

- [Portfolio overview](#portfolio-overview)
- `PORTFOLIO_STRUCTURE.md`

#### Current Implementation

- `src/components/Navigation.tsx`
- `src/pages/Index.tsx`

#### Current Purpose

Provides fixed top navigation across homepage sections with active-section tracking and smooth scrolling.

#### Content Flow

Navigation labels are hardcoded in `navItems` inside `Navigation.tsx`.

#### Notes

Nav includes Home, Experience, Skills, Projects, Education, Certificates, Achievements, and Contact.

### Homepage Hero

#### Knowledge Domain

- `PERSONAL_PROFILE.md`
- [Professional summary variants](PERSONAL_PROFILE.md#summary-variants)
- [Contact and links](PERSONAL_PROFILE.md#professional-contact)

#### Current Implementation

- `src/components/HeroSection.tsx`
- `src/assets/profile.jpeg`
- `src/utils/analytics.ts`

#### Current Purpose

Communicates identity, title, value statement, profile image, and primary CTAs.

#### Content Flow

Hero content is hardcoded inside `HeroSection.tsx`.

#### Notes

Hero includes GitHub, LinkedIn, and Email buttons.

### About Me

#### Knowledge Domain

- `PERSONAL_PROFILE.md`
- [Professional summary variants](PERSONAL_PROFILE.md#summary-variants)

#### Current Implementation

- `src/components/FeaturedInSection.tsx`
- `src/pages/Index.tsx`
- `src/data/portfolioKnowledge.ts`

#### Current Purpose

Summarizes builder mindset, what Kaushik builds, and future direction.

#### Content Flow

Visible content comes from a local `featuredHighlights` array in `FeaturedInSection.tsx`. Similar but not identical positioning data exists in `src/data/portfolioKnowledge.ts`.

#### Notes

Section id is `FeaturedInSection`, while the visible heading is About Me.

### Professional Experience

#### Knowledge Domain

- `EXPERIENCE.md`
- [Competitive participation](COMMUNITY_AND_EVENTS.md#competitive-participation)

#### Current Implementation

- `src/data/experiences.ts`
- `src/components/ExperienceSection.tsx`
- `src/pages/ExperienceDetail.tsx`
- `src/pages/ChallengeOverview.tsx`
- `src/pages/ChallengeDetail.tsx`

#### Current Purpose

Displays professional, program, community, and challenge-track experience with detail pages and proof links where available.

#### Content Flow

`ExperienceSection.tsx` maps `experiences` from `src/data/experiences.ts`. Standard experience records route to `/experience/:slug`. The challenge record uses `detailRoute: "/experience/challenge-participation"`.

#### Notes

Challenge participation is explicitly not employment.

### Challenge Detail Pages

#### Knowledge Domain

- [Competitive participation](COMMUNITY_AND_EVENTS.md#competitive-participation)
- `PROJECTS.md`
- [Achievements and recognition](CREDENTIALS.md#achievements-and-recognition)

#### Current Implementation

- `src/data/challenges.ts`
- `src/pages/ChallengeOverview.tsx`
- `src/pages/ChallengeDetail.tsx`
- `src/data/projects.ts`

#### Current Purpose

Organizes challenge proof, verified/needs-details status, proof links, and related project links.

#### Content Flow

`sortedChallenges` from `src/data/challenges.ts` drives overview and detail routes. Related project cards are resolved via `relatedProjectSlug`.

#### Notes

Proof links render only when URL fields are present.

### Skills

#### Knowledge Domain

- `SKILLS.md`

#### Current Implementation

- `src/components/SkillsSection.tsx`
- `src/data/portfolioKnowledge.ts`

#### Current Purpose

Displays skill categories and tags.

#### Content Flow

Visible skill categories are hardcoded in `SkillsSection.tsx`. The chatbot uses a separate skills object in `portfolioKnowledge.ts`.

#### Notes

These duplicate sources should be synchronized carefully in future updates.

### Projects

The local source at `3c54ee9ce16ec4963e7bd27f1e6b2c0435194206` shows six projects in Selected Work, ten listed at `/projects`, and detail lookup by slug across all ten records. The archive maps its configured set to cards. Future archive requirements include filtering and approved media. Record current and approved placements independently. [Project presentation architecture](README.md#fixed-project-presentation-architecture) · [Project case-study template](README.md#project-case-study)

#### Knowledge Domain

- `PROJECTS.md`
- [Competitive participation](COMMUNITY_AND_EVENTS.md#competitive-participation)
- `MEDIA_ASSETS.md`

#### Current Implementation

- `src/data/projects.ts`
- `src/components/ProjectsSection.tsx`
- `src/pages/ProjectsArchive.tsx`
- `src/pages/ProjectDetail.tsx`
- `src/data/challenges.ts`
- `public/sitemap.xml`

#### Current Purpose

Shows selected projects on the homepage, configured archive entries at `/projects`, and detail pages for known project slugs.

#### Content Flow

`projects.ts` derives `selectedProjects` from `visible !== false` and derives `archiveProjects` from `archive ?? (visible !== false)`. Both sort by `order`. `ProjectsSection.tsx` renders Selected Work, and `ProjectsArchive.tsx` renders the archive. Project links use `/project/:slug`.

`ProjectDetail.tsx` finds a project by `slug` and renders available fields.

#### Notes

The four records excluded from Selected Work are included in the current archive and retain their detail routes.

### Education

#### Knowledge Domain

- [Academic qualifications](CREDENTIALS.md#academic-qualifications)

#### Current Implementation

- `src/components/EducationSection.tsx`
- `src/data/portfolioKnowledge.ts`

#### Current Purpose

Shows academic background, scores, and coursework.

#### Content Flow

Visible content comes from a local `education` array in `EducationSection.tsx`. Chatbot education comes from `portfolioKnowledge.ts`.

#### Notes

Sources are currently duplicated but mostly consistent.

### Certifications

#### Knowledge Domain

- [Professional certifications](CREDENTIALS.md#professional-certifications)

#### Current Implementation

- `src/components/CertificationsSection.tsx`
- `src/data/portfolioKnowledge.ts`

#### Current Purpose

Shows credential cards with links in a carousel.

#### Content Flow

Visible certifications are hardcoded in `CertificationsSection.tsx`. Chatbot certifications are duplicated in `portfolioKnowledge.ts`.

#### Notes

Future updates must update both sources unless data is centralized.

### Achievements

#### Knowledge Domain

- [Achievements and recognition](CREDENTIALS.md#achievements-and-recognition)
- [Competitive participation](COMMUNITY_AND_EVENTS.md#competitive-participation)

#### Current Implementation

- `src/components/AchievementsSection.tsx`
- `src/data/portfolioKnowledge.ts`
- `src/data/challenges.ts`

#### Current Purpose

Shows recognition, writing, community, and documentation achievements.

#### Content Flow

Visible achievements are hardcoded in `AchievementsSection.tsx`. Chatbot achievements are duplicated in `portfolioKnowledge.ts`.

#### Notes

Achievement objects in the visible component include descriptions; `portfolioKnowledge.ts` stores title/year/link only.

### Contact

#### Knowledge Domain

- [Contact and links](PERSONAL_PROFILE.md#professional-contact)
- [Services and collaboration](PERSONAL_PROFILE.md#services-and-collaboration)

#### Current Implementation

- `src/components/GetInTouchSection.tsx`
- `src/components/HeroSection.tsx`
- `src/utils/analytics.ts`

#### Current Purpose

Provides contact, social, and writing CTAs and tracks interactions.

#### Content Flow

Contact items are hardcoded in `GetInTouchSection.tsx` and duplicated in `HeroSection.tsx` and `portfolioKnowledge.ts`.

#### Notes

The portfolio does not host or maintain a canonical resume. Job-specific resumes are managed outside this repository.

### Footer

#### Knowledge Domain

MISSING.

#### Current Implementation

No dedicated footer component was identified.

#### Current Purpose

MISSING.

#### Content Flow

MISSING.

#### Notes

Contact section acts as the closing section.

### Portfolio Document Boundary

#### Knowledge Domain

- [Contact and links](PERSONAL_PROFILE.md#professional-contact)
- `PERSONAL_PROFILE.md`

#### Current Implementation

No implementation surface remains.

#### Current Purpose

The portfolio is a stable professional showcase. Job-specific resumes are managed separately outside the repository.

#### Content Flow

No portfolio code should define, link, download, track, notify, or store a canonical resume.

#### Notes

Do not add resume CTAs, assets, notification APIs, or repository-side resume configuration.

### Metadata And SEO

#### Knowledge Domain

- [Codebase reference](#codebase-reference)
- `PERSONAL_PROFILE.md`
- [Professional summary variants](PERSONAL_PROFILE.md#summary-variants)
- [Contact and links](PERSONAL_PROFILE.md#professional-contact)

#### Current Implementation

- `index.html`
- `src/utils/seo.ts`
- `src/pages/Index.tsx`
- `src/pages/ChallengeOverview.tsx`
- `src/pages/ChallengeDetail.tsx`
- `public/sitemap.xml`
- `public/robots.txt`
- `public/site.webmanifest`

#### Current Purpose

Defines static and route-level discoverability metadata.

#### Content Flow

Base metadata is static in `index.html`. Some route descriptions are updated at runtime through `setPageSeo`.

#### Notes

Project and experience dynamic pages do not appear to set route-specific metadata.

### AI Portfolio Assistant

#### Knowledge Domain

- All portfolio content docs
- [Codebase reference](#codebase-reference)

#### Current Implementation

- `src/components/PortfolioChatbot.tsx`
- `src/utils/portfolioChatbotEngine.ts`
- `src/data/portfolioKnowledge.ts`
- `api/portfolio-chat.ts`
- `docs/VERCEL_OPENROUTER_SETUP.md`

#### Current Purpose

Answers recruiter questions from verified local portfolio knowledge, optionally rewritten by OpenRouter.

#### Content Flow

Visitor question -> local deterministic answer -> category -> AI usage gate -> optional API rewrite -> local fallback on failure.

#### Notes

The verified local answer is the source of truth for chatbot responses.

<a name="three-level-project-presentation"></a>

## Three-level project presentation architecture

The fixed requirements are **Selected Work → Explore All Work → Engineering Case Study**. Record existing behavior and approved future placement separately. [Canonical requirements](README.md#fixed-project-presentation-architecture) · [Local project implementation](#projects) · [Project records](PROJECTS.md)

<a name="design-system"></a>

## Design system, visual identity and branding

Preserve the black-and-amber identity, typography conventions, accessible interactions and restrained motion. This retained design reference reflects earlier extraction. Apply the current [design guidance](../docs/portfolio-design/README.md) before a separately authorized implementation change.

### Evidence Status

EXTRACTED from source files and stylesheets. This is documentation only, not a redesign proposal.

### Repository Sources

- `src/index.css`
- `tailwind.config.ts`
- `src/components/Navigation.tsx`
- `src/components/HeroSection.tsx`
- `src/components/FeaturedInSection.tsx`
- `src/components/ExperienceSection.tsx`
- `src/components/ProjectsSection.tsx`
- `src/components/SkillsSection.tsx`
- `src/components/EducationSection.tsx`
- `src/components/CertificationsSection.tsx`
- `src/components/AchievementsSection.tsx`
- `src/components/GetInTouchSection.tsx`
- `src/components/PortfolioChatbot.tsx`
- `src/components/CursorGlow.tsx`

### Visual Direction

The portfolio uses a dark, glassmorphism-heavy visual language with warm orange/accent gradients, translucent cards, glow effects, and animated entrances.

### Typography

- Sans font: Inter.
- Display font: Playfair Display.
- Headings use `font-display`, bold weight, and tight tracking.
- Body uses Inter through Tailwind `font-sans`.

### Theme And Colors

Configured in `tailwind.config.ts`:

- Background: `#0F0A0A`
- Dark background: `#130606`
- Primary light: `#FF8A50`
- Primary: `#FF6B35`
- Primary dark: `#E55527`
- Accent light: `#FFA64D`
- Accent: `#FF8A50`
- Accent dark: `#E55527`

### Layout Patterns

- Main content uses `container mx-auto` with max widths such as `max-w-6xl` or `max-w-5xl`.
- Homepage sections use vertical spacing around `py-8` to `py-12`.
- Cards use `glass-card`.
- Navigation uses `glass-nav`.
- Most major sections include a subtle absolute gradient background overlay.
- Detail pages use a large central glass card.

### Card Patterns

`glass-card` combines:

- backdrop blur;
- translucent white background;
- border;
- shadow;
- rounded corners;
- transition effects.

Repeated cards are used for:

- About highlights.
- Experience entries.
- Skill categories.
- Project cards.
- Education entries.
- Certification cards.
- Achievement entries.
- Contact buttons.
- Chatbot shell.

### Animation And Interactions

Animation library:

- Framer Motion.

Patterns:

- Fade-in on page load.
- Section/cards animate while entering viewport.
- Cards lift/glow on hover.
- Certification carousel uses `AnimatePresence`, direction-aware slide variants, drag gestures, arrow controls, and dots.
- Navigation active section uses `motion.div` with `layoutId="activeTab"`.
- Cursor custom glow is globally mounted.

Reduced motion:

- `src/index.css` includes a `prefers-reduced-motion: reduce` media rule that reduces animation and transition durations and removes hover transform.

### Responsive Conventions

- Mobile-first Tailwind utilities.
- Hero switches from stacked/mobile to two-column layout at `md`.
- Project grid uses one column mobile and two columns from `md`.
- Contact grid adapts from one column to two, three, and six columns.
- Nav uses horizontal overflow and compact pills.
- Certification carousel shows grid cards and remains swipe/drag capable.

### Tone Of Writing

Current tone is:

- professional;
- builder-focused;
- recruiter-friendly;
- pragmatic;
- careful about proof and missing facts;
- focused on practical systems rather than abstract claims.

The chatbot and knowledge base explicitly avoid inflated claims.

### Recurring Visual Motifs

- Warm orange glow.
- Dark background.
- Translucent glass panels.
- Rounded pills for tags.
- Icon-and-text CTA buttons.
- Profile photo in a circular frame with accent border/shadow.
- Skill/project tags with gradient/accent backgrounds.

### Component Conventions

- `lucide-react` icons are used for CTAs and section affordances.
- Data-driven sections map arrays into cards.
- Detail pages use reusable section blocks driven by optional data fields.
- External links include `target="_blank"` and `rel="noopener noreferrer"`.
- Analytics events are attached to significant clicks.

### Styling Architecture

- Tailwind classes are the primary styling mechanism.
- Theme extension is in `tailwind.config.ts`.
- Global base styles and custom utilities are in `src/index.css`.
- shadcn config is in `components.json`.

### Design Libraries

- Tailwind CSS.
- tailwindcss-animate.
- shadcn/Radix-style UI scaffold.
- Framer Motion.
- Lucide React.

### Branding Notes

- Initials logo button uses `KY`.
- Brand name appears as Kaushik Yellanki.
- Site name in metadata is Kaushik Yellanki Portfolio.
- Earlier source copy used AI Systems Builder & Software Developer. Canonical title and reuse permissions are recorded in [Personal Profile](PERSONAL_PROFILE.md#profile-kaushik-yellanki).

### Missing Information

- Formal brand guidelines.
- Approved color tokens beyond current implementation.
- Logo usage rules.
- Preferred screenshot style.
- Project image standards.
- Social preview image.

### Verification Notes

- The current palette is warm/dark and somewhat one-family orange. Preserve unless a future task explicitly asks for redesign.
- Do not redesign during content synchronization.

<a name="codebase-reference"></a>

## Codebase, frontend, backend and knowledge integration reference

Use this historical source inventory to locate implementation entry points. Recheck current behavior, runtime commands and package state against local source. Where the source map and initial audit disagree, retain the dated observation and resolve it in the owning review.

[Framework](#framework-and-language) · [Components](#important-components) · [Metadata and SEO reference](#metadata-and-seo-1) · [Assets](#assets) · [Validation commands](#build-and-validation-commands) · [Environment variables](#environment-variables)

### Repository Overview

### Evidence Status

EXTRACTED from repository files.

### Repository Sources

- `package.json`
- `vite.config.ts`
- `src/App.tsx`
- `src/main.tsx`
- `src/pages/Index.tsx`
- `src/pages/ProjectDetail.tsx`
- `src/pages/ExperienceDetail.tsx`
- `src/pages/ChallengeOverview.tsx`
- `src/pages/ChallengeDetail.tsx`
- `src/components/*`
- `src/data/*`
- `src/utils/*`
- `api/*`
- `index.html`
- `tailwind.config.ts`
- `src/index.css`
- `public/*`
- `docs/*`

### Framework And Language

- Framework: React 18.
- Build tool: Vite 7 with `@vitejs/plugin-react-swc`.
- Language: TypeScript.
- Routing: `react-router-dom` with `BrowserRouter`, `Routes`, dynamic route params, and `Link`.
- Styling: Tailwind CSS with custom utilities in `src/index.css` and theme extension in `tailwind.config.ts`.
- Animation: Framer Motion.
- Icons: `lucide-react`.
- UI foundation: shadcn/Radix-style component scaffold in `src/components/ui`.
- Data fetching/state: `@tanstack/react-query` provider is mounted, but no active query usage was identified in the inspected portfolio surfaces.
- Deployment architecture: Vercel-oriented SPA with serverless API functions in `api/`. `package.json` also retains `gh-pages` scripts, and `vite.config.ts` changes base path depending on `process.env.VERCEL`.
- Analytics: Google Analytics 4 helper in `src/utils/analytics.ts`, configured from `VITE_GA_MEASUREMENT_ID`.
- AI assistant: local deterministic portfolio engine plus optional OpenRouter rewrite via Vercel API.

### Package Manager Evidence

- `package-lock.json` exists, so npm is the clearest active package-lock source.
- `bun.lockb` also exists, but repository scripts are npm scripts.
- `package.json` scripts use `npm run` style commands.

### Important Directories

#### `src/`

Main React application source.

#### `src/pages/`

Route-level pages:

- `Index.tsx` composes the homepage sections.
- `ProjectDetail.tsx` renders dynamic project detail pages from `src/data/projects.ts`.
- `ExperienceDetail.tsx` renders dynamic experience detail pages from `src/data/experiences.ts`.
- `ChallengeOverview.tsx` renders challenge participation overview from `src/data/challenges.ts`.
- `ChallengeDetail.tsx` renders individual challenge detail pages from `src/data/challenges.ts` and related project lookups from `src/data/projects.ts`.
- `NotFound.tsx` renders fallback route content.
- `src/components/SignalDaily.tsx` exports `NewsletterPage` for `/newsletter` and `/newsletter/:slug`, plus the homepage `SignalDailySection` mounted after Contact. `src/data/newsletters.json` is public static export data, currently empty; private editor data is never imported.

#### `src/components/`

Homepage sections, persistent UI, and shared UI elements.

Important section components:

- `Navigation.tsx`
- `HeroSection.tsx`
- `FeaturedInSection.tsx`
- `ExperienceSection.tsx`
- `SkillsSection.tsx`
- `ProjectsSection.tsx`
- `EducationSection.tsx`
- `CertificationsSection.tsx`
- `AchievementsSection.tsx`
- `GetInTouchSection.tsx`
- `PortfolioChatbot.tsx`
- `CursorGlow.tsx`
- `ScrollToTop.tsx`

#### `src/components/ui/`

shadcn/Radix-style UI support components. Currently visible app usage includes `toaster`, `sonner`, and `tooltip` providers through `src/App.tsx`.

#### `src/data/`

Structured portfolio content:

- `projects.ts` - project records, detail content, links, visible/hidden flags, order, tech stacks.
- `experiences.ts` - experience records, responsibilities, results, skills, links, logos.
- `challenges.ts` - challenge participation records, proof links, data status, route slugs.
- `portfolioKnowledge.ts` - consolidated chatbot knowledge base, identity, positioning, contact, writing, education, skills, certifications, achievements, safe claims, unsafe claims, missing information, and imported project/experience/challenge data.

#### `src/utils/`

- `seo.ts` updates `document.title` and the page description meta tag.
- `analytics.ts` initializes GA4 and tracks events/page views.
- `portfolioChatbotEngine.ts` maps portfolio questions to verified local answers using `portfolioKnowledge`.

#### `api/`

Vercel serverless functions:

- `portfolio-chat.ts` validates chatbot requests, calls OpenRouter if configured, and falls back to local answers.

#### `public/`

Static assets:

- favicons
- web manifest
- robots and sitemap
- SPA fallback `404.html`
- `about.txt` with Twemoji favicon attribution

Important missing asset directory: project data references `public/projects/<image>`, but `public/projects/` was not present in the inspected file list.

#### `src/assets/`

Bundled assets imported by React components/data:

- `profile.jpeg`
- logos under `src/assets/logos/`

#### `docs/`

Existing implementation/support docs:

- `FINAL_PORTFOLIO_REBUILD_REPORT.md`
- `GOOGLE_SERVICES_SETUP.md`
- `VERCEL_OPENROUTER_SETUP.md`

These are useful historical architecture references but are not the same as the new long-term content knowledge base.

#### `dist/`

Generated build output. It is present locally but should not be treated as source-of-truth content.

### Application Structure

Routes are defined in `src/App.tsx`:

- `/` -> `src/pages/Index.tsx`
- `/project/:slug` -> `src/pages/ProjectDetail.tsx`
- `/experience/challenge-participation` -> `src/pages/ChallengeOverview.tsx`
- `/experience/:slug` -> `src/pages/ExperienceDetail.tsx`
- `/challenges/:slug` -> `src/pages/ChallengeDetail.tsx`
- `*` -> `src/pages/NotFound.tsx`

`src/App.tsx` also mounts:

- `QueryClientProvider`
- `TooltipProvider`
- toast providers
- `CursorGlow`
- `PortfolioChatbot`
- `BrowserRouter` with `basename={import.meta.env.BASE_URL}`
- `ScrollToTop`

### Homepage Section Order

Defined in `src/pages/Index.tsx`:

1. `#home` -> `HeroSection`
2. `#FeaturedInSection` -> `FeaturedInSection`
3. `#experience` -> `ExperienceSection`
4. `#skills` -> `SkillsSection`
5. `#projects` -> `ProjectsSection`
6. `#education` -> `EducationSection`
7. `#certifications` -> `CertificationsSection`
8. `#achievements` -> `AchievementsSection`
9. `#contact` -> `GetInTouchSection`

### Portfolio Content Sources

#### Identity And Hero

- Name, title, short hero pitch, profile image, GitHub/LinkedIn/email CTAs:
  - `src/components/HeroSection.tsx`
- Identity and broader summary used by chatbot:
  - `src/data/portfolioKnowledge.ts`
- Base page title/description and JSON-LD identity:
  - `index.html`
- Homepage runtime SEO title/description:
  - `src/pages/Index.tsx`

#### About / Positioning

- Visible About Me cards:
  - `src/components/FeaturedInSection.tsx`
- Chatbot/knowledge positioning:
  - `src/data/portfolioKnowledge.ts`

#### Experience

- Experience data:
  - `src/data/experiences.ts`
- Homepage experience rendering:
  - `src/components/ExperienceSection.tsx`
- Detail rendering:
  - `src/pages/ExperienceDetail.tsx`
- Challenge overview route:
  - `src/pages/ChallengeOverview.tsx`

#### Projects

- Project data:
  - `src/data/projects.ts`
- Homepage project grid:
  - `src/components/ProjectsSection.tsx`
- Project detail route:
  - `src/pages/ProjectDetail.tsx`
- Related challenge links:
  - `src/data/challenges.ts`
  - `src/pages/ChallengeDetail.tsx`
- Referenced project images:
  - `public/projects/*.png` via `projectImage()` in `src/data/projects.ts`

#### Skills

- Visible skills:
  - `src/components/SkillsSection.tsx`
- Chatbot skill taxonomy:
  - `src/data/portfolioKnowledge.ts`

#### Education

- Visible education:
  - `src/components/EducationSection.tsx`
- Chatbot education:
  - `src/data/portfolioKnowledge.ts`

#### Certifications

- Visible certification carousel:
  - `src/components/CertificationsSection.tsx`
- Chatbot certification data:
  - `src/data/portfolioKnowledge.ts`

#### Achievements

- Visible achievements:
  - `src/components/AchievementsSection.tsx`
- Chatbot achievement data:
  - `src/data/portfolioKnowledge.ts`

#### Contact And Links

- Hero links:
  - `src/components/HeroSection.tsx`
- Contact section links:
  - `src/components/GetInTouchSection.tsx`
- Chatbot contact links:
  - `src/data/portfolioKnowledge.ts`

#### AI Assistant

- Chat UI:
  - `src/components/PortfolioChatbot.tsx`
- Local answer engine:
  - `src/utils/portfolioChatbotEngine.ts`
- Knowledge base:
  - `src/data/portfolioKnowledge.ts`
- Server route:
  - `api/portfolio-chat.ts`

### Important Components

- `Navigation.tsx` - fixed top navigation, active section tracking, smooth scroll, logo button.
- `HeroSection.tsx` - name, title, hero pitch, profile image, social/contact CTA buttons.
- `FeaturedInSection.tsx` - About Me cards describing builder mindset, what Kaushik builds, and direction.
- `ExperienceSection.tsx` - maps `experiences` into homepage cards and links to detail routes.
- `ProjectsSection.tsx` - filters visible projects and maps them into project cards.
- `SkillsSection.tsx` - visible skill taxonomy with icons and pill tags.
- `EducationSection.tsx` - local education array and coursework display.
- `CertificationsSection.tsx` - local certification array with paginated/draggable carousel.
- `AchievementsSection.tsx` - local achievement array with descriptions and external proof links.
- `GetInTouchSection.tsx` - contact and writing CTA grid.
- `ProjectDetail.tsx` - generic project detail renderer over `projects`.
- `ExperienceDetail.tsx` - generic experience detail renderer over `experiences`.
- `ChallengeOverview.tsx` - challenge participation overview.
- `ChallengeDetail.tsx` - individual challenge details plus proof links and related project link.
- `PortfolioChatbot.tsx` - floating chatbot UI, starter questions, local answer gate, optional API call.
- `CursorGlow.tsx` - custom cursor visual.
- `ScrollToTop.tsx` - scroll reset on route changes.

### Important Data And Content Files

- `src/data/projects.ts` controls project slugs, visible flags, ordering, descriptions, highlights, tech stacks, overview/problem/solution/results, links, screenshots, and optional case study sections.
- `src/data/experiences.ts` controls experience slugs, roles, companies, periods, descriptions, overview, responsibilities, skills, results, proof links, link type, and logos.
- `src/data/challenges.ts` controls challenge slugs, organizer/platform/category/date/status, data status, summary, problem statement, build notes, role, technologies, skills, outcomes, learnings, proof links, related project slugs, featured flags, and display order.
- `src/data/portfolioKnowledge.ts` consolidates facts for the chatbot and defines safe/unsafe claims and missing information.

### Metadata And SEO

#### Static HTML

`index.html` contains:

- `<title>`
- description meta
- author meta
- canonical URL
- favicon links
- web manifest link
- Open Graph type/title/description/url/site name
- Twitter card/title/description
- JSON-LD `Person` structured data
- Google font links
- SPA redirect script for path handling

#### Runtime SEO

- `src/utils/seo.ts` sets document title/description and matching OG/Twitter fields; its optional canonical path updates canonical/OG URL on the approved host, while `null` removes those URL tags for absent editions.
- `src/pages/Index.tsx` sets homepage title and description.
- `src/pages/ChallengeOverview.tsx` sets challenge overview title and description.
- `src/pages/ChallengeDetail.tsx` sets challenge detail title and description.
- `NewsletterPage` in `src/components/SignalDaily.tsx` sets archive metadata, actual exported edition title/intro metadata, or honest missing-edition metadata. No unpublished edition is added to the sitemap.

NEEDS VERIFICATION: `ProjectDetail.tsx` and `ExperienceDetail.tsx` do not appear to call `setPageSeo`, so dynamic project and experience pages may keep prior/default metadata.

#### Sitemap And Robots

- `public/sitemap.xml` lists homepage, visible project detail routes, and experience detail routes.
- `public/robots.txt` allows crawling and points to canonical `https://kaaush.vercel.app/sitemap.xml`; the sitemap includes the archive and no unpublished edition routes.

NEEDS VERIFICATION: challenge routes were not present in `public/sitemap.xml` during inspection.

#### Open Graph Image

MISSING: no `og:image`/`twitter:image` metadata was identified in `index.html`, and no `public/og-image.png` was present in the initial file list.

### Assets

#### Profile

- `src/assets/profile.jpeg` is used in `src/components/HeroSection.tsx`.

#### Experience Logos

- `src/assets/logos/uptoskills.png` used by UptoSkills experience.
- `src/assets/logos/edunet-logo.png` used by Edunet/Tech Saksham experience.
- `src/assets/logos/crowdsourcevbit.jpg` used by Google Crowdsource VBIT experience.
- `src/assets/logos/Aashayvbit.jpg` used by Aashay VBIT experience.

#### Other Logo Files

Present but not clearly used in current visible data after inspection:

- `src/assets/logos/youtube.png`
- `src/assets/logos/vaaniplan.png`
- `src/assets/logos/gym.png`
- `src/assets/logos/krishi.png`
- `src/assets/logos/tab.png`
- `src/assets/logos/instagram-logo.png`

#### Project Images

Project records reference:

- `public/projects/agroguia-ai.png`
- `public/projects/youtube-review.png`
- `public/projects/hazlo.png`
- `public/projects/ai-crowd-intelligence.png`
- `public/projects/sistemaa-electoral.png`
- `public/projects/fitzone-gym-membership.png`
- `public/projects/krishi-seva.png`
- `public/projects/psymatch.png`
- `public/projects/vaaniplan.png`
- `public/projects/google-product-analysis.png`

MISSING / NEEDS VERIFICATION: `public/projects/` was not found in the inspected file list. The UI has error fallback blocks for missing card/detail images.

#### Portfolio Document Boundary

The portfolio does not host or maintain a canonical resume. Job-specific resumes are managed outside this repository, so there should be no resume asset, route, CTA, analytics event, notification API, or repository-side configuration.

### Build And Validation Commands

Extracted from `package.json`:

```text
npm run dev
npm run build
npm run preview
npm run predeploy
npm run deploy
```

No `lint` or `test` script was present in `package.json` during inspection.

Vercel setup docs also identify:

```text
npm install
npm run build
```

### Environment Variables

From `.env.example` and docs:

- `OPENROUTER_API_KEY`
- `OPENROUTER_MODEL`
- `OPENROUTER_SITE_URL`
- `OPENROUTER_SITE_NAME`
- `VITE_GA_MEASUREMENT_ID`
- `VITE_BUTTONDOWN_USERNAME` (public identifier only; unset while signup is disabled). Never expose `BUTTONDOWN_API_KEY` or local editor credentials through Vite.

Important rule from existing docs: do not prefix secret OpenRouter keys with `VITE_`.

### Architecture Notes For Future Agents

- Keep portfolio facts separate from presentation. After approval, `portfolio-docs/` should drive content changes.
- Do not blindly copy long Markdown paragraphs into compact UI elements.
- `src/data/portfolioKnowledge.ts` currently duplicates many facts from component-local arrays and data files. Synchronize carefully.
- Project detail pages already support more fields than most project entries use, including optional `caseStudy`.
- The app has hidden/preserved projects with `visible: false`; do not remove them just because they are absent from the homepage.
- Challenge participation has its own overview and detail routing architecture.
- The chatbot uses verified local answers as the first layer; preserve this fact-first design if updating chatbot content.
- `vite.config.ts` uses `base = process.env.VERCEL ? "/" : "/KAUSHIK/"`; changes to deployment context affect asset and route paths.
- Canonical production URL is `https://kaaush.vercel.app/`. Authenticated Vercel mapping inspection on 25 October 2026 confirmed that `kaaushik.vercel.app` redirects there with status 307; older audit docs preserve historical GitHub Pages/alias references.
- Do not treat `dist/` as the source for portfolio facts.
- If updating metadata, inspect `index.html`, `src/utils/seo.ts`, route-level `setPageSeo` calls, `public/sitemap.xml`, `public/robots.txt`, and `public/site.webmanifest`.
- The shared SEO helper accepts an optional canonical path, or `null` for an absent edition; existing callers retain the default root canonical. Newsletter title/description/OG/Twitter/canonical updates happen client-side. No SSR or SEO library was added.
- See [NEWSLETTER_ARCHITECTURE.md](NEWSLETTER_ARCHITECTURE.md) for exact content-to-code mapping, deployment identity and publication/email gates. Zod 3.23.8 was removed as an unused root dependency in Phase 3; no replacement or major upgrade was introduced. npm/package-lock remain the validated install source; the historical Bun lockfile was not regenerated or used for acceptance.

<a name="implementation-and-validation"></a>

## Implementation, accessibility, security and validation

Use the [documentation-to-website procedure](README.md#website-boundaries) for a separately authorized implementation change. Current repository instructions govern build, TypeScript, ESLint and rendered desktop/mobile review. Validate attribution, keyboard access, reduced motion, relevant SEO, and existing performance and security boundaries for the surfaces changed. Deploy only with separate release approval. Signal Daily keeps its [independent publishing and reader architecture](NEWSLETTER_ARCHITECTURE.md).
