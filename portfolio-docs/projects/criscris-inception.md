# Criscris Inception

## 01. Project Identity and Metadata

project:criscris-inception · Hackathon · August 2026 · event build

[Engineering case study route](https://kaaush.vercel.app/project/criscris-inception)

## 02. Executive Summary

A warehouse emergency-response simulation that records participant choices and generates a deterministic score and debrief.

## 03. Origin and Motivation

- [Inception II: World Models Hackathon](../events/inception-ii-world-models-2026.md)

- I participated remotely and submitted a demo.

## 04. Problem Statement

### Background

Criscris tests how an interactive world can host a scenario whose scoring remains predictable across runs.

### Next steps

Scenario transition tests using the deterministic mock would help establish reproducible timing and interruption behavior.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A typed provider contract separates the Reactor world adapter from a deterministic mock. React owns state for the simulation, timers, action log, scoring, and evidence export.

## 10. Technology Stack and Selection Rationale

React, TypeScript, TanStack Start, Reactor

## 11. Application Workflow and Data Flow

### Workflow

The emergency training prototype wraps a timed scenario in a typed world-provider interface. A simulation reducer records actions and stage changes, while the scene provider supplies an interactive view. The application can use a deterministic mock instead of a live Reactor session.

1. Read the warehouse briefing
2. Choose actions in the simulation
3. Evaluate order and timing
4. Read the debrief

## 12. Features and Functionality

### Implementation

The participant reads a briefing, moves through a warehouse scenario, and selects actions. Action order and timing feed a deterministic debrief separately from world rendering.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

In live mode the server requests a temporary provider token and the browser uses that token for the scene. The session records interactions for a debrief and supports capture where browser capabilities permit. The scoring logic offers practice feedback without claiming expert calibration.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The implementation demonstrates an event-oriented training scenario. Repository inspection found no automated test suite. Live provider operation, scenario quality and emergency guidance were outside the available validation.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

The mock demonstrates the flow locally. The live world provider needs its own credentials and availability checks. This prototype is not a safety-training certification.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/Criscris-Inception)

<a id="25-media-assets"></a>

<a id="26-presentation-requirements"></a>

<a id="27-verification-status-and-unresolved-information"></a>
