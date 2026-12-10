# Hemolytics

## 01. Project Identity and Metadata

project:hemolytics · Hackathon · June 2026 · event build

[Engineering case study route](https://kaaush.vercel.app/project/hemolytics)

## 02. Executive Summary

A blood-donation coordination prototype that helps a human reviewer organize donor records and prepare follow-up.

## 03. Origin and Motivation

- [AI for Good Hackathon 2.0](../events/ai-for-good-hyderabad-2026.md)

- A prototype developed in the Blood Warriors coordination context.

## 04. Problem Statement

### Background

A coordination team may need to organize requests, identify possible donor contacts, and keep control of communication under time pressure.

### Origin and motivation

I built Hemolytics for the AI for Good event in Hyderabad. It demonstrates how a coordinator could organize potential donors around a simulated request.

### Next steps

Synthetic data-quality and response-equivalence tests would help validate matching and human approval boundaries.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A React interface connects to AWS-backed workflows. Synthetic data provides a separate demo path for ingestion, summaries, candidate ranking, and assisted drafting.

## 10. Technology Stack and Selection Rationale

React, AWS

## 11. Application Workflow and Data Flow

### Workflow

The React interface can run with bundled sample data or call an AWS deployment through API Gateway and Python Lambda. In the connected path, ingestion reads CSV input, normalizes fields and deduplicates records before producing candidate matches for review.

## 12. Features and Functionality

### Implementation

Deterministic code prepares candidate lists. AI can assist with outreach drafts, reply categories, and follow-up suggestions for a coordinator to review.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

The browser and backend include rule-based response interpretation. Their supported phrases and rule order differ, so the same message can follow a different branch depending on the mode. Demo action states illustrate orchestration without sending a real message.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The source provides local API event fixtures and deployment configuration. Amplify and SAM/API Gateway are documented, but current operations and any real-world use were not verified.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

This is a coordination prototype. The demo does not establish clinical suitability, production use, or patient outcomes.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/Hemolytics)

<a id="25-media-assets"></a>

<a id="26-presentation-requirements"></a>

<a id="27-verification-status-and-unresolved-information"></a>
