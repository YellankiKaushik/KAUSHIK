# Kisaan-Niti-AI

## 01. Project Identity and Metadata

project:kisaan-niti-ai · Event association · July 2026 · refinement history

[Engineering case study route](https://kaaush.vercel.app/project/kisaan-niti-ai)

## 02. Executive Summary

A farm operations adviser that delegates requests to a weather-aware specialist and saves validated advice to the farmer’s history.

## 03. Origin and Motivation

- [AI Agent Builder Series 2026](../events/ai-agent-builder-series-2026.md)

- I prepared this refinement around the Open Innovation track. Participation remains unconfirmed.

## 04. Problem Statement

### Background

The later advisory implementation builds on patterns from AGROGUIA.AI and focuses on weather-aware farm operations.

### Origin and motivation

I continued the AGROGUIA.AI idea with refinements for the AI House Open Innovation context. The two repositories have distinct histories, overlapping source patterns and separate event records.

### Development milestones

- The two pinned project versions share source files across separate repository histories.
- The refinement introduces a coordinator, specialist, and bounded weather tool.

### Next steps

Synthetic tests can trace primary success, agent timeout and rejected fallback through the same request and persistence workflow.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

Next.js handles authentication, profiles, and history. A separately hosted FastAPI service receives validated context. Its Google ADK coordinator delegates to a farm-operations specialist with an OpenWeather tool.

## 10. Technology Stack and Selection Rationale

Google ADK, FastAPI, Next.js, MongoDB, OpenWeather, Gemini API

## 11. Application Workflow and Data Flow

### Workflow

The protected Next.js route receives a farmer question and saved profile. It validates those inputs before making a server-to-server request to a FastAPI service. A Google ADK coordinator passes farm-operations requests to its implemented specialist, which can call an OpenWeather tool.

1. Authenticated dashboard
2. Next.js request validation
3. FastAPI service
4. ADK specialist and weather tool
5. Structured advisory

## 12. Features and Functionality

### Implementation

The service validates a structured result and returns it to the web layer, which maps it for the dashboard and writes successful results to MongoDB history. The visible activity is an execution trace.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

Application authentication and persistence stay with Next.js, while agent orchestration is deployed independently. This introduces a network boundary and a cold-start failure mode. Structured responses and weather-tool output still need validation before being presented as guidance.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The project documents Vercel and Render deployment roles. Prior test reports use different check totals, so the case study does not claim a single definitive count or independently validated agronomic results.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

The implemented delegation covers farm operations. Other agricultural specialties and inference quality require separate validation.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/Kisaan-Niti-AI)
- [Hosted prototype](https://kisaan-niti-ai.vercel.app/)

<a id="25-media-assets"></a>

## 26. Presentation Requirements

- [AGROGUIA.AI](agroguia-ai.md)

<a id="27-verification-status-and-unresolved-information"></a>
