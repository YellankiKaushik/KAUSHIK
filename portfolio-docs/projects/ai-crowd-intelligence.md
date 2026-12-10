# AI Crowd Intelligence Assistant

## 01. Project Identity and Metadata

project:ai-crowd-intelligence · Hackathon · April 2026 · challenge development

[Engineering case study route](https://kaaush.vercel.app/project/ai-crowd-intelligence)

## 02. Executive Summary

A simulated visitor-routing tool that ranks preset paths using travel and crowd estimates, with optional AI explanations.

## 03. Origin and Motivation

- [PromptWars Virtual Challenge 1](../events/promptwars-virtual-1.md)

- A solo build exploring physical event navigation using a temple-visit simulation.

## 04. Problem Statement

### Background

The challenge brief asked how to improve the experience of moving around a busy venue. The prototype applies that idea to a simulated temple visit.

### Contribution

Repository changes cover the browser interaction, route scoring, translations and the move to serving the app and explanation endpoint through Express.

### Next steps

Scenario fixtures could verify route order, empty selections and a provider failure before adding live inputs.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

The browser compares predefined route candidates. An Express endpoint can use Gemini to explain a recommendation after the deterministic ranking step.

## 10. Technology Stack and Selection Rationale

Node.js, Express, Gemini API, Google Cloud Run

## 11. Application Workflow and Data Flow

### Workflow

The prototype starts with a destination, a predefined starting point and a Low, Normal or Peak crowd scenario. Browser code in app.js binds those controls. The route calculation in data.js applies the selected scenario to preset travel, crowding and wait estimates, then ranks the available paths.

1. Set simulated venue conditions
2. Compare preset routes
3. Rank routes by travel and crowd estimates
4. Show guidance and optional explanation

## 12. Features and Functionality

### Implementation

A visitor chooses a destination and starting point. Scenario-dependent weights adjust preset travel, congestion, and waiting estimates. The explanation layer can fail without changing the computed route.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

The Express server serves the browser application and handles optional Gemini explanations. Route selection already exists when the explanation is requested, so provider failure leaves the chosen path visible. This separation makes route rankings reproducible given the same scenario.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The documented manual scenarios exercise the simulated venue. The repository advertises a Cloud Run deployment and screenshots record that URL historically. Sensor-based routing, on-site decisions and live occupancy validation remain outside the demonstrated scope.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

The route scores describe a simulation. The prototype has no live occupancy feed, venue-wide routing, or field validation.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/AI-Crowd-Intelligence-Assistant)

<a id="25-media-assets"></a>

## 26. Presentation Requirements

- [StadiumSense AI](stadiumsense-ai.md)

<a id="27-verification-status-and-unresolved-information"></a>
