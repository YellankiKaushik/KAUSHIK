# SchemeSeva

## 01. Project Identity and Metadata

project:schemeseva · Hackathon · July 2026 · original build period

[Engineering case study route](https://kaaush.vercel.app/project/schemeseva)

## 02. Executive Summary

A guided discovery tool that compares visitor profiles against structured rules for public benefit schemes.

## 03. Origin and Motivation

- [OpenAI Codex Community Hackathon, Bengaluru](../events/codex-hackathon-bengaluru-2026.md)
- [HiDevs × Mastra AI Agent Hackathon](../events/hidevs-mastra-agent-hackathon-2026.md)

- The original edition explored source-linked benefits discovery and profile-based eligibility.
- I adapted the civic discovery product for a second event. This edition has a separate implementation and source history.

## 04. Problem Statement

### Background

Scheme eligibility often depends on a combination of requirements. A search result alone gives limited help when a visitor cannot tell why it appeared.

### Origin and motivation

I started SchemeSeva at HiDevs × Mastra and later adapted the civic scheme-discovery idea for the OpenAI Codex Community Hackathon in Bengaluru. The builds share a goal and have separate event histories.

### Development milestones

- Original HiDevs × Mastra build
- Later OpenAI Codex adaptation with its own implementation and retrieval history

### Next steps

Versioned policy fixtures could test stale entries, incomplete profiles and discrepancies between catalog text and the rules.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

The app uses a curated catalog and deterministic TypeScript eligibility rules. Edition-specific retrieval and extraction can use configured providers alongside local catalog behavior.

## 10. Technology Stack and Selection Rationale

TypeScript, Gemini API, Qdrant, Mastra

## 11. Application Workflow and Data Flow

### Workflow

A citizen can enter a profile in a guided form or describe it in text. The server asks for missing fields, retrieves candidates from the catalog and compares the normalized profile with structured scheme rules. The explanation can point the user back to the underlying scheme.

1. Capture and validate profile
2. Retrieve candidate schemes
3. Evaluate eligibility rules
4. Explain matching criteria

## 12. Features and Functionality

### Implementation

Visitors use a guided form or text input. Candidate programs are found, evaluated against structured conditions, and returned with reasons, documents, next steps, and source references.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

The original and later workflows use retrieval selectively. Qdrant or a local catalog can supply candidate records, while eligibility checks use deterministic rules. The assistant can clarify and explain without granting eligibility or overriding the rule result.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

Documents identify a local smoke script and a deployment target. Catalog scope and update dates limit the conclusions. Official scheme eligibility should be checked before making any decision.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

Catalog coverage is limited. Scheme administrators determine official eligibility and handle applications.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [HiDevs × Mastra implementation](https://github.com/YellankiKaushik/Scheme-Seva-Agent)
- [Codex edition implementation](https://github.com/YellankiKaushik/Agent-Codex-Hackathon)
- [Codex edition demo](https://agent-codex-hackathon.vercel.app/)

<a id="25-media-assets"></a>

## 26. Presentation Requirements

- [Sistemaa Electoral](sistemaa-electoral.md)

<a id="27-verification-status-and-unresolved-information"></a>
