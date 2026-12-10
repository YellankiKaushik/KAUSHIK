# Sistemaa Electoral

## 01. Project Identity and Metadata

project:sistemaa-electoral · Hackathon · April–May 2026 · challenge window

[Engineering case study route](https://kaaush.vercel.app/project/sistemaa-electoral)

## 02. Executive Summary

An election education chatbot that guides first-time voters through a five-stage flow and handles follow-up questions.

## 03. Origin and Motivation

- [PromptWars Virtual Challenge 2](../events/promptwars-virtual-2.md)

- A solo civic education build focused on election-process guidance.

## 04. Problem Statement

### Background

The project explores how a first-time voter could work through a complex procedural topic as a sequence of short questions.

### Next steps

Locale-specific fixtures and verified dated references would be useful before expanding the coverage.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A browser chat interface calls an Express service with a staged rule engine, keyword intent handling, translation, and an optional Gemini path for selected questions.

## 10. Technology Stack and Selection Rationale

Express, Gemini API, Docker, Google Cloud Run, Google Translate

## 11. Application Workflow and Data Flow

### Workflow

A browser sends the current step, language and question to the Express chat route. The service picks from stages for election basics, importance, timing, process and a practical checklist. Intent and confusion checks can respond to detours without losing the structured sequence.

1. Open a stage of the election process
2. Read the next step
3. Ask a follow-up question
4. Review the response in context

## 12. Features and Functionality

### Implementation

The guided stages preserve the educational sequence. Localization and provider-backed responses handle additional inputs, while base step guidance remains available separately.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

Scripted content remains the baseline. Translation and an optional Gemini response support selected requests. Guidance uses generic education material, so locations, deadlines and eligibility should be confirmed through authoritative election resources.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The source includes limited scratch checks and a Dockerfile for the documented Cloud Run target. It has no established maintained automated test suite for the entire learning sequence.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

The prototype provides educational guidance. It does not determine voter eligibility or replace official instructions.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/Sistemaa-Electoral)

<a id="25-media-assets"></a>

## 26. Presentation Requirements

- [SchemeSeva](schemeseva.md)

<a id="27-verification-status-and-unresolved-information"></a>
