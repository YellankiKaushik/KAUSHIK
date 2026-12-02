---
name: portfolio-security-hardening
description: Protect the KAUSHIK assistant, browser headers, links, credentials and release automation.
---

# Portfolio Security Hardening

Start with `docs/PORTFOLIO_THREAT_MODEL.md`, `api/portfolio-chat.ts`, `src/server/portfolioChatLimits.ts` and `vercel.json`. Validate inputs before paid work and preserve local answers on limiter failure. Keep credentials and raw visitor inputs out of bundles and logs.

Use synthetic API tests and distinguish warm-instance controls, mocked integration and live enforcement. Stage CSP in Report-Only and verify hashes and legitimate origins. Review fresh audits and action pins. Identify account and infrastructure decisions for the owner.
