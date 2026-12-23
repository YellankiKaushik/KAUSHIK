# Media and technical figures

## Asset inventory

| Project | Presentation |
| --- | --- |
| [AGROGUIA.AI](projects/agroguia-ai.md) | Public landing screenshot and workflow figure |
| [Integrated Review of YouTube Videos](projects/youtube-review.md) | Text case study |
| [Hazlo](projects/hazlo.md) | Approved local-only capture with a synthetic note, plus the public empty inbox |
| [AI Crowd Intelligence Assistant](projects/ai-crowd-intelligence.md) | Source-grounded workflow figure |
| [Sistemaa Electoral](projects/sistemaa-electoral.md) | Source-grounded workflow figure |
| [FitZone Gym Membership Management System](projects/gym-membership.md) | Empty public-facing member lookup form in the limited case study |
| [Kisaan-Niti-AI](projects/kisaan-niti-ai.md) | Public landing screenshot and workflow figure |
| [Krishi Seva AI Agent](projects/krishi-seva.md) | Source-grounded workflow figure |
| [Farmer OS](projects/farmer-os.md) | Text case study |
| [SchemeSeva](projects/schemeseva.md) | HiDevs × Mastra landing screen, Codex edition public catalog and workflow figure |
| [Hemolytics](projects/hemolytics.md) | Text case study |
| [AI Diagnosis Prediction System](projects/ai-diagnosis-prediction-system.md) | Source-grounded workflow figure |
| [CarbonIQ](projects/carbon-iq.md) | Public landing screenshot and source-grounded workflow figure |
| [StadiumSense AI](projects/stadiumsense-ai.md) | Source-grounded workflow figure |
| [UtsavOS](projects/utsavos.md) | Later public showcase with a synthetic event example |
| [Criscris Inception](projects/criscris-inception.md) | Public scenario briefing screenshot and source-grounded workflow figure |
| [LoadGuard 3D](projects/loadguard-3d.md) | Public landing screenshot with an example proposal and workflow figure |
| [ShieldRouter](projects/shieldrouter.md) | Source-grounded workflow figure |
| [Buy or Wait?](projects/buy-or-wait.md) | Source-grounded workflow figure |
| [SwitchForge](projects/switchforge.md) | Text case study |
| [Nasiko ToolZip Contribution](projects/nasiko-toolzip.md) | Source-grounded workflow figure |
| [PsyMatch](projects/psymatch.md) | Text case study |
| [VaaniPlan - Voice-First AI Daily Planning Assistant](projects/vaaniplan.md) | Public voice entry and schedule panels plus workflow figure |
| [Fitness OS](projects/fitness-os.md) | Text case study |
| [WishList](projects/wishlist.md) | Text case study |
| [Retraza / ReversePath](projects/reversepath.md) | Public ReversePath Vibe Sprint landing screenshot |
| [Signal Daily](projects/signal-daily.md) | Public reader screenshot and workflow figure |
| [KAUSHIK Portfolio](projects/kaushik-portfolio.md) | Production project archive screenshot |
| [MiniMe Kaushik](projects/minime-kaushik.md) | Text case study |
| [Public Interest Analysis of Google Products](projects/google-product-analysis.md) | Text case study |
| [Winequality](projects/winequality.md) | Text case study |
| [House Price Prediction](projects/house-price-prediction.md) | Text case study |
| [GPT Integration Optimization](projects/gpt-integration-optimization.md) | Text case study |
| [Answer Plagiarism Detection](projects/answer-plagiarism-detection.md) | Text case study |
| [Assessment Data Backup & Recovery](projects/assessment-backup-recovery.md) | Text case study |
| [BuildSpec Agent](projects/buildspec-agent.md) | Source-grounded workflow figure |
| [Local AI Side Panel](projects/local-ai-side-panel.md) | Text case study |
| [Gemma 4 Local Project](projects/gemma-4-local-project.md) | Text case study |
| [AI Free Tier Tracker](projects/ai-free-tier-tracker.md) | Text case study |
| [Codebase Architect](projects/codebase-architect.md) | Existing workflow figure |
| [Granular Git Commit Push](projects/granular-git-commit-push.md) | Source-grounded plan and execution workflow figure |
| [Secure Inbox AI Agent](projects/secure-inbox-ai-agent.md) | Text case study |
| [Hibernator](projects/hibernator.md) | Text case study |
| [GhostTrace Guard](projects/ghosttrace-guard.md) | Existing workflow figure |
| [Vishwas Khata](projects/vishwas-khata.md) | Source-grounded workflow figure |

Workflow figures render as text and preserve reading order. Application screenshots and event photography require a known version, appropriate rights, accessible descriptions and review of the visible content.

## Review and reuse

Event and experience pages in this release use text and approved source links. An event photo or work sample needs an owner-confirmed source, permission for the people and content shown, and an accessible caption and alternative text. Keep private screenshots and credential documents outside the build. Where a capture is unavailable, use a source-grounded workflow figure or keep the case study text-first.

The project media selection is driven by the catalog and the files present in the build. The approved Hazlo capture uses synthetic note text. The Granular Git Commit Push workflow figure documents the existing plan and execution contract.

New captures use optimized WebP files with intrinsic dimensions and descriptive alt text. Cards use the first image, case studies offer the file at full size, and matching challenges reuse the same file with a caption that identifies the edition where relevant. Cards omit the image area when a suitable capture is unavailable. Private originals and the capture register stay outside the public build.

## Media intake

| Approved update | Canonical placement | Public placement |
| --- | --- | --- |
| Achievement | Add a standalone recognition to [CREDENTIALS.md](CREDENTIALS.md). Record a related outcome in its owning event, project or experience record and add an achievement index link. | Add the approved card to `src/data/careerRecords.ts` and link its public detail route or issuer evidence. |
| Certificate | [CREDENTIALS.md](CREDENTIALS.md) owns standalone credential details. The individual experience record owns a certificate earned through that engagement. | Prefer the verified public issuer or registry link in `src/data/careerRecords.ts`. An approved, redacted image may go under `public/media/credentials/<credential-slug>/` once a public presentation is approved. |
| Event photograph | Record provenance, caption, alt text and edition in `events/<event-slug>.md`. | Place approved derivatives under `public/media/events/<event-slug>/` only when an event rendering change is approved. Current event pages use text and links. |
| Project screenshot | Record the version, synthetic-data status, provenance, caption and alt text in `projects/<project-slug>.md`. | Put the approved image under `public/projects/<project-slug>/` and register it in `src/data/projectScreenshots.ts` with dimensions and event association when relevant. |
| Hero reel | Record publication scope, creator, caption or transcript requirements and replacement version here. | Replace `public/media/personal-reel.mp4` after review. See the [hero media guide](../docs/PORTFOLIO_HERO_MEDIA.md) for encoding and validation. |

Review the exact public file for visible personal information, confidential screens, private notifications and embedded metadata. Every file under `public/` is copied into the build even if no page links to it. Confirm the asset is covered by its creator's permission and review third-party rights before adding it.

## Current hero reel

Updated 2026-12-23 with Kaushik's owner-created silent portrait montage for public portfolio display. The full 61.93-second sequence is served as H.264/yuv420p at 1440 × 2560 and 30 fps, with fast-start metadata and no audio (37,639,688 bytes). The existing accessible caption describes the technology meetups and hackathons shown. The exact 2160 × 3840, 60 fps HEVC source is preserved in the local source backup outside the repository and public build.
