# Hazlo

## 01. Project Identity and Metadata

project:hazlo · Personal · June 2026 · repository history

[Engineering case study route](https://kaaush.vercel.app/project/hazlo)

## 02. Executive Summary

A local-first voice and text inbox that extracts tasks from quick notes and optionally sends reviewed snapshots to Notion.

<a id="03-origin-and-motivation"></a>

## 04. Problem Statement

### Background

I wanted to capture a thought before I forgot it and turn useful pieces into follow-up tasks.

### Origin and motivation

I began Hazlo as a solo project to record my thoughts quickly. The implementation preserves the captured note and can derive action items from its wording.

### Contribution

The project brings together the local capture flow, deterministic task handling, and a separately configured Notion integration.

### Next steps

Retry and recovery fixtures can check that an interrupted request does not create duplicate remote entries.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A React client stores entries and derived tasks in browser storage. An optional Vercel function connects an immutable entry snapshot to a configured Notion data source.

## 10. Technology Stack and Selection Rationale

React, Web Speech API, Notion API, Vitest, Vercel

## 11. Application Workflow and Data Flow

### Workflow

Voice capture uses the browser’s speech interface where available, with typing as another input path. The local store keeps a note and the related task items. Handwritten English patterns detect possible action items while keeping the original entry available.

## 12. Features and Functionality

### Implementation

Voice capture depends on browser speech support, with typed input as an alternative. Rule-based extraction leaves the original note intact. Saving locally completes independently of any remote sync attempt.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

Persisting the note locally completes independently of remote synchronization. An optional Vercel endpoint sends a snapshot to a configured Notion data source. Notion permissions, network failure or inconsistent input can affect that integration without discarding the note.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The documented branch includes test files for storage, store behavior, the Notion route and input handling. The web manifest supports installation metadata, while full offline app-shell behavior was not established.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

The deployment has a public landing page. A successful Notion write depends on the user’s connection and permissions.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/Hazlo-OpenSource)
- [Hosted prototype](https://hazlo-opensource.vercel.app/)

## 25. Media Assets

- Hazlo Open Source in local-only mode. The typed note uses synthetic example data.

<a id="26-presentation-requirements"></a>

<a id="27-verification-status-and-unresolved-information"></a>
