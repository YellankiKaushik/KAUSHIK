# Signal Daily

## 01. Project Identity and Metadata

project:signal-daily · Personal · October 2026 · engineering history

[Engineering case study route](https://kaaush.vercel.app/project/signal-daily)

## 02. Executive Summary

A human-reviewed newsletter workflow that collects source material, drafts locally, and exports approved editions to a public reader.

<a id="03-origin-and-motivation"></a>

## 04. Problem Statement

### Background

Signal Daily explores how an editor can use local generation without delegating sourcing, approval, and publication decisions to the model.

### Origin and motivation

I created Signal Daily to publish a newsletter that people could read or subscribe to. The authoring service and the public portfolio reader have distinct responsibilities.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A local service collects bounded feeds, stores editorial state in SQLite, and can draft through Ollama. The public portfolio reader consumes a separate static export.

## 10. Technology Stack and Selection Rationale

Python, SQLite, Ollama, RSS

## 11. Application Workflow and Data Flow

### Workflow

An editor initiates collection from configured feeds. A Python service bounds requests and responses, normalizes candidate stories and groups them for review. The editor can select source material and request a draft, then review and revise the result before export.

1. Collect approved feeds
2. Prepare story candidates
3. Draft with sources
4. Editorial review
5. Export to portfolio reader

## 12. Features and Functionality

### Implementation

Candidate stories retain source attribution. An editor reviews a revision before approval and publication. The exporter only copies allowlisted public fields into the reader catalog.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

Automatic collection and drafting cannot publish an edition. Approved export data is what the read-only portfolio catalog consumes. Optional subscription is a separate action from reading an edition or running the editor.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The source includes container and operational guidance. A documented test run had environment-related errors, so it cannot be treated as an all-green release check. Editorial approval remains a required step.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

The editorial workspace and delivery state remain private. A reader release, real edition publication, and email activation have separate approval paths.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

<a id="24-supporting-evidence-and-links"></a>

<a id="25-media-assets"></a>

## 26. Presentation Requirements

- [KAUSHIK Portfolio](kaushik-portfolio.md)

<a id="27-verification-status-and-unresolved-information"></a>
