# Portfolio threat model

The browser answers from the public portfolio catalog and reviewed evidence on both hosting bases. Visitor questions and the bounded transcript stay in the current tab. The Vercel compatibility endpoint accepts explicit clients and its deployed handler returns deterministic evidence. The separate provider test path requires an injected shared admission store and server-only credentials. Analytics receives controlled categories and length buckets. Outward links and the optional newsletter form have separate trust boundaries.

| Boundary | Risk | Implemented control | Residual risk |
| --- | --- | --- | --- |
| Browser → assistant | High paid abuse and traffic | POST JSON only, 96 KiB declared or raw-body cap, parsed schema and size checks, 30 requests/minute per pseudonymous warm-instance client | Vercel may parse the body before the handler. Warm-instance limits cannot stop distributed traffic. |
| Function → OpenRouter | High cost and concurrency | An explicit `PORTFOLIO_PAID_AI=on` and a shared atomic reservation are required before dispatch, with a 300 ms deadline. The 20 requests per minute and two in-flight limits per warm handler remain a second bound. Missing, failed or exhausted admission returns the local answer. | Warm limits reset on cold starts. A shared-store adapter and account spending caps require separate approval and verification before enabling paid calls. |
| Visitor text and provider output → assistant UI | High manipulation and unverified claims | The browser keeps two public entity IDs for comparisons and renders plain text with approved links. The optional provider test path receives an approved excerpt and can select only its ID. | Explicit API clients submit a current question. The browser retains at most 25 displayed messages in memory and supports clearing the conversation. |
| Browser → assets, links, forms and analytics | High XSS, framing and private URL exposure | Framing and feature headers, enforced Vercel CSP, hashed boot scripts, credential-free HTTPS newsletter links, fixed Buttondown destination, path-only analytics | Live analytics, HSTS, range requests and effective policy remain deployment checks. |
| Public Git and Actions → release | High credential or supply-chain compromise | Immutable action pins, read-scoped checks, manual Pages job permissions, disabled checkout credential persistence, server-only configuration | Branch protection, account controls, secret scanning and recovery access need owner review. |

Vercel identity uses its documented overwritten `x-forwarded-for` header. Ambiguous or missing identity cannot authorize a paid call. A local server uses the socket address. The ingress map stores pseudonymous HMAC keys in memory using a per-instance secret. The provider timeout is 12 seconds and the completion cap is 500 tokens. The handler logs no raw prompts, responses, IPs or credentials. Fixed counters and latency buckets live only in process memory, with no public metrics endpoint or external retention. Automated tests mock OpenRouter and shared admission.

Analytics config and application events send only the origin and path for the page URL and referrer. Tests cover stripping query strings and fragments. Vercel uses an enforcing Content Security Policy. Local Chromium tests use mocked analytics responses and check the enforced policy in both appearances.

## Owner release and rollback checklist

1. Verify that eligible and contact requests return `source: local_fallback` in an approved preview. Keep paid traffic disabled unless a shared adapter, dedicated capped key, privacy settings and operational controls have been separately approved and verified.
2. Review provider spending caps and usage alerts, Vercel edge controls, MFA/passkeys, least privilege, GitHub branch protection and required checks. Monitor redacted error and quota counts with short retention.
3. Verify HTTPS/HSTS, effective CSP enforcement, live analytics, cache and range responses, and the retired résumé 410 on an approved deployment.
4. Set `PORTFOLIO_PAID_AI=off` in the affected deployment environment and activate a deployment carrying that value. If spend or key exposure is suspected, revoke the dedicated key at the provider. Confirm the rollback deployment also has paid AI disabled before routing traffic to it. Review only aggregate evidence before signing off on recovery.

## Public evidence review

Run `node scripts/build-assistant-evidence.mjs --check` before release. For an intentional public catalog change, regenerate without the flag and review the source, attribution, dates, limitations, links, and generated excerpts. Check the full entity fingerprint and update the pinned digest only after review. The digest detects drift. Protect the review and CI workflow against unreviewed changes.

Canonical Markdown is an audit inventory. The generator copies only the exact passages approved in `scripts/assistant-canonical.mjs` from tracked files. An approval must name an existing public citation and be reviewed again if the source passage changes. Run `node scripts/build-assistant-evidence.mjs --check --coverage` to inspect coverage and remaining source gaps. The compatibility endpoint rejects browser requests explicitly marked cross-site and returns `Cache-Control: no-store`.
