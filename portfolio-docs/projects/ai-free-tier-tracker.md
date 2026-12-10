# AI Free Tier Tracker

## 01. Project Identity and Metadata

project:ai-free-tier-tracker · Personal · August 2026 · repository history

[Engineering case study route](https://kaaush.vercel.app/project/ai-free-tier-tracker)

## 02. Executive Summary

A source-dated catalog of AI tools and allowances that preserves differences between credits, requests, messages, and reset schedules.

<a id="03-origin-and-motivation"></a>

## 04. Problem Statement

### Background

AI tools quote free tiers in unlike units, and those allowances can depend on reset schedules, billing conditions, or account type.

### Origin and motivation

I drafted the technical plan for a personal project, built it with Codex and released it so other developers could compare free-access terms without reconstructing each vendor's policy from scratch.

### Next steps

Field-level diffs and dated alerts would make aging records easier to triage.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

Canonical YAML records pass schema and policy checks. Python scripts deterministically generate JSON indexes and interface inputs.

## 10. Technology Stack and Selection Rationale

Python, YAML, JSON Schema

## 11. Application Workflow and Data Flow

### Workflow

Reviewed entries live as one YAML file per tool. Schema and custom checks run before generation of the index, reset calendar, README and browser JSON. The static browser dashboard reads that committed snapshot, including provenance and date fields.

## 12. Features and Functionality

### Implementation

Each record can carry units, recurrence, eligibility, source dates, and whether an exact number is public. The presentation keeps unlike quotas distinguishable rather than ranking them by raw quantity.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

An optional crawler can detect changes to source pages by comparing content hashes. Local Ollama extraction can suggest candidate updates for human review. These candidates never become canonical records without an editorial decision. This keeps automated extraction separate from publication.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The repository includes tests for schema, duplicates, index generation, reset rules, crawler state and model-assisted candidates. Scheduled workflows check staleness and source reachability. Eligibility conditions and quota changes still need confirmation with the vendor.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

Provider terms can change. The documented checks apply to the cited observations and data revision.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/AI-Free-Tier-Tracker)

<a id="25-media-assets"></a>

<a id="26-presentation-requirements"></a>

<a id="27-verification-status-and-unresolved-information"></a>
