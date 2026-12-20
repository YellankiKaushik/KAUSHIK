# Contact form: local implementation and delivery setup

Local development addition against HEAD `0e0e0d848c5db986f5c5c132aa1b3af7e3840ba1`, 2026-12-19 IST. This is an implementation guide, not evidence of deployment or inbox delivery. Owner review and release approval remain separate.

## Ownership and behavior

**Local candidate checkpoint (2026-12-20):** `CONTACT_DELIVERY=off` (or any explicit value other than `on`) blocks provider dispatch even with otherwise valid configuration. Unset retains previous behavior; verify the intended deployed state before any future release. Hosted non-development requests require a single valid platform client IP, equivalent IPv6/mapped addresses share quota buckets, and confirmation distinguishes acceptance for delivery from inbox receipt. No external activation or real send is authorized. Warm-instance quotas remain nondistributed.

- [GetInTouchSection](../../src/components/GetInTouchSection.tsx) retains the existing `#contact` section, introduction, canonical [public email](../PERSONAL_PROFILE.md) and email-click analytics. [SiteFooter](../../src/components/SiteFooter.tsx) continues to choose full/compact/absent contact by route. Only full contact offers a direct form; compact variants retain the email link.
- [ContactForm](../../src/components/ContactForm.tsx) initially displays an amber Send a Message button; opening reveals a centered, left-aligned form card with name/email/message, Back and a wide submit action. [Scoped CSS](../../src/components/ContactForm.css) uses existing card, control, border, gold, type and focus tokens; the entrance is 180 ms only without reduced motion. No new global palette, font, route or dependency.
- Opening focuses the name field; Back restores focus to the invitation. The form uses native controls, inline associated validation and live feedback. Sending locks the inputs/Back/submit; failed attempts retain the draft, successful confirmation clears it. If disabling the submit button drops focus to the document during a failed submission, focus returns to the now-available submit button without moving focus away from another active control. Nothing is written to browser storage, analytics or the professional knowledge base. Changes to the normalized payload produce a new request ID; retries with identical content in the same mounted component reuse the ID. Reloading or editing may create a different ID, so do not promise exactly-once delivery.
- Vercel/root build posts same-origin JSON to `/api/contact`. Static `/KAUSHIK/` Pages builds explicitly show email-only availability; there is no cross-origin proxy. Ordinary Vite dev displays the form but does not serve serverless functions.

## Delivery configuration (owner action, not performed)

The [serverless handler](../../api/contact.ts) uses the Resend HTTPS send-email API directly with built-in fetch. No vendor SDK is needed. The owner controls these server-only variables (see [.env.example](../../.env.example)):

| Variable | Setup |
|---|---|
| `RESEND_API_KEY` | Create a restricted sending key in the owner's authorized Resend account; keep it server-side. Never use a `VITE_` prefix or put the key into Git, browser JS, screenshots or chat. |
| `CONTACT_TO_EMAIL` | Approved recipient: `kaushikyellanki@gmail.com` (canonical public contact). Never accept a recipient from the visitor's request. |
| `CONTACT_FROM_EMAIL` | A single bare sender address on an approved verified sending domain, e.g. `contact@your-verified-domain.example` (placeholder only). Do not use the visitor address or the owner's Gmail address as From unless verified for sending. |

Read [Resend send-email API](https://resend.com/docs/api-reference/emails/send-email), [idempotency keys](https://resend.com/docs/dashboard/emails/idempotency-keys) and [testing-domain restrictions](https://resend.com/docs/knowledge-base/403-error-resend-dev-domain). Resend's testing domain may only send to the account's own address; verify a domain and authorize its DNS configuration separately before arbitrary recipient delivery. Set the three variables using the Vercel project's protected environment settings only after owner approval, with the correct environments selected. No account creation, DNS, environment or deployment changes were performed. Keep production credentials out of preview unless deliberately approved.

## Safe localhost review

### Optional distributed admission (2026-12-20 local candidate)

The default `CONTACT_ADMISSION=local` (or unset) retains existing behavior. The opt-in `redis` mode uses the Upstash Redis HTTPS command API without a client SDK; it atomically checks and consumes both four attempts per pseudonymous visitor and 30 aggregate attempts per 600-second window. The database's TTL, not an individual instance's clock, determines expiry. Local quotas and two concurrent attempts still apply. Denials return 429; invalid configuration, an unavailable/invalid store response or timeout returns 503 without sending email. The admission and provider share the existing eight-second deadline; retries can consume additional slots even if Resend deduplicates the message. The quota is fixed-window, not a rolling-window guarantee. No API call was made to a real store. The mocked two-handler test verifies the request contract, not the actual deployed Redis implementation.

Owner activation checklist (not authorized by local review):

1. Choose an approved dedicated Redis database for the production contact quota, or use a Vercel Firewall rule as a separate edge safeguard. Review plan/usage costs and data-processing terms. See [Redis REST API](https://upstash.com/docs/redis/features/restapi) and [Vercel Firewall rate limits](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting). An IP-only edge rule is not an aggregate provider budget.
2. Confirm the store supports atomic `EVAL`, `GET`, `EXISTS`, `SET ... EX` and `INCR`, and does not evict active quota entries. Use a dedicated store/token, least privilege where supported, and separate preview/test namespaces or databases. Store URL must be an HTTPS `*.upstash.io` endpoint with no credentials in its URL; `CONTACT_REDIS_TOKEN` is server-only. Generate `CONTACT_RATE_SECRET` as 32 random bytes encoded as 64 hex characters, identical across production instances. Never paste it into logs or public configuration. Rotation resets per-address identity; plan it deliberately. Redis sees only the HMAC-derived identifier and count/TTL, not the visitor's name, email, message or raw address.
3. Configure `CONTACT_ADMISSION=redis` and all three server-only values together in the authorized environment. Leave `CONTACT_DELIVERY=off` while checking store configuration. In a separate approved synthetic staging environment, verify deny/outage/expiry/concurrent admission and then mocked provider behavior. A real provider activation remains separate. Do not silently switch to local rate limits on store outage; disable delivery and use the email fallback until resolved.
4. Confirm verified Resend sending domain (DNS verification completed), permitted bare `CONTACT_FROM_EMAIL`, authorized `CONTACT_TO_EMAIL`, restricted send-only `RESEND_API_KEY`, and correct Vercel environment scopes. Ensure the same-origin allowlist matches the intended host. Only then approve `CONTACT_DELIVERY=on`. For existing unset values, verify intent rather than assuming off. Verify one separately approved synthetic message: provider acceptance ID, delivery event, and actual receipt are different checkpoints. Do not log message contents or credentials. Keep paid AI and analytics settings independent.
5. Review provider quota and failure alerts; monitor aggregate 429/502/503 rates, delivery-event failures and unexpected spend without message contents or raw IP. In an incident, set delivery off using owner-approved account controls, revoke/rotate exposed credentials if needed, preserve redacted incident evidence, and retest synthetic requests before re-enabling. No account or DNS action was performed in this local cycle.

### Safe preview commands

From the repository root, with existing dependencies:

```powershell
node scripts/dev-contact.mjs
```

Open `http://127.0.0.1:5173/#contact`. This starts Vite with root base and a local-only middleware for the real contact handler with empty configuration and a provider stub that forbids network sends. Env-file loading is disabled; normal valid submissions intentionally return the unavailable state, never fake success. Use a synthetic name/address/message. Stop the process with Ctrl+C. If port 5173 is occupied, stop only your own previous preview before retrying.

Frontend-only alternative: `npm run dev -- --base / --host 127.0.0.1` (no API handler; graceful fallback). For actual provider verification, after separate authorization and verified sending configuration, use the already installed Vercel CLI with an authorized linked project, `vercel dev --listen 127.0.0.1:3000`, and securely supply server-side values through the supported Vercel local environment. Do not run login/link/pull or create a project without approval; Vercel dev may prompt for them. Development origin must match the loopback Host. Send only one approved synthetic test to the configured recipient and confirm separately both provider acceptance and inbox reception. The local preview script must not be repurposed for live delivery.

## API contract and privacy

`POST /api/contact` accepts uncompressed `application/json` with exactly `name`, `email`, `message`, empty `website` (honeypot), and UUIDv4 `requestId`. Names ≤100, email ≤254, message 10–3,000 trimmed characters (raw maxima also enforced), body ≤16 KiB by declared length and measured raw/serialized body. Control/header characters and extra keys are rejected. Vercel's platform parser may acquire the body before application checks; this is an application bound, not a transport-level guarantee. Local development requires matching HTTP loopback origin; Vercel production/preview accepts the approved production origin or platform `VERCEL_URL`, matching Host and same-origin Fetch Metadata when provided. No CORS; Origin checks deter browser cross-site submissions, not arbitrary scripted traffic. Custom domains require deliberate review of this allowlist.

Only server configuration controls `from` and `to`; validated visitor mail is Reply-To. Subject is constant; contents are plain text, not HTML or custom headers. Provider has 8s abort timeout and 8 KiB response budget; client 12s. Resend idempotency keys last 24h (provider contract); UI additionally synchronously guards double-clicks. The server accepts success only on a successful provider JSON response containing a nonempty ID, returning `{ "ok": true }`; this means provider accepted the request, **not** that Gmail received it. All errors are minimal `{ "ok": false, "code": "..." }` with no provider payload or visitor text; no caching. Statuses: 400 invalid/honeypot, 403 origin, 405 method, 413 size, 415 content type, 429 rate limited, 502 provider failure/timeout, 503 configuration missing.

Warm-instance policy before provider calls: four attempts per address per ten minutes, 30 total per ten minutes, two in flight, bounded map, HMAC-hashed address or shared unknown bucket; use platform client IP on Vercel, socket locally. No raw IP, message or email logging in application code. This is **not distributed abuse protection**; instance restarts/scaling and scripted traffic can bypass warm quotas. Before enabling publicly, review provider spend/quota alerts, platform-level rate limits or an authorized shared limiter/bot protection, abuse monitoring, and provider data processing/retention. No newsletter signup or analytics data is sent; Resend and the receiving mailbox necessarily process the submitted message. No provider credential or response is sent to the client. Existing CSP self connection and filesystem API routing support this change without weakening policy.

## Verification

Run `node --test tests/contact.test.mjs` (synthetic provider, validation, origin, limits, failure, recipient and idempotency); use the full [regression framework](VERIFICATION_AND_REGRESSION_FRAMEWORK.md) for repository checks. With a Vercel Build Output API artifact, set `PORTFOLIO_VERCEL_OUTPUT` to its output directory and run the same suite to import the packaged Node.js handler; the [frontend workflow](../../.github/workflows/newsletter-check.yml) now runs both packaged assistant and contact suites. [Browser contact fixture](../../tests/browser/contact.mjs) is invoked by `node tests/browser/run.mjs --contact` and the existing full browser runner. It intercepts all contact POST requests and exercises 360/390/768/1024/1440 light/dark, disclosure, focus, validation, disabled sending, draft preservation, retries, rate-limit/failure/unavailable/non-JSON/success, card overflow and static fallback. Scoped axe checks run at 390 and 1440 in both themes. Requires the established Playwright/axe toolchain and both root/Pages previews; see [CI guide](CI_DEPLOYMENT_AND_GIT_WORKFLOWS.md). No real provider traffic in automated tests. Browser and manual 125/200% zoom, screen-reader, mobile keyboard, packaged Vercel execution and email delivery are separate acceptance steps; don't infer them from frontend builds. Preserve the known historical 360px header overflow independently of the card.

### Local development verification record (2026-12-19)

Node 24.16.0 on Windows: 8/8 contact tests, 263/263 complete Node tests, 24/24 assistant benchmark, 145/145 assistant acceptance, evidence check (533 narrative excerpts across 45 projects and 34 events), both TypeScript project checks, strict contact API/shared validator type check, ESLint, and root/Pages Vite frontend builds passed. Build outputs were isolated outside the repository; neither client JS build contained `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` or the Resend API hostname. No dependencies changed. The local-review server reported listening, but loopback HTTP was denied by the execution environment and the managed browser timed out. The browser runner could not load Playwright. Thus rendered form, touch, zoom, axe, packaged serverless and real delivery remain unverified; UI browser tests are implemented but unexecuted. Dependency audit not rerun (no dependency changes). Owner review localhost and separately authorize provider setup/test and publication.

### Final integration review (2026-12-19)

Owner reviewed localhost and approved the visual direction; the subsequent source review left CSS, typography, layout and colors unchanged. The scoped corrections recover keyboard focus when a failed submission leaves focus on the document, remove unnecessary labelling of a generic wrapper, extend the synthetic browser checks, and include the packaged contact suite in the existing `frontend` CI job. At the same HEAD, Windows Node 24.16.0: 9/9 source-loaded contact tests, 264/264 complete Node tests, 24/24 assistant benchmark, 145/145 acceptance, assistant evidence check (533 narrative excerpts), both project TypeScript checks, strict API/validator type check, ESLint, and both Vite builds passed. The Pages bundle contains the explicit static email fallback and omits the contact endpoint; root contains the same-origin endpoint. Neither build contains the server-only config names or Resend hostname. Using the installed Vercel CLI 54.4.1's Node builder in an isolated temporary source copy with existing tooling and installation disabled, the Node 24.x function was compiled, traced and imported with request/response helpers enabled; **9/9 provider-mocked tests passed against the packaged handler**. The local builder emitted lockfile-parsing warnings but completed successfully. This was a function-level artifact check, not a full Vercel CLI deployment or hosted HTTP invocation. The existing CI standalone packaging job will verify the actual complete build when the owner authorizes publication.

The safe review server reported listening with empty injected configuration and a throwing provider stub; the Windows sandbox forbade loopback HTTP access and the in-app browser timed out. Browser/axe execution also stopped because Playwright was unavailable. Therefore post-correction rendered viewport, touch, zoom and keyboard/axe acceptance remains pending despite the owner's earlier visual approval. Both npm production and full advisory audit attempts could not resolve `registry.npmjs.org`; require the normal CI advisory checks before merge. No provider was called; production env/sender verification, actual acceptance, inbox receipt and deployment remain unverified. Release is ready for owner review with configuration required, not ready to claim live delivery.

## Exact candidate release scope

The approved-form candidate is limited to these 21 paths (13 modified tracked, 8 new). The local `main`, cached `origin/main` and GitHub's read-only branch result matched `0e0e0d848c5db986f5c5c132aa1b3af7e3840ba1` during this review; terminal remote lookup was network-blocked. GitHub's active Protect main ruleset requires a PR and strict up-to-date `frontend` status checks, protects against branch deletion and non-fast-forward updates, and permits merge commits with no bypass actors. Re-establish current `main` and remote parity through terminal Git at publication, review hashes and status, and only after separate publication approval copy the exact paths to a clean isolated feature worktree (suggested branch `feat/contact-form`). Use file-level Conventional Commits in dependency order: shared validation, endpoint, configuration example, CSS, form, integration, preview, tests, browser runner and CI check, then setup and independent documentation. Verify the exact PR path set and required checks (including actual packaged APIs, both builds, browser and advisory audit) before a protected-main merge; never stage or publish the mixed owner workspace. The missing provider configuration is not a blocker to reviewing and publishing a safe unavailable-fallback implementation, but is a blocker to enabling/claiming direct delivery. Confirm owner-approved activation and a separate real send before declaring delivery complete.

```text
src/utils/contactValidation.ts
api/contact.ts
.env.example
src/components/ContactForm.css
src/components/ContactForm.tsx
src/components/GetInTouchSection.tsx
scripts/dev-contact.mjs
tests/contact.test.mjs
tests/browser/contact.mjs
tests/browser/run.mjs
.github/workflows/newsletter-check.yml
portfolio-docs/development/CONTACT_FORM_SETUP.md
portfolio-docs/development/ACCESSIBILITY_AND_BEHAVIOR_CONTRACTS.md
portfolio-docs/development/AI_HANDOFF.md
portfolio-docs/development/COMPONENT_AND_MOTION_PATTERNS.md
portfolio-docs/development/DATA_AND_CONTENT_FLOWS.md
portfolio-docs/development/FEATURE_CATALOG.md
portfolio-docs/development/README.md
portfolio-docs/development/SECURITY_AND_PRIVACY_ARCHITECTURE.md
portfolio-docs/development/TECHNICAL_ARCHITECTURE.md
portfolio-docs/development/VERIFICATION_AND_REGRESSION_FRAMEWORK.md
```

Exclude all four existing unrelated owner documentation edits and unrelated untracked work; preserve other worktrees and stashes. No branch, worktree, staging, commit, push, PR, merge, deployment or live send occurred in this review.
