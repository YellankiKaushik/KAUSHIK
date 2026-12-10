# StadiumSense AI

## 01. Project Identity and Metadata

project:stadiumsense-ai · Event association, Experiment · July 2026 · repository history

[Engineering case study route](https://kaaush.vercel.app/project/stadiumsense-ai)

## 02. Executive Summary

A fictional stadium simulation with accessibility-aware routing, volunteer incident intake, and an operations review surface.

## 03. Origin and Motivation

- [PromptWars Virtual Challenge 4](../events/promptwars-virtual-4.md)

- I started from the challenge brief and kept the prototype as a personal project. I did not submit it.

## 04. Problem Statement

### Background

The simulation explores distinct workflows for fans, volunteers, and operations teams using one fictional venue.

### Origin and motivation

I developed StadiumSense from a challenge prompt and continued it as a personal prototype. I did not submit it.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A typed Next.js app models the venue as a graph. A Dijkstra-based planner adjusts route eligibility and cost for closure, access, congestion, and other preferences.

## 10. Technology Stack and Selection Rationale

Next.js, TypeScript

## 11. Application Workflow and Data Flow

### Workflow

A fan enters a destination and accessibility preferences in a Next.js role page. The request is validated and falls back to a deterministic intent when provider output cannot be used. A graph supplies routes through the fictional venue, and the SVG map visualizes the path.

1. Load a fictional venue graph
2. Apply closure and accessibility constraints
3. Recalculate the route
4. Display guidance

## 12. Features and Functionality

### Implementation

A fan requests a route, volunteers can record an incident, and an operations view supplies scenario state. If AI interprets a request, deterministic logic still chooses the path.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

Route restrictions such as closures and stairs are calculated by the application, while optional AI helps interpret a request or explain the result. Local storage and BroadcastChannel coordinate demonstration state across browser views.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

A scripted evaluation surface demonstrates representative route cases.

The repository contains graph, routing, scenario overlay and parser/fallback tests along with health and deployment check scripts. No live venue feeds, operational dispatch or medical response are established.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

The venue and incident data are fictional. I kept the build as a personal prototype.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/Stadium-Sense-AI)

<a id="25-media-assets"></a>

## 26. Presentation Requirements

- [AI Crowd Intelligence Assistant](ai-crowd-intelligence.md)

<a id="27-verification-status-and-unresolved-information"></a>
