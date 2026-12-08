# Project showcase

The local implementation maps 45 canonical records to 45 archive cards and 45 case studies. Six records retain their previous homepage order. Five entries use limited summaries. Private source, restricted scores, submitted receipts, nonpublic media, unpublished claim registers and employer attribution remain in the owning research documents. The five limited routes use client-side `noindex` and are excluded from the sitemap. These routes contain presentation-safe summaries and remain directly accessible. Search-engine directives are discovery controls.

## Finding work

The archive is at `/projects`, with case studies at `/project/:slug`. Search uses normalized title, aliases, description, technologies, taxonomy and event names and descriptions. Repeated selections in a facet use OR. Each selected facet and the search must match together. The active filter list can remove one selection at a time. Result counts update immediately, and Clear all restores the default catalog. Unused taxonomy values are absent from the controls. Counts beside facet options describe the whole catalog.

Use `q` for search and repeat `specialty`, `origin`, `contribution`, `domain`, `technology` or `status` for multiple selections. `sort` accepts `featured`, `newest`, `oldest`, `az` and `za`. Search edits replace the current history entry. Committed filter and sort changes make history entries. Returning from a directly opened archive card uses browser history to restore the results, scroll and card focus. The return link also has a real query-preserving URL for modified clicks.

Featured order uses the established six positions, followed by the catalog order. Chronological order uses the documented evidence date shown on each project, such as an event, repository snapshot, or release. Where only a month is known, the internal key uses its first day for ordering and the page shows the month. Unknown dates stay last in both directions. Equal dates keep catalog order.

Changing the header's Light/Dark switch preserves the archive URL, open filters, search text and matching results. Project cards, missing-media placeholders, case studies and archive controls use the shared appearance tokens. [Appearance and verification](KAUSHIK_DESIGN_SYSTEM.md#appearance-preference)

## Reading an engineering case study

Level 3 chapters describe the system, its implementation, workflow, trade-offs, validation and limitations where evidence supports them. A linked contents panel takes readers to stable chapter IDs such as `#architecture` or `#workflow`. Choosing another chapter updates the URL and moves focus to the heading while retaining the archive return context. Ordered process diagrams use the same reading order on desktop and mobile. Milestones, event details, media and related work appear only when available.

## Adding or updating a project

1. Review the canonical project record, evidence, related versions, media and reuse restrictions. Keep the established ID and public slug. A proposal for an additional homepage feature needs separate placement review.
2. Hand-author a `ProjectSummary` in the catalog or featured module. Use normalized arrays for specialization, origin, contribution, domain and lifecycle. The technology options come from the registered summaries. Keep dates qualified in the display label and use the neutral lifecycle value or empty classification where evidence is insufficient.
3. Add the approved engineering copy to `src/data/case-studies/<slug>.json`. Give each chapter a distinct stable ID, a title, and paragraphs or milestone items. For a short evidence-backed workflow, add an ordered list of steps. Use prose about the actual implementation and differentiate documented behavior, retrospective decisions and planned work. Keep private sources and unapproved claims outside the application.
4. Add verified media using the image guide, with accessible alternatives and captions as needed. Link to a demo only when the target has been checked and its role is known.
5. Register an indexable project in `public/sitemap.xml` on the canonical root host. Report modification dates only if substantiated. The generic route and search derive from the catalog and need no manual route registrations. Metadata updates after the SPA renders. Non-JavaScript crawlers can see default HTML metadata before rendering.
6. Run the maintained route and discovery tests, both builds, TypeScript, ESLint and browser verification. Confirm index and case-study coverage against the canonical inventory. Obtain reuse and release approval separately.

The homepage imports the featured summaries only. The archive and detail routes share the lazy catalog. The detail route uses Vite's module map to load a single narrative by slug. Project media uses the existing Vite base resolver. The legacy `projects.ts` snapshot still supports the assistant and challenge records. The canonical knowledge base stays outside the runtime.

## Classification counts

Projects may count toward more than one category in a dimension. The primary technical specialization is listed first in the matrix. For Farmer OS the public evidence supports the product concept and event context, while technical classification and technology tags remain unset. The three assessment records use public-safe technical briefs with limited attribution. Signal Daily has an architecture summary and reader relationship without an editorial source link.

| Dimension | Options and project counts |
| --- | --- |
| Specialization | Agentic systems (2) · API & integration (16) · Applied AI (6) · Backend (6) · Browser extensions (1) · Cloud infrastructure (1) · Data engineering (9) · Data science & analytics (10) · Desktop applications (1) · Developer tools (6) · Frontend (6) · Full-stack (17) · Generative AI (12) · Local AI (3) · Security & reliability (8) · System architecture (8) · Workflow automation (10) |
| Origin | Academic (1) · Event-associated build (4) · Hackathon & buildathon (14) · Personal (15) · Professional context (1) · Research & experiment (5) · Technical competition (3) · Training & capstone (2) |
| Contribution | Adapted implementation (7) · Open-source project (12) · Original project (32) · Public source (25) · Upstream contribution (1) |
| Domain | Agriculture (4) · Business operations (8) · Civic technology (2) · Communication & collaboration (2) · Consumer applications (8) · Developer productivity (12) · Education (10) · Finance & FinTech (3) · Fitness & wellness (2) · Healthcare (2) · Knowledge management (7) · Logistics & supply chain (3) · Media & content (4) |
| Technology | .NET (1) · Agent Skills (3) · AWS (1) · C# (1) · Chrome MV3 (1) · CSV (6) · Docker (1) · Express (3) · FastAPI (6) · Flask (1) · Gemini API (5) · Gemma (1) · Git (2) · GitAgent (1) · GitHub Pages (1) · Gmail API (1) · Google ADK (1) · Google Apps Script (1) · Google Cloud Run (2) · Google Sheets (1) · Google Translate (1) · Google Trends (1) · IndexedDB (1) · JavaScript (3) · JSON Schema (2) · Jupyter (2) · Mastra (1) · MongoDB (2) · Next.js (4) · Node.js (2) · Notion API (1) · OAuth (1) · Ollama (3) · OpenAI API (1) · OpenAPI (1) · OpenRouter (1) · OpenWeather (3) · PostgreSQL (2) · Python (20) · Qdrant (1) · React (13) · Reactor (1) · Recharts (1) · RSS (1) · Rust (1) · scikit-learn (1) · SQLite (3) · Streamlit (1) · Supabase (2) · Tableau (1) · TanStack Start (3) · TF-IDF (1) · Tree-sitter (1) · TypeScript (17) · Vercel (2) · Vite (3) · Vitest (2) · Web Speech API (2) · WebMCP (1) · WPF (1) · YAML (1) · YouTube Data API (1) |
| Lifecycle | Active (1) · Completed release (4) · Experimental (6) · Historical (2) · Prototype (29) · Retired (1) · Status unspecified (2) |

## Complete presentation matrix

| Project | Canonical ID | Runtime route | Technical | Origin | Contribution | Domain | Lifecycle | Archive | Detail |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AGROGUIA.AI | `project:agroguia-ai` | `/project/agroguia-ai` | Full-stack, Generative AI, API & integration | Hackathon & buildathon | Original project, Open-source project | Agriculture | Prototype | Yes · home 1 | Case study · indexable |
| Integrated Review of YouTube Videos | `project:youtube-review` | `/project/youtube-review` | Data science & analytics, Full-stack, API & integration | Academic | Original project, Public source | Media & content, Knowledge management | Historical | Yes · home 2 | Case study · indexable |
| Hazlo | `project:hazlo` | `/project/hazlo` | Frontend, Workflow automation, API & integration | Personal | Original project, Open-source project | Knowledge management, Consumer applications | Status unspecified | Yes · home 3 | Case study · indexable |
| AI Crowd Intelligence Assistant | `project:ai-crowd-intelligence` | `/project/ai-crowd-intelligence` | Full-stack, Generative AI | Hackathon & buildathon | Original project, Public source | Logistics & supply chain, Business operations | Prototype | Yes · home 4 | Case study · indexable |
| Sistemaa Electoral | `project:sistemaa-electoral` | `/project/sistemaa-electoral` | Full-stack, Generative AI, API & integration | Hackathon & buildathon | Original project, Public source | Civic technology, Education | Prototype | Yes · home 5 | Case study · indexable |
| FitZone Gym Membership Management System | `project:gym-membership` | `/project/gym-membership` | Full-stack, API & integration | Personal | Original project | Fitness & wellness, Business operations | Prototype | Yes · home 6 | Limited · noindex |
| Kisaan-Niti-AI | `project:kisaan-niti-ai` | `/project/kisaan-niti-ai` | Agentic systems, Full-stack, API & integration | Event-associated build | Adapted implementation, Open-source project | Agriculture | Prototype | Yes | Case study · indexable |
| Krishi Seva AI Agent | `project:krishi-seva` | `/project/krishi-seva` | Backend, API & integration | Hackathon & buildathon | Original project, Open-source project | Agriculture | Prototype | Yes | Case study · indexable |
| Farmer OS | `project:farmer-os` | `/project/farmer-os` | — | Hackathon & buildathon | Original project | Agriculture | Prototype | Yes | Case study · indexable |
| SchemeSeva | `project:schemeseva` | `/project/schemeseva` | Full-stack, Applied AI, Data engineering | Hackathon & buildathon | Original project, Adapted implementation, Open-source project | Civic technology | Prototype | Yes | Case study · indexable |
| Hemolytics | `project:hemolytics` | `/project/hemolytics` | Full-stack, Data engineering, Generative AI, Cloud infrastructure | Hackathon & buildathon | Original project, Public source | Healthcare, Business operations | Prototype | Yes | Case study · indexable |
| AI Diagnosis Prediction System | `project:ai-diagnosis-prediction-system` | `/project/ai-diagnosis-prediction-system` | Applied AI, Data science & analytics | Training & capstone | Public source | Healthcare, Education | Experimental | Yes | Case study · indexable |
| CarbonIQ | `project:carbon-iq` | `/project/carbon-iq` | Frontend, Data science & analytics, Generative AI | Hackathon & buildathon | Original project, Open-source project | Consumer applications | Prototype | Yes | Case study · indexable |
| StadiumSense AI | `project:stadiumsense-ai` | `/project/stadiumsense-ai` | Full-stack, System architecture, Applied AI | Event-associated build, Research & experiment | Original project, Open-source project | Logistics & supply chain, Business operations | Prototype | Yes | Case study · indexable |
| UtsavOS | `project:utsavos` | `/project/utsavos` | Full-stack, Generative AI, Workflow automation | Hackathon & buildathon | Original project, Public source | Consumer applications, Business operations | Prototype | Yes | Case study · indexable |
| Criscris Inception | `project:criscris-inception` | `/project/criscris-inception` | Frontend, API & integration, Generative AI | Hackathon & buildathon | Original project, Public source | Education, Business operations | Prototype | Yes | Case study · indexable |
| LoadGuard 3D | `project:loadguard-3d` | `/project/loadguard-3d` | Agentic systems, Full-stack, System architecture | Hackathon & buildathon | Original project, Public source | Logistics & supply chain | Prototype | Yes | Case study · indexable |
| ShieldRouter | `project:shieldrouter` | `/project/shieldrouter` | Data engineering, Workflow automation, Data science & analytics | Technical competition | Adapted implementation, Public source | Communication & collaboration | Prototype | Yes | Case study · indexable |
| Buy or Wait? | `project:buy-or-wait` | `/project/buy-or-wait` | Data engineering, Data science & analytics, Backend | Technical competition | Adapted implementation, Public source | Finance & FinTech | Prototype | Yes | Case study · indexable |
| SwitchForge | `project:switchforge` | `/project/switchforge` | Developer tools, Security & reliability, Workflow automation | Hackathon & buildathon | Original project, Public source | Developer productivity | Prototype | Yes | Case study · indexable |
| Nasiko ToolZip Contribution | `project:nasiko-toolzip` | `/project/nasiko-toolzip` | Developer tools, API & integration, System architecture | Hackathon & buildathon | Upstream contribution, Public source | Developer productivity | Prototype | Yes | Case study · indexable |
| PsyMatch | `project:psymatch` | `/project/psymatch` | Frontend, Backend, Data science & analytics | Personal, Research & experiment | Original project, Public source | Consumer applications | Experimental | Yes | Case study · indexable |
| VaaniPlan - Voice-First AI Daily Planning Assistant | `project:vaaniplan` | `/project/vaaniplan` | Full-stack, Generative AI, API & integration | Event-associated build | Original project, Public source | Consumer applications, Knowledge management | Prototype | Yes | Case study · indexable |
| Fitness OS | `project:fitness-os` | `/project/fitness-os` | Frontend, System architecture | Personal | Original project, Public source | Fitness & wellness | Prototype | Yes | Case study · indexable |
| WishList | `project:wishlist` | `/project/wishlist` | Full-stack, Security & reliability, API & integration | Personal | Original project, Open-source project | Consumer applications, Finance & FinTech | Retired | Yes | Case study · indexable |
| Retraza / ReversePath | `project:reversepath` | `/project/reversepath` | Full-stack, Generative AI, System architecture | Personal, Event-associated build | Original project, Adapted implementation, Public source | Knowledge management, Consumer applications | Prototype | Yes | Case study · indexable |
| Signal Daily | `project:signal-daily` | `/project/signal-daily` | Local AI, Generative AI, Data engineering, Workflow automation | Personal | Original project | Media & content, Knowledge management | Prototype | Yes | Case study · indexable |
| KAUSHIK Portfolio | `project:kaushik-portfolio` | `/project/kaushik-portfolio` | Frontend, Full-stack, System architecture | Personal | Original project, Public source | Media & content, Developer productivity | Active | Yes | Case study · indexable |
| MiniMe Kaushik | `project:minime-kaushik` | `/project/minime-kaushik` | Desktop applications, System architecture | Personal | Original project, Public source | Consumer applications | Prototype | Yes | Case study · indexable |
| Public Interest Analysis of Google Products | `project:google-product-analysis` | `/project/google-product-analysis` | Data science & analytics | — | — | Media & content | Historical | Yes | Case study · indexable |
| Winequality | `project:winequality` | `/project/winequality` | Data science & analytics, Applied AI | Research & experiment | Public source | Education | Experimental | Yes | Case study · indexable |
| House Price Prediction | `project:house-price-prediction` | `/project/house-price-prediction` | Data science & analytics, Applied AI | Research & experiment | Public source | Education | Experimental | Yes | Case study · indexable |
| GPT Integration Optimization | `project:gpt-integration-optimization` | `/project/gpt-integration-optimization` | Backend, API & integration, Generative AI | Professional context | — | Education | Prototype | Yes | Limited · noindex |
| Answer Plagiarism Detection | `project:answer-plagiarism-detection` | `/project/answer-plagiarism-detection` | Data science & analytics, Backend | — | — | Education | Prototype | Yes | Limited · noindex |
| Assessment Data Backup & Recovery | `project:assessment-backup-recovery` | `/project/assessment-backup-recovery` | Backend, Security & reliability | — | — | Education | Prototype | Yes | Limited · noindex |
| BuildSpec Agent | `project:buildspec-agent` | `/project/buildspec-agent` | Generative AI, Full-stack, API & integration | Training & capstone | Original project, Public source | Developer productivity, Education | Prototype | Yes | Case study · indexable |
| Local AI Side Panel | `project:local-ai-side-panel` | `/project/local-ai-side-panel` | Browser extensions, Local AI, API & integration | Personal | Original project, Open-source project | Developer productivity, Knowledge management | Completed release | Yes | Case study · indexable |
| Gemma 4 Local Project | `project:gemma-4-local-project` | `/project/gemma-4-local-project` | Local AI, API & integration | Research & experiment | Public source | Developer productivity, Education | Experimental | Yes | Case study · indexable |
| AI Free Tier Tracker | `project:ai-free-tier-tracker` | `/project/ai-free-tier-tracker` | Data engineering, Developer tools, Workflow automation | Personal | Original project, Open-source project | Developer productivity, Knowledge management | Status unspecified | Yes | Case study · indexable |
| Codebase Architect | `project:codebase-architect` | `/project/codebase-architect` | Developer tools, System architecture, Data engineering | Personal | Original project, Public source | Developer productivity | Experimental | Yes | Case study · indexable |
| Granular Git Commit Push | `project:granular-git-commit-push` | `/project/granular-git-commit-push` | Developer tools, Workflow automation, Security & reliability | Personal | Original project, Open-source project | Developer productivity | Completed release | Yes | Case study · indexable |
| Secure Inbox AI Agent | `project:secure-inbox-ai-agent` | `/project/secure-inbox-ai-agent` | Workflow automation, Security & reliability, API & integration, Applied AI | Personal | Original project, Public source | Communication & collaboration, Developer productivity | Completed release | Yes | Case study · indexable |
| Hibernator | `project:hibernator` | `/project/hibernator` | Developer tools, Workflow automation, Security & reliability | Personal | Original project, Open-source project | Developer productivity | Completed release | Yes | Case study · indexable |
| GhostTrace Guard | `project:ghosttrace-guard` | `/project/ghosttrace-guard` | Data engineering, Workflow automation, Security & reliability | Technical competition | Adapted implementation, Public source | Business operations, Developer productivity | Prototype | Yes | Case study · indexable |
| Vishwas Khata | `project:vishwas-khata` | `/project/vishwas-khata` | Full-stack, Data engineering, Security & reliability | Hackathon & buildathon | Original project, Adapted implementation | Finance & FinTech, Business operations | Prototype | Yes | Limited · noindex |

## Project stack, chronology and related navigation

| Project | Technology | Chronology evidence | Related project links |
| --- | --- | --- | --- |
| AGROGUIA.AI | Next.js, MongoDB, OpenWeather, OpenRouter, TypeScript | May 2026 · repository history | kisaan-niti-ai |
| Integrated Review of YouTube Videos | Flask, YouTube Data API, OpenAI API, Recharts, Python | January 2026 · earlier repository record | — |
| Hazlo | React, Web Speech API, Notion API, Vitest, Vercel | June 2026 · repository history | — |
| AI Crowd Intelligence Assistant | Node.js, Express, Gemini API, Google Cloud Run | April 2026 · challenge development | stadiumsense-ai |
| Sistemaa Electoral | Express, Gemini API, Docker, Google Cloud Run, Google Translate | April–May 2026 · challenge window | schemeseva |
| FitZone Gym Membership Management System | React, TypeScript, Google Apps Script, Google Sheets | — | fitness-os |
| Kisaan-Niti-AI | Google ADK, FastAPI, Next.js, MongoDB, OpenWeather, Gemini API | July 2026 · refinement history | agroguia-ai |
| Krishi Seva AI Agent | Python, OpenWeather, GitAgent | April 2026 · challenge build | — |
| Farmer OS | — | 25 April 2026 · event artifact | — |
| SchemeSeva | TypeScript, Gemini API, Qdrant, Mastra | July 2026 · original build period | sistemaa-electoral |
| Hemolytics | React, AWS | June 2026 · event build | — |
| AI Diagnosis Prediction System | Python, Streamlit, scikit-learn | March 2025 · training artifact | — |
| CarbonIQ | React, TypeScript, Vitest | June 2026 · challenge window | — |
| StadiumSense AI | Next.js, TypeScript | July 2026 · repository history | ai-crowd-intelligence |
| UtsavOS | Next.js, TypeScript | October 2026 · original build period | — |
| Criscris Inception | React, TypeScript, TanStack Start, Reactor | August 2026 · event build | — |
| LoadGuard 3D | WebMCP, TypeScript, React | August–September 2026 · challenge window | — |
| ShieldRouter | Python, CSV | August 2026 · solution development | buy-or-wait, ghosttrace-guard |
| Buy or Wait? | Python, CSV | September 2026 · challenge window | shieldrouter, ghosttrace-guard |
| SwitchForge | TypeScript, Node.js, OpenAPI, CSV | November 2026 · event build | — |
| Nasiko ToolZip Contribution | Rust, JSON Schema | 3 October 2026 · event and PR history | — |
| PsyMatch | JavaScript, Python, FastAPI | March 2026 · repository history | — |
| VaaniPlan - Voice-First AI Daily Planning Assistant | FastAPI, Python, Web Speech API, JavaScript | January 2026 · repository history | — |
| Fitness OS | React, TanStack Start, TypeScript, Vite | October 2026 · development evidence | gym-membership |
| WishList | React, TypeScript, Supabase, PostgreSQL | August 2026 · repository history | — |
| Retraza / ReversePath | React, TanStack Start, TypeScript, Supabase, PostgreSQL | August–October 2026 · two version histories | — |
| Signal Daily | Python, SQLite, Ollama, RSS | October 2026 · engineering history | kaushik-portfolio |
| KAUSHIK Portfolio | React, TypeScript, Vite, Vercel, GitHub Pages | — | minime-kaushik, signal-daily |
| MiniMe Kaushik | .NET, WPF, C# | September 2026 · desktop repository history | kaushik-portfolio |
| Public Interest Analysis of Google Products | Tableau, Google Trends | — | — |
| Winequality | Python, Jupyter, CSV | October 2023 · repository snapshot | house-price-prediction |
| House Price Prediction | Python, Jupyter, CSV | October 2023 · repository snapshot | winequality |
| GPT Integration Optimization | Python, FastAPI | — | — |
| Answer Plagiarism Detection | Python, TF-IDF | — | — |
| Assessment Data Backup & Recovery | Python, FastAPI | — | — |
| BuildSpec Agent | React, TypeScript, Express, Gemini API, Vite | July 2026 · repository history | — |
| Local AI Side Panel | Chrome MV3, Ollama, React, TypeScript, IndexedDB | September 2026 · public v0.1.1 release | — |
| Gemma 4 Local Project | Ollama, Python, Gemma | August 2026 · repository history | — |
| AI Free Tier Tracker | Python, YAML, JSON Schema | August 2026 · repository history | — |
| Codebase Architect | Python, Tree-sitter, JavaScript, TypeScript | September 2026 · repository history | — |
| Granular Git Commit Push | Python, Git, Agent Skills | September 2026 · repository history | hibernator |
| Secure Inbox AI Agent | Python, Gmail API, OAuth, Agent Skills | November 2026 · repository and release history | — |
| Hibernator | Python, Git, Agent Skills | November 2026 · version 0.2 engineering history | granular-git-commit-push |
| GhostTrace Guard | Python, SQLite, CSV | October 2026 · solution development | buy-or-wait, shieldrouter |
| Vishwas Khata | React, TypeScript, FastAPI, SQLite | October–November 2026 · two event editions | — |

[Design system](KAUSHIK_DESIGN_SYSTEM.md) · [Image guide](PROJECT_IMAGE_GUIDE.md)
