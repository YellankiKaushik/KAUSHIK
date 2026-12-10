# AGROGUIA.AI

## 01. Project Identity and Metadata

project:agroguia-ai · Hackathon · May 2026 · repository history

[Engineering case study route](https://kaaush.vercel.app/project/agroguia-ai)

## 02. Executive Summary

A farm advisory dashboard that combines crop and soil profiles, local weather and structured AI suggestions in one workflow.

## 03. Origin and Motivation

- [OpenAI × Outskill AI Builders Hackathon](../events/outskill-ai-builders-2026.md)

- I built the original dashboard solo for the event. The repository contains the release candidate I prepared for submission.

## 04. Problem Statement

### Background

Crop, soil, irrigation, and weather details are easier to act on when a farmer can view them together instead of repeating the same context for every question.

### Origin and motivation

AGROGUIA.AI started as a solo build for the OpenAI × Outskill AI Builders Hackathon. The dashboard gives a grower one place to record the context that a generic chat session would otherwise ask for repeatedly. Crop choice, soil, location and irrigation affect which advice is useful.

### Development milestones

- The original dashboard and advisory workflow preceded the Kisaan-Niti-AI refinement, which has a separate repository and a delegated weather tool.

### Next steps

A useful next check would cover malformed model output, attribution of fallback text and explicit weather timestamps before testing advice with agricultural experts.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A Next.js dashboard and advisory API share MongoDB-backed farmer profiles and history. OpenWeather enriches the request when available, and one OpenRouter completion produces proposed advisory sections.

## 10. Technology Stack and Selection Rationale

Next.js, MongoDB, OpenWeather, OpenRouter, TypeScript

## 11. Application Workflow and Data Flow

### Workflow

Registration and sign-in go through Next.js API routes. The server validates the request, checks the account, hashes passwords with bcrypt and uses a signed session cookie. When a grower asks a question, the advisory route reads the saved profile and attempts to resolve location and weather before assembling a single OpenRouter request.

1. Farmer profile and question
2. Weather enrichment
3. Model proposal
4. Response validation
5. Advisory history

## 12. Features and Functionality

### Implementation

The API loads the saved profile, adds available weather observations, sends the prompt, and normalizes the returned JSON against application defaults before persisting and rendering it. The UI can display partial output when the provider omits a section.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

The model proposes advice in named sections. The application validates and normalizes that response, fills missing sections with defaults and records the resulting advisory alongside prior requests. Weather enrichment is optional, so missing observations need not block the rest of the workflow.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The repository documents lint, type checking and build commands and describes Vercel deployment. The research did not establish field validation or a first-party automated advisory suite. The later Kisaan-Niti-AI code shares implementation patterns and moves weather lookup into a specialist tool. The two builds have separate event records.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

The original prototype has no independently established agronomic or production validation. The guidance is informational.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/Agroguia-AI)

<a id="25-media-assets"></a>

## 26. Presentation Requirements

- [Kisaan-Niti-AI](kisaan-niti-ai.md)

<a id="27-verification-status-and-unresolved-information"></a>
