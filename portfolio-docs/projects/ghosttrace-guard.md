# GhostTrace Guard

## 01. Project Identity and Metadata

project:ghosttrace-guard · Technical competition · October 2026 · solution development

[Engineering case study route](https://kaaush.vercel.app/project/ghosttrace-guard)

## 02. Executive Summary

A Python batch audit that reconstructs whether fictional customer data has been deleted by checking evidence across systems and time.

## 03. Origin and Motivation

- [HackerRank Orchestrate — October](../events/hackerrank-orchestrate-2026-10.md)

- Individual Ghost Data Still Exists challenge. The solution branch extends the starter repository.

## 04. Problem Statement

### Background

A deletion ticket can say ‘complete’ while records still survive in exports, logs, replicas, or backups. The challenge asked for a traceable reconstruction from supplied evidence.

### Origin and motivation

GhostTrace Guard was built for HackerRank Orchestrate’s online data-deletion challenge. It reconstructs each case using the evidence that was available at a specified audit instant.

### Next steps

Evidence conflicts and ambiguous identity transitions are the most valuable cases for further verification.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A Python evidence pipeline resolves historical identity links and reconstructs case state at the requested time before applying policy and building ordered action plans.

## 10. Technology Stack and Selection Rationale

Python, SQLite, CSV

## 11. Application Workflow and Data Flow

### Workflow

The Python batch CLI loads cases, identity records, rules and evidence files. It processes cases in stable order, resolves relevant records against the audit time, then assembles a proposed disposition and structured output for verification.

1. Load audit cases
2. Reconstruct evidence at the audit time
3. Propose a disposition
4. Validate the output

## 12. Features and Functionality

### Implementation

Strict mode requires proof for the proposed plan. Candidate mode can emit a best-effort file with uncertainty retained. Evidence locators and source checks remain attached to the decision.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

Point-in-time handling matters because later events can change the apparent state of an earlier case. The documented full-dataset run used deterministic processing without model calls. Optional model integrations are separate from the release path shown here.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The documented candidate check passed basic output and citation checks but still failed required plan phases for three cases.

The repository documents Python tests, a public-sample scorer, two validation paths and release checksums. The independent phase gate rejected some plans, so the output illustrates a functioning reconstruction pipeline with unresolved contract edge cases.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

The dataset is fictional and the pipeline audits evidence. It does not delete data or establish full hidden-case agreement.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Solution revision](https://github.com/YellankiKaushik/Hacker-Rank---Orchestrate/tree/19292832606314add33b70863e5eb8c9babe99db)
- [Starter history](https://github.com/YellankiKaushik/Hacker-Rank---Orchestrate)

<a id="25-media-assets"></a>

## 26. Presentation Requirements

- [Buy or Wait?](buy-or-wait.md)
- [ShieldRouter](shieldrouter.md)

<a id="27-verification-status-and-unresolved-information"></a>
