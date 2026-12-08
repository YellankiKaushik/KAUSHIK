# Development Changelog

## 2026-12-08 | Engineering case studies

- Expanded the 45 Level 3 narratives with project-specific engineering context, workflow and validation. Added stable heading links, optional ordered workflow figures and one lazy content file per route.
- Kept the six homepage selections, archive controls, limited disclosure rules and both deployment bases. Canonical research remains separate from the website data.

## 2026-12-08 | Two-state appearance and showcase QA

- Set Light as the first-visit default. Added a direct 44px moon and sun switch, migrated invalid saved preferences to Light and kept the Golden Comet pause control available as a separate header button.
- Applied the saved theme before first paint on both hosting bases. Updated the corresponding startup script hashes and retained the existing security policy.
- Scoped the `cross-spawn` 7.1.1 repair to ESLint. Both audit scopes reported zero vulnerabilities.
- Passed both production builds, both TypeScript checks, ESLint, 50 Node tests and eight tests against Vercel's packaged assistant. Chrome verified direct loads and refresh for all 45 project routes on both bases, plus appearance, archive state, newsletter fixtures, MiniMe and Golden Comet. [Appearance design and maintenance](docs/portfolio-design/KAUSHIK_DESIGN_SYSTEM.md#appearance-preference)

## 2026-12-03 | Mobile section navigation

- Keep the mobile menu open through touch activation when the summary loses focus. Close it on selection, outside tap or focus, Escape, and desktop breakpoint changes. Keep the open menu above the assistant launcher in short viewports.
- Cover all eight menu links with touchscreen tests for destination scroll and focus, active indicators, route returns, and history.

## 2026-12-02 | Portfolio assistant release

- OpenRouter uses the existing server-side key and instance-local request and concurrency limits. Local answers remain available when enhancement is disabled, throttled or unavailable. The limits do not apply across instances.

## 2026-12-02 | Golden Comet Rain background

- Add one persistent, theme-independent Canvas 2D background with luminous gold heads and long tapered amber trails. Pause and resume it from Appearance. System reduced motion and hidden tabs stop playback.
- Keep the effect behind content and load its animation module after the page load event. See the [implementation report](docs/portfolio-design/GOLDEN_COMET_BACKGROUND_REPORT.md) for verification and rollback.

## 2026-12-02 | Portfolio engineering upgrade

- Defer the reel until portrait rendering or manual play. Preserve the reel duration and appearance controls with a smaller encode.
- Defer secondary routes, the assistant answer engine and the analytics network request. Restore focus, history and route identity after route content mounts.
- Add cancellable same-page scroll, bounded assistant input and output, Report-Only CSP and immutable action references.
- See [the engineering report](docs/PORTFOLIO_ENGINEERING_UPGRADE_REPORT.md) for local verification and owner release gates.

## 2026-11-30 | Homepage sequence and section headings

- Removed the standalone About Me section and its menu entry. Legacy About links resolve to Home.
- Centered the seven major section headings with shared Manrope typography and a subtle amber glow.
- Verified the section order, disclosure controls, and scroll tracking in Chromium across phone, tablet, and desktop widths.

## 2026-11-27 | Hero spacing and media controls

- Reduced desktop hero top padding from 82 to 41 px at 1366 × 768. Moved the typing control to the social links row and retained automatic typing, reduced-motion behavior and stable statement height.
- Removed the reel caption and placed playback controls inside the warmer gold frame. The player displays volume controls when it detects audio. Both the supplied source and the shipped reel contain video only, and the shipped file matched its pre-edit SHA-256 digest.
- Verified the [live preview](http://localhost:5174/KAUSHIK/) at the seven requested widths. Chrome completed the typing cycle and reel loop, verified keyboard focus and the photo fallback, and exercised mute and unmute with a separate audio-enabled test clip. Build, TypeScript and ESLint passed.

## 2026-11-27 | Animated homepage and personal reel

- Rebuilt the white-and-gold hero around a static name, four typing statements, and a vertical player for the supplied reel. The 720 × 1280 H.264 copy is at `public/media/personal-reel.mp4`. The original photograph serves as the poster and fallback.
- Replaced the About Me cards with a first-person editorial narrative. Moved Experience and Skills ahead of Projects, added scroll-triggered entrances and kept the gold navigation indicator aligned with the page order.
- Build, TypeScript and ESLint passed. Chrome verified the complete four-statement cycle, a reel loop, pause and resume, pause offscreen, photograph fallback, reduced motion, mobile layout and section entrances using the local file preview. The rebuilt localhost preview timed out during browser verification.

## 2026-11-27 | Homepage and V2.4 browser review

- Refined the homepage introduction and circular portrait, joined Home and About Me on a white canvas, and rewrote the biography around VBIT and the UptoSkills AI research internship. The three supplied practices have their own heading and retain their case-study links.
- Kept Home selected on desktop during About Me. The mobile menu continues to highlight About Me directly. Refined the shared gold halo for fine-pointer hover and visible focus, and corrected the assistant panel's width when a narrow viewport has a classic scrollbar.
- Build, TypeScript and ESLint passed on both runs. The first browser review used an offline Chrome build. The follow-up verified the [live preview](http://localhost:5173/KAUSHIK/) at 360, 390, 768, 1024, 1366 and 1440 CSS px, including browser Back and Forward, a direct detail-page reload and keyboard focus return.

## 2026-11-26 | Portfolio Version 2.4

- Updated Navigation, HeroSection, FeaturedInSection and shared CSS for the seven-link capsule, compact opening, evidence-linked About cards and focus-aware golden glow.
- Added local Geist and Manrope variable fonts, licenses, an HTML preload and shared Tailwind type roles. Updated project instructions and design documentation, including the typography workflow and a validated routing patch for the read-only skill directory.
- Build, TypeScript, ESLint, static React rendering, font asset checks and source integrity checks passed. Live desktop and mobile review remains open because the browser could not reach or inspect the local app.


## 2026-11-26 | Portfolio Version 2.3

- Refined Certifications into a quiet two-column grid with four initial cards. A native disclosure shows the remaining nine using the same title, issuer, topic and original evidence link layout. The count comes from the source array.
- Preserved all 13 credential records, topics, issuers, links and order. Kept the existing section anchor and scoped CSS to Certifications.
- Build, TypeScript, ESLint and static integrity checks passed. Browser rendering and keyboard interaction remain unverified because the browser could not load the local preview.

## 2026-11-26 | Certification cards

- Replaced the collapsed credential list with a responsive gallery of 13 cards. Each card includes its issuer, title, topic and original external credential link.
- Added a one-time staggered rise as cards enter view. Cards remain available while the animation runs, and reduced-motion settings disable it.
- Build, TypeScript and ESLint passed. Static rendering preserved all 13 records in order and all credential links. Simulated checks passed for the stagger and observer cleanup. The browser could not render the local preview in this session.

## 2026-11-25 | Portfolio Version 2.2

- Unmounted the header assistant launcher and mounted one bottom-right launcher across the existing routes. The non-modal panel opens above it, wraps the six existing starter questions and keeps its composer separate from the scrollable conversation.
- Sized the desktop hero to the viewport beneath the sticky header. Kept the original circular photograph and both actions, and restored a separate first-person About Me before Selected Work. The old About fragment redirects scroll and focus to `#about`.
- Restored Get in touch as the last section, with the original invitation and five tracked links. Removed the old name and secondary-links footer component.
- Applied the established amber palette to the restored areas and selected hover, disclosure, focus and proof states. Preserved project records, media slots, skills, challenges, the newsletter and assistant logic.

Build, TypeScript and ESLint passed. Static route and content checks and simulated assistant and fragment interactions passed. The browser bridge and localhost connection were unavailable for a rendered after-review. The [local preview](http://localhost:5173/KAUSHIK/) is the strict-port Vite process started from this workspace.

## 2026-11-25 | Portfolio Version 2.1

- Replaced the homepage contact band and sparse footer with a compact site footer. The single `#contact` anchor serves the hero and navigation, and the five original contact destinations retain their tracking events.
- Rebuilt Skills & Expertise as a two-column set of four project-backed capabilities on desktop and tablet, with one column on phones. The native disclosure starts collapsed and includes all 65 original skill entries across nine categories.
- Updated the [page and content plan](docs/portfolio-design/PAGE_AND_CONTENT_PLAN.md) to show the footer anchor and skills layout.

Build, TypeScript and ESLint passed. Static React rendering verified the footer anchor and destinations, all four case study links, the collapsed summary, and every inventory item. Mocked clicks emitted all seven original contact events. Source hashes matched for 49 of 55 files in `src/` and `api/`. The six changed source files are limited to the footer, skills, contact navigation and their styles. Gzipped JS was 130.27 kB and CSS was 7.57 kB.

Vite reported [http://localhost:5173/KAUSHIK/](http://localhost:5173/KAUSHIK/) on the strict port from this workspace. The browser connection and loopback access were unavailable, so viewport, zoom, keyboard and live scroll checks remain unverified. No new screenshots were captured.

## 2026-11-25 | Portfolio Version 2

- Restored the centered capsule navigation with active amber, retained KY and Signal Daily, and added a header assistant launcher to clear project actions.
- Integrated the first-person About introduction and original portrait into the hero. The legacy About fragment remains usable.
- Reserved consistent 16:9 media slots across the six visible projects and documented the screenshot workflow.
- Reworked the challenge overview and details around the eight source records and their proof types. Highlighted where event or participation details are still being documented.
- Organized capabilities around four project-backed themes and retained all nine existing skill groups under a disclosure.
- Added [portfolio design documentation](docs/portfolio-design/README.md) and an  with the exact changed files, recovery archive and evidence.

Production build, TypeScript and ESLint passed. Static route/content checks passed. Gzipped JS is 130.18 kB (down from 131.52 kB) and gzipped CSS is 7.27 kB (up from 7.22 kB). Vite reported [http://localhost:5173/KAUSHIK/](http://localhost:5173/KAUSHIK/). The browser connection and loopback access were unavailable, so current visuals and live interactions remain unverified.

## 2026-11-24 | Golden amber theme

Applied the golden amber palette to the existing portfolio. Shared tokens and gradient utilities cover section and detail page accents, and filled controls use near-black text. The diff is limited to color and lighting changes.

### Changed files

- `tailwind.config.ts`
- `src/index.css`
- `src/components/Navigation.tsx`
- `src/components/HeroSection.tsx`
- `src/components/PortfolioChatbot.tsx`
- `src/components/SignalDaily.tsx`
- `src/components/ExperienceSection.tsx`
- `src/components/SkillsSection.tsx`
- `DEVELOPMENT_CHANGELOG.md`

### Validation

- Reviewed all eight source and theme diffs against the pre-edit copies.
- The active-source scan found no matches for the old coral palette or orange utility classes.
- Node syntax check passed for the Tailwind config. All eight custom gradient classes used by components and pages have CSS definitions.
- Calculated contrast ratios are 9.16:1 and 10.75:1 for the filled control gradient endpoints, 18.04:1 for primary body text, 11.75:1 for secondary body text, and 13.74:1 for the standard focus ring against its dark offset. The logo focus ring at 85% opacity measures 10.17:1 against its offset.
- Build, TypeScript, ESLint, desktop and mobile previews, and live keyboard and chatbot checks were unavailable because the project tools are missing locally.


## 2026-11-24 | Dependency security and golden theme QA

- Confirmed the installed top-level packages resolve with Node 24.16.0 and npm 11.9.0. Before remediation, the local manifest and lockfile matched the fetched baseline by Git-normalized hash.
- Added a scoped npm override in `package.json` for `@tailwindcss/typography → postcss-selector-parser@6.1.5` and updated `package-lock.json` to remove the redundant vulnerable 6.0.10 copy. npm's offline dry run planned only that removal. The offline install removed one package. A subsequent npm tree check confirmed all parser consumers resolve to 6.1.5, and an offline `npm ci --dry-run` accepted the lockfile.
- Ran full and production-only npm audits before and after the fix, plus the requested audit-fix dry run. Registry DNS failed for all live requests. The successful user install log listed five moderate advisory records underlying the user-reported 13 package findings. The parser advisory GHSA-rj75-hqrm-r3gf is addressed in the installed tree. The offline install summary does not establish a fresh vulnerability count.
- Known remaining tooling findings from that log include Glob (GHSA-3g3m-2fjr-6pw4) under Tailwind/Sucrase and Minimatch (GHSA-g3hv-75wg-m249) there and under typescript-eslint. The advisories list fixes in newer major versions of those transitive packages. The React Router DOM 6.30.6 runtime chain still includes React Router 6.30.6, affected by GHSA-wrjc-x8rr-h8h6 and GHSA-337j-9hxr-rhxg. Both list 7.18.0 as patched. The site uses client-side BrowserRouter without SSR hydration, which limits the relevance of the hydration finding.
- Production build, TypeScript, ESLint and `npm ls --depth=0` passed after remediation. Vite reported a 547.59 kB bundle chunk warning. Generated CSS and JS filenames matched those from the pre-fix build.
- Verified the primary amber token, compiled gradient, focus, foreground and responsive rules, and the absence of legacy coral in active source. Application source was untouched.
- No deployment or remote change occurred.


## 2026-11-24 | Homepage, About Me, and readability

- Replaced the generic hero introduction with first-person copy about farm advisory, voice-first productivity, reliable integrations, and explainable software. Kept the existing title, photograph, social destinations, and their analytics. Added native Projects and Contact links with labeled, focusable fragment targets and an offset for the fixed navigation.
- Added a personal About Me introduction grounded in the local Computer Science education and documented project work. The three cards now cover What I Build, How I Work, and Where I'm Heading. Kept the glass treatment and used one column on small screens and three at the existing medium breakpoint.
- Applied a shared foreground palette to body text, supporting copy, metadata, and the chatbot. Improved form field borders and focus states. The dark background, amber accents, Inter, and Playfair Display stay in place.
- Used the active portfolio records as factual evidence and the [GhostTrace Guard article](https://medium.com/@kaushikyellanki/when-deleted-doesnt-mean-deleted-building-ghosttrace-guard-for-hackerrank-orchestrate-6d9ddf92cb5a) to inform the emphasis on testable decisions. The title, SEO, and chatbot identity remain consistent with the new copy. GitHub project READMEs and the LinkedIn profile were unavailable to the research tool.
- Production build, TypeScript, and ESLint passed. Static checks verified both fragment destinations, original social links, compiled typography, breakpoint and focus utilities, and existing reduced-motion CSS. Reviewed changes against the backups.
- Estimated composited contrast passed the sampled targets. Card body text 12.48:1, chatbot reply 8.17:1, field placeholder 8.79:1, field border 3.17:1, filled CTA 9.16:1, and card focus ring 9.86:1.

Files changed:

- `tailwind.config.ts`
- `src/index.css`
- `src/components/HeroSection.tsx`
- `src/pages/Index.tsx`
- `src/components/FeaturedInSection.tsx`
- `src/components/PortfolioChatbot.tsx`
- `src/components/SignalDaily.tsx`
- `src/components/Navigation.tsx`
- `src/pages/NotFound.tsx`
- `src/components/AchievementsSection.tsx`
- `src/components/CertificationsSection.tsx`
- `src/components/EducationSection.tsx`
- `src/components/ExperienceSection.tsx`
- `src/components/GetInTouchSection.tsx`
- `src/components/ProjectsSection.tsx`
- `src/components/SkillsSection.tsx`
- `src/pages/ChallengeDetail.tsx`
- `src/pages/ChallengeOverview.tsx`
- `src/pages/ExperienceDetail.tsx`
- `src/pages/ProjectDetail.tsx`
- `DEVELOPMENT_CHANGELOG.md`



## 2026-11-24 | Preview QA follow-up

- Restarted Vite at http://127.0.0.1:5173/KAUSHIK/ and left it running for local review.
- Verified through Vite middleware that the homepage, Hazlo project, UptoSkills experience, Signal Daily archive, challenge overview, and Farmer OS challenge routes all returned HTTP 200 with the React app shell.
- Verified that Vite transformed the hero, About Me, and chatbot components. These checks did not render the React UI.
- The sandbox still denied loopback HTTP access. Neither direct headless browser could capture even a local test page. Visual layout, keyboard activation, and console checks remain unverified.
- Updated this changelog. Application source and dependencies were unchanged.


## 2026-11-24 | Ambient lighting and project presentation

- Confirmed that the first-person introduction, two hero actions, revised About Me copy, and site-wide readable foreground colors were already in place. Refined hero balance, spacing, action target sizes, and About Me hierarchy while keeping the approved copy, portrait, and destinations.
- Replaced the custom cursor dot with one ambient amber light behind the page. Restored the native cursor. The light uses a transformed, pointer-transparent layer and runs only with a compatible mouse and motion preference. One delegated listener updates the nearest eligible card, and animation frames stop after settling. Pointer exit, cancellation, touch input, blur, preference changes, and component cleanup clear the effect.
- Added restrained cursor-centered light and a separate focus-within border for existing interactive glass cards. Framer Motion now honors the system reduced-motion setting.
- Reworked homepage project cards into a text-led layout. This removes blank screenshot slots because the local project screenshots are missing. Cards use existing descriptions, first highlights, and technology tags. Project visibility, data, detail routes, image references in project data, and link analytics remain intact.
- Production build, TypeScript, and ESLint passed. The build retains the previous large-bundle warning. A simulated pointer lifecycle check passed for event batching, coordinates, smoothing, scroll updates, device and motion gating, and complete cleanup. Compiled CSS contains the lighting, focus, and responsive rules and no cursor-hiding rule.
- Port 5173 was occupied and was left alone. Started Vite at http://127.0.0.1:5174/KAUSHIK/ for an alternate review URL. Shell requests to both ports were denied with EACCES, and browser automation failed before either page was captured. The in-app tab is visible in session context but has no connected control tool. No supported loopback approval was exposed. Rendered layout, keyboard and mouse behavior, console errors, and screenshots remain unverified.

Files changed:

- `src/components/CursorGlow.tsx`
- `src/components/HeroSection.tsx`
- `src/components/FeaturedInSection.tsx`
- `src/components/ProjectsSection.tsx`
- `src/index.css`
- `src/main.tsx`
- `DEVELOPMENT_CHANGELOG.md`



## 2026-11-24 | Homepage scroll experience and Signal Daily relocation

- No readable video attachment was present in the workspace. Used the supplied written observations about composition and scrolling as the design reference.
- Removed the newsletter panel from the homepage and added a persistent Signal Daily link in the header. Desktop uses a left logo, centered section links, and a right newsletter action. Below 1024px, the section links use a native disclosure menu with an Escape close and focus return. The newsletter stays visible on the right.
- Styled the standalone archive and edition pages to match the portfolio. The current empty catalog shows a truthful empty state. Search and topic filters appear when editions exist. The catalog, subscription guard, publication workflow, direct edition routes, metadata, and source links were preserved.
- Reworked the hero into an immersive introduction with larger typography, the authentic portrait, and three lightweight engineering symbols. Preserved the approved biography and social and section actions.
- Reframed About Me as an editorial split with the approved introduction and grouped notes. Featured AGROGUIA.AI with existing problem and solution text and a labeled diagram based on the project data. Retained all other visible projects and their order in the supporting grid. No images were fabricated.
- Composed the remaining page as technical, supporting, and contact sections with translucent surfaces. Added light viewport reveals to the editorial and project content. Native scrolling, the existing ambient spotlight, card lighting, cursor, and reduced-motion behavior are preserved.
- Build, TypeScript, and ESLint passed. Rendered the real React components in a memory router and verified the header newsletter link, zero-edition archive, unpublished-edition fallback, portfolio return link, homepage section order, project visibility, and Hazlo detail. Confirmed compiled responsive rules for 360, 390, 768, 1024, and 1440px, and retained portrait, key links, copy, focus styling, and spotlight CSS. Removed a portrait prop that warned under React 18.
- The main bundle is 556.64 kB minified and 176.30 kB gzipped, up from 550.99 kB and 174.84 kB. The existing Vite chunk-size warning remains.
- Started this working directory's Vite preview at http://127.0.0.1:5174/KAUSHIK/ and left it running. The shell returned EACCES on loopback, and browser automation failed before initial render. Live click, keyboard, motion, responsive overflow, chatbot, console, and screenshot checks remain open. Port 5173 was not changed.

Files changed:

- `src/components/Navigation.tsx`
- `src/components/SignalDaily.tsx`
- `src/components/HeroSection.tsx`
- `src/components/FeaturedInSection.tsx`
- `src/components/ProjectsSection.tsx`
- `src/pages/Index.tsx`
- `src/index.css`
- `DEVELOPMENT_CHANGELOG.md`



## 2026-11-24 | Project design toolkit and editorial portfolio

- Copied the prepared instruction-only toolkit to `.agents/skills/universal-design-development/`. Validated its YAML metadata, all seven linked reference files, and byte-for-byte equality with the prepared files. Added the project root `AGENTS.md` and read the toolkit directly for this work. No scripts, hooks, packages, or global settings were changed.
- The selector inventory did not list the new skill in this session. The local app-server discovery attempt exited with a permissions warning. Discovery from a fresh project session remains unverified.
- Rebuilt the hero around a full-width nameplate, the approved introduction and links, and the original portrait in a plain rectangular frame. Removed portrait orbits and decorative icons. Recast About Me as a first-person editorial section grounded in the local AGROGUIA.AI and Hazlo records and Kaushik's published GhostTrace Guard write-up. GitHub and LinkedIn profile pages were inaccessible to the research tool.
- Restored the earlier project card hierarchy and source ordering. The six visible projects have image wells, descriptions, technologies, and tracked internal detail links. Local screenshots are missing, so the cards show neutral abstract artwork until a real image loads. Removed the featured workflow diagram without changing project data or visibility.
- Extended the existing delegated pointer lighting to the hero, About Me, header, and restored project cards. Softened the amber and added tab-visibility cleanup. Kept the native cursor, focus rings, touch and reduced-motion gating, and existing overlay stacking. Signal Daily kept its header entry and existing routes.
- Build, TypeScript, and ESLint passed. React rendering and memory-router checks covered the six visible detail routes, project order, header newsletter route, unpublished edition, portfolio return, and preserved hero copy and links. Compiled breakpoint and focus rules passed static checks for 390, 768, 1024, and 1440px. Pointer simulation passed for region changes, frame batching, touch, tab hiding, preferences, and cleanup.
- JS output is 549.81 kB minified and 174.53 kB gzip, down from 556.64 kB and 176.30 kB. The existing large-chunk warning remains.
- Started Vite from this working tree at http://127.0.0.1:5174/KAUSHIK/. Loopback returned EACCES and Chromium automation could not capture an initial page. Live rendering, typography fit, viewport overflow, keyboard navigation, pointer effects, screenshots, and console checks remain unverified.

Files changed:

- `src/components/HeroSection.tsx`
- `src/components/FeaturedInSection.tsx`
- `src/components/ProjectsSection.tsx`
- `src/components/CursorGlow.tsx`
- `src/components/Navigation.tsx`
- `src/index.css`
- `DEVELOPMENT_CHANGELOG.md`
- `AGENTS.md`
- `.agents/skills/universal-design-development/SKILL.md`
- `.agents/skills/universal-design-development/references/skill-catalog.md`
- `.agents/skills/universal-design-development/references/design-systems.md`
- `.agents/skills/universal-design-development/references/component-libraries.md`
- `.agents/skills/universal-design-development/references/motion-resources.md`
- `.agents/skills/universal-design-development/references/branding-assets.md`
- `.agents/skills/universal-design-development/references/engineering-standards.md`
- `.agents/skills/universal-design-development/references/visual-qa-checklist.md`



## 2026-11-24 | Original homepage section restoration

- Restored the compact Hero, three About Me cards, and project image cards from local commit `87dc1b99f216c8ad68a49527be9d72e4ea4d734e`. Restored the original copy, portrait shape, icons, layout, animation settings, and image fallback. The restored grid still uses local project data.
- Restored Home, About Me, Experience, Skills, Projects, Education, Certifications, Achievements, and Contact in that order. Matched the header links to this order for scroll tracking. Kept Signal Daily in the header and omitted its old homepage panel.
- Retained the amber theme, brighter body text, decorative mouse glow, accessible icon and link labels, and focusable section targets. Reviewed the exact differences from the baseline. No stylesheet, data, API, newsletter, chatbot, or toolkit files needed edits. Verified 58 protected paths against pre-edit SHA-256 hashes.
- Build, TypeScript, and ESLint passed. React render and memory-router checks passed for restored layout and order, all six visible project details, the newsletter archive and unavailable edition, and the chatbot launcher and local Hazlo answer. The existing Vite chunk-size warning remains.
- Both ports were free before startup. Started only port 5173 from this directory and confirmed port 5174 remained free. Preview: http://127.0.0.1:5173/KAUSHIK/. Loopback returned EACCES and browser automation could not capture the page, so live rendering and chatbot interaction remain unverified.

Files changed:

- `src/components/HeroSection.tsx`
- `src/components/FeaturedInSection.tsx`
- `src/components/ProjectsSection.tsx`
- `src/components/Navigation.tsx`
- `src/pages/Index.tsx`
- `DEVELOPMENT_CHANGELOG.md`
