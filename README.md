# Kaushik Yellanki — Portfolio

Personal portfolio for **Kaushik Yellanki**, an AI systems builder and software developer. The site presents selected projects, experience, skills, education, certifications, achievements, and contact information.

**Public portfolio:** [kaaush.vercel.app](https://kaaush.vercel.app/)

## About the project

This is a responsive, single-page portfolio with detail pages for projects and experience, plus an overview and detail pages for challenges. Portfolio content is maintained in typed data modules so it can be updated without restructuring the page components.

The Portfolio Assistant answers deterministically from approved public evidence in the browser. The optional Vercel compatibility endpoint returns the local answer by default. Its separate provider path requires a shared admission store that the deployed handler does not supply.

## Features

- Sections for experience, skills, projects, education, certifications, achievements, and contact
- Searchable project archive, 45 engineering case studies, and experience detail pages
- Challenge overview and detail pages
- Responsive React interface with motion and icon components
- A direct Light/Dark switch with a Light first-visit default and a saved choice across visits
- Browser-local Portfolio Assistant
- Optional consent-first Google Analytics 4 measurement with footer Privacy settings
- Vercel deployment configuration with security headers and client-side route fallback

## Technology

- React 18 and TypeScript
- Vite 7
- Tailwind CSS
- Framer Motion
- React Router
- Lucide React and Heroicons
- Vercel serverless functions for the assistant API
- Google Analytics 4, when configured

## Run locally

### Requirements

- Node.js **24** (matches CI and packaged API checks)
- npm; `package-lock.json` is the authoritative installation lockfile. The historical Bun lockfile is retained, not used in CI.

### Install and start

```bash
npm ci
npm run dev
```

Vite prints the local URL after the development server starts. In a local build, the app uses `/KAUSHIK/` as its base path; Vercel builds use `/`.

## Deployment notes

Vercel is the primary host for [kaaush.vercel.app](https://kaaush.vercel.app/). The alternate domain `kaaushik.vercel.app` previously redirected there during the October 2026 mapping check. GitHub Pages is a manual backup build. Publishing Pages from a private repository depends on the GitHub plan and Pages configuration. Vercel uses its own deployment and domain settings.

## Signal Daily newsletter

[Signal Daily](https://yellankikaushik.github.io/AI-el-bolet-n/) publishes new editions through its [independent repository](https://github.com/YellankiKaushik/AI-el-bolet-n). The portfolio retains its historical newsletter routes and empty compatibility catalog. The [reader architecture](portfolio-docs/NEWSLETTER_ARCHITECTURE.md) explains the separate publication workflow and private editorial boundaries.

### Optional environment variables

Copy `.env.example` to `.env.local` and set only the integrations you want to use:

| Variable | Purpose |
| --- | --- |
| `VITE_GA_MEASUREMENT_ID` | Optional Google Analytics 4 measurement ID. This value is included in the client build. |
| `VITE_GA_PRIVACY_REVIEWED` | Set to `true` only in an environment with a reviewed and verified GA4 stream. |
| `VITE_CLARITY_PROJECT_ID` | Reserved. Clarity collection is disabled. |

The local assistant works without external credentials. The `/api/portfolio-chat` compatibility endpoint requires a Vercel-compatible runtime. See the [analytics setup guide](docs/PORTFOLIO_ANALYTICS.md) for privacy checks and the steps for the existing Analytics account.

Never commit `.env` files, API keys, or other credentials. Client-prefixed `VITE_` values are public in the built site and must not contain secrets.

## Useful commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Check app, build configuration and strict contact, error-boundary, analytics-policy and metadata types |
| `npm run lint` | Run ESLint without automatic fixes |
| `npm test` | Run the Node regression suite |
| `npm run check:assistant` | Verify public evidence, benchmark and acceptance suites |
| `node scripts/dev-contact.mjs` | Review contact locally with delivery disabled |
| `node tests/browser/performance.mjs` | Repeatable local Chromium load measurements (existing QA toolchain and root preview required) |
| `node tests/browser/completion.mjs` | Verify local directory HTML metadata, six viewports and both appearances in installed browser engines |
| `node tests/browser/zoom.mjs` | Actual 125%/200% tab zoom in a disposable local Chromium profile (compatible installed Playwright browser required) |
| `npm run deploy` | Publication command, **never run during local-only development** |

## Repository layout

```text
api/                 Vercel serverless APIs for contact and assistant compatibility
public/              Static assets and site metadata
src/
  components/        Page sections and shared UI components
  data/              Typed portfolio content and assistant knowledge
  pages/             Home, detail, overview, and not-found pages
  utils/             SEO, analytics, and assistant response helpers
portfolio-docs/      Canonical portfolio knowledge and content ownership
```

The typed data in `src/data/` publishes approved fields from the owning canonical records. The project catalog controls cards and routes. Each engineering narrative under `src/data/case-studies/` loads on its detail route. See the [canonical workflow](portfolio-docs/README.md) and [project architecture](docs/portfolio-design/PROJECT_SHOWCASE.md). For new projects, events, research imports, and other content updates, start with the [portfolio research and integration framework](portfolio-docs/development/PORTFOLIO_RESEARCH_FRAMEWORK.md).

## Build and deploy

Build locally before deploying:

```bash
npm ci
npm run build
```

The production site is hosted on Vercel. Vercel serves the React application and both API routes; ordinary Vite dev serves only the front end. GitHub Pages uses the static email fallback and the browser-local assistant. Delivery, external configuration and publication require separate owner authorization. For the server-only contact switch and mocked tests, see [Contact form setup](portfolio-docs/development/CONTACT_FORM_SETUP.md).

## Contributing and content accuracy

This is a personal portfolio. Keep project descriptions, experience, credentials, and outcomes consistent with the source records and verifiable evidence. Do not add invented metrics, claims, or credentials. Keep private information and secrets out of the repository.

## Copyright and third-party material

Copyright © 2026 Kaushik Yellanki. All rights reserved for my original work. See the [rights notice](LICENSE). Public access to the deployed portfolio does not grant a reuse license.

Third-party materials keep their own terms. See the MIT notices for [Kokonut UI](public/licenses/kokonut-ui-MIT.txt), [Radix Primitives](public/licenses/radix-ui-MIT.txt) and [Feather](public/licenses/feather-MIT.txt), the font licenses for [Geist](public/fonts/geist-OFL.txt), [Manrope](public/fonts/manrope-OFL.txt) and [Playfair Display](public/fonts/playfair-display-OFL.txt), and the [Twemoji favicon attribution](public/about.txt). The production build includes bundled dependency notices at `licenses/dependencies.md`. Media permissions are scoped to the approved use. See the [media inventory](portfolio-docs/MEDIA_ASSETS.md) and [MiniMe artwork provenance](src/assets/minime/README.md).
