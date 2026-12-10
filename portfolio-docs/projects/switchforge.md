# SwitchForge

## 01. Project Identity and Metadata

project:switchforge · Hackathon · November 2026 · event build

[Engineering case study route](https://kaaush.vercel.app/project/switchforge)

## 02. Executive Summary

A release-assurance CLI that runs four deterministic checks against synthetic release candidates before a human decision.

## 03. Origin and Motivation

- [Flip the Switch Hackathon](../events/flip-the-switch-2026.md)

- Built for the business workflow track. This case study covers the implemented local checks and demonstration artifacts.

## 04. Problem Statement

### Background

SwitchForge explores whether a coding agent can prepare evidence for a release decision while a person stays responsible for approval.

### Origin and motivation

I built SwitchForge with Codex for the Flip the Switch Hackathon to explore how a reviewer could make a release decision using reproducible evidence.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A TypeScript CLI snapshots a preconfigured synthetic scenario and runs acceptance tests, accessibility checks, an OpenAPI comparison, and CSV reconciliation.

## 10. Technology Stack and Selection Rationale

TypeScript, Node.js, OpenAPI, CSV

## 11. Application Workflow and Data Flow

### Workflow

A TypeScript CLI selects a named synthetic scenario, runs configured validation adapters and records release policy, file evidence and check results locally. The checkout demo supplies a representative browser target, and SQLite and files hold the resulting record.

## 12. Features and Functionality

### Implementation

The checks produce inspectable results tied to the candidate inputs. The human review step is distinct from the deterministic verdict and the recorded demonstration.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

A policy decision can be reviewed against byte hashes and tool output. The workflow does not treat an arbitrary repository as an authorized candidate. The explicit fixture boundary makes the demonstration repeatable with known inputs.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The source contains unit tests and a checkout Playwright scenario. It runs locally on the documented Windows target. The demo does not establish enforcement in an external production pipeline.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

The public demonstration and later local status describe different completion states. Final approval and competition submission remain unconfirmed.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/Flip-Coin-AI)

<a id="25-media-assets"></a>

<a id="26-presentation-requirements"></a>

<a id="27-verification-status-and-unresolved-information"></a>
