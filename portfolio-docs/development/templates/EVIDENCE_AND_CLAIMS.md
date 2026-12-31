# Evidence and claim register template

Copy into a dossier or permitted private working note. Include only approved entries in canonical Markdown. Keep private source locators, raw captures, unredacted credentials, private registration links and approval conversations outside the public repository.

Use a stable namespace based on the owning record, for example `project:<slug>:E01` and `project:<slug>:C01` or `event:<slug>:E01` and `event:<slug>:C01`. Use the actual owning namespace for other record types. Assign IDs once and cite them wherever a material statement is reused. If a new source supersedes an earlier one, preserve both references with the applicable version and date. Reuse existing IDs if already established. Cross-reference evidence shared between related records with its owning ID.

## Evidence register

| Evidence ID | Source type | Title or path | Exact public URL or inspected revision and path | Publisher or attribution | Published date | Date inspected and access | Supports and limits |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Namespace:E01] | [Official, owner account, source code, test, demo, archive, retrospective or other] | [Title or repo-relative path] | [Clean URL, commit and path, or private reference ID] | [Who provided it] | [Date or unknown] | [YYYY-MM-DD, inspected / located only / inaccessible] | [Specific location or passage, what it establishes, scope and limits] |

A located search result can identify a candidate source. Record exactly what was visible and seek corroboration before citing unseen content. For external URLs remove tracking and private tokens. For Git evidence record the repository, exact revision, path and precise code or diff location. For observed behavior record the environment, version and procedure. Distinguish public demos from local behavior and author credit from code ownership.

## Claim register

| Claim ID | Exact scoped claim | Evidence IDs | Evidence status | Attribution and time scope | Owner approval | Permitted reuse | Conflicts, follow-up or supersession |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Namespace:C01] | [One checkable statement] | [IDs] | [Status below] | [Basis, person or team, version or date] | [Pending / approved (OWNER APPROVED) / declined, scope and date] | [Private only / canonical GitHub / named site surface / assistant / cleared media use] | [Alternatives, missing evidence or replacement claim] |

## Evidence status

| Status | Meaning |
| --- | --- |
| **VERIFIED** | Evidence was inspected and directly supports the precise claim in its stated scope. Record how it was independently checked when applicable. |
| **EXTRACTED** | A fact was captured from identified source, configuration, data or documentation. Attribute it and avoid treating this as proof of successful execution or deployment. |
| **NEEDS VERIFICATION** | Some evidence exists, but the claim is unconfirmed, conflicting or inaccessible at the needed level. |
| **INFERRED** | A reasoned interpretation supported indirectly by evidence. Identify the reasoning and qualify any approved reuse. |
| **MISSING** | No evidence is available for the claim after the recorded search. |
| **OUTDATED** | Evidence or a claim applies to an earlier state. Preserve its date and note what superseded it or remains unconfirmed now. |

**OWNER APPROVED** is an approval attribute. It can authorize reuse of appropriately attributed first-person experience, but provides no independent verification, broader publication rights or clearance for unrelated surfaces. A primary source may verify an advertised agenda or public outcome while leaving personal participation unknown.

## Review and reconciliation

1. Record each material claim separately and match evidence at the same scope. Label owner-reported experience, independent confirmation, extracted implementation facts, historical facts, retrospective technical analysis, assumptions and future recommendations distinctly.
2. Document contradictory values and relevant source dates, editions, versions and definitions. Explain which claim applies to which context, or keep the disputed claim unverified.
3. Check previous research reports against original sources. Record unresolved gaps, affected surfaces, and useful next evidence or the specific confirmation that is needed.
4. Review approved wording and granted reuse per claim. Promote only approved facts with their scope and attribution. Treat website citations and assistant excerpts as explicit projections with their own eligibility.
