# Buy or Wait?

## 01. Project Identity and Metadata

project:buy-or-wait · Technical competition · September 2026 · challenge window

[Engineering case study route](https://kaaush.vercel.app/project/buy-or-wait)

## 02. Executive Summary

A cash-flow decision engine that checks purchase timing against a minimum balance across future obligations and payment options.

## 03. Origin and Motivation

- [HackerRank Orchestrate — September](../events/hackerrank-orchestrate-2026-09.md)

- Individual cash-flow challenge. The project produced a local candidate package.

## 04. Problem Statement

### Background

A current balance cannot show whether a purchase leaves enough money for obligations due later.

### Origin and motivation

The online HackerRank Orchestrate challenge supplied the starter repository and an input/output contract. The task was to choose a purchase plan using supplied financial evidence and projected balances.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A Python pipeline normalizes transaction history, recurring commitments, scheduled inflows, payment plans, and dated exchange rates into inputs for a forward cash-flow model.

## 10. Technology Stack and Selection Rationale

Python, CSV

## 11. Application Workflow and Data Flow

### Workflow

The local Python command loads the challenge CSVs and PNG evidence into typed records. Evidence handling converts inputs into usable facts, resolves duplicates and reconstructs obligations across dates. The simulator evaluates possible purchase dates against the resulting lifecycle and balance model.

1. Read balances and obligations
2. Simulate purchase and payment timing
3. Check the minimum balance
4. Report the decision

## 12. Features and Functionality

### Implementation

It projects available balance for each request and evaluates purchase timing against the requested minimum. It emits a labeled recommendation with the decision’s supporting context.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

A verifier checks the candidate before the CLI writes output.csv. Parsing, reconciliation and simulation are separate so a disagreement about dates or amounts can be traced to the first stage that introduced it.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The competition repository records candidate artifacts and sample checks. The official result remains outside the established evidence.

The repository contains Python tests for date and money parsing, evidence, integrity, recurrence and simulation. The input contract is fixed to the challenge. The prototype has no live account connection and offers no consumer financial advice.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

The model applies to the supplied challenge scenarios. Real financial decisions require independent data and verification.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/HackerRank-Finance-Agent)

<a id="25-media-assets"></a>

## 26. Presentation Requirements

- [ShieldRouter](shieldrouter.md)
- [GhostTrace Guard](ghosttrace-guard.md)

<a id="27-verification-status-and-unresolved-information"></a>
