# CarbonIQ

## 01. Project Identity and Metadata

project:carbon-iq · Hackathon · June 2026 · challenge window

[Engineering case study route](https://kaaush.vercel.app/project/carbon-iq)

## 02. Executive Summary

A browser-based footprint estimator that turns a lifestyle questionnaire into category estimates and one prioritized action.

## 03. Origin and Motivation

- [PromptWars Virtual Challenge 3](../events/promptwars-virtual-3.md)

- A solo footprint-awareness build based on a short questionnaire and a focused next action.

## 04. Problem Statement

### Background

CarbonIQ explores how to turn a footprint estimate into a concrete next step for someone who would otherwise receive a generic list of tips.

### Origin and motivation

CarbonIQ was built around a PromptWars sustainability challenge. Its quiz gives a visitor something concrete to discuss by connecting answers about daily habits to estimated footprint categories.

### Next steps

Documenting sources, units, and uncertainty for each factor would improve the explanation before any claim about actual avoided emissions.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

The browser holds questionnaire state and runs the estimate locally. An optional AI layer can support suggestions without owning the calculation.

## 10. Technology Stack and Selection Rationale

React, TypeScript, Vitest

## 11. Application Workflow and Data Flow

### Workflow

React captures the questionnaire and Zustand holds the answers. After checking that all required fields are present, calculateFootprint applies fixed factors to produce the baseline. Demo mode uses sample data, and personal challenge progress is tied to the browser.

1. Answer lifestyle questions
2. Estimate categories
3. Prioritize a follow-up action

## 12. Features and Functionality

### Implementation

Answer categories feed an annualized estimate and category breakdown. The ‘One Lever’ recommendation focuses on one selected area, and local logic remains useful when a provider is unavailable.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

An optional model can suggest next steps. Deterministic fallback recommendations leave the quiz useful when model output fails validation. The baseline remains an estimate from fixed factors, and the system has no application backend or customer database.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The source contains tests for deterministic output, parsing, fallback and challenge interactions. Firebase Hosting is configured for the static SPA. The estimate has no regional calibration or validated uncertainty interval.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

Estimates depend on questionnaire assumptions and factor provenance. They do not establish measured emissions or behavior change.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/Carbon-IQ)

<a id="25-media-assets"></a>

<a id="26-presentation-requirements"></a>

<a id="27-verification-status-and-unresolved-information"></a>
