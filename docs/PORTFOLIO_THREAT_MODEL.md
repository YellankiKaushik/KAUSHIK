# Portfolio threat model

The public browser crosses the Vercel edge and serverless runtime before reaching the assistant. The function can reach Redis and OpenRouter with server-only credentials. Analytics, outward links, and the optional newsletter form are separate browser trust boundaries. The public Git repository and CI supply the code. Deployment credentials, provider spend and visitor input need separate protection.

| Boundary | Risk | Implemented control | Residual risk |
| --- | --- | --- | --- |
| Browser → assistant | High paid abuse and traffic | POST JSON only, 96 KiB declared or raw-body cap, parsed schema and size checks, 30 requests/minute per pseudonymous warm-instance client | Vercel may parse the body before the handler. Warm-instance limits cannot stop distributed traffic. |
| Functions → Redis → OpenRouter | High cost and concurrency | Atomic shared admission, TTL request counters and expiring leases. Paid work also requires local admission. Missing shared admission returns a local answer. | A live Redis service and deployment verification are required for paid enhancement. Provider-account limits control actual dollars. |
| Visitor text and provider output → assistant UI | High manipulation and unverified claims | Server-led eligibility and grounding, assistant history discarded, bounded user turns, timeout, response shape and length checks, verified HTTP(S) link comparison and plain text rendering | The output check cannot prove every prose claim. |
| Browser → assets, links, forms and analytics | High XSS, framing and private URL exposure | Existing framing/feature headers, CSP Report-Only, hashed boot scripts, credential-free HTTPS newsletter links, fixed Buttondown destination, path-only analytics | Live analytics, HSTS, range requests and effective policy remain deployment checks. |
| Public Git and Actions → release | High credential or supply-chain compromise | Immutable action pins, read-scoped checks, manual Pages job permissions, disabled checkout credential persistence, server-only configuration | Branch protection, account controls, secret scanning and recovery access need owner review. |

Vercel identity uses its documented overwritten `x-forwarded-for` header. Ambiguous or missing identity cannot authorize a paid call. A local server uses the socket address. Redis receives an HMAC client key and a random lease. Defaults are 6 paid requests per client per minute, 20 per minute globally, 200 per UTC day and two shared concurrent calls. Leases expire after 20 seconds. The provider timeout is 12 seconds and the completion cap is 500 tokens. The handler emits no raw prompts, responses, IPs or credentials. Automated tests mock Redis and OpenRouter.

Analytics config and application events send only the origin and path for the page URL and referrer. Tests cover stripping query strings and fragments. Local Chromium verified the candidate CSP in both appearances. A separate enforcing fixture used mock analytics responses to verify the allowed origins and confirmed that an unapproved inline script was blocked. The release candidate remains Report-Only.

## Owner release and rollback checklist

1. Choose paid AI continuity or explicitly approve local-only answers. For continuity, authorize a Redis endpoint and configure its REST credentials and a random server-only salt. Verify admission, quota reset, lease recovery and environment isolation before production.
2. Review provider spending caps and usage alerts, Vercel edge controls, MFA/passkeys, least privilege, GitHub branch protection and required checks. Monitor redacted error and quota counts with short retention.
3. Verify HTTPS/HSTS, effective Report-Only policy, live analytics, cache and range responses, and the retired résumé 410 on an approved deployment before considering enforcement.
4. Use `PORTFOLIO_PAID_AI=off` to halt paid requests during abuse. Revoke and rotate leaked keys. For a release regression, use the last approved Vercel deployment for immediate recovery and revert the affected commits through normal Git history.
