# UtsavOS

## 01. Project Identity and Metadata

project:utsavos · Hackathon · October 2026 · original build period

[Engineering case study route](https://kaaush.vercel.app/project/utsavos)

## 02. Executive Summary

An event-planning prototype that turns a brief into editable suggestions alongside a budget, tasks, vendors, and guest planning.

## 03. Origin and Motivation

- [PromptWars Virtual Challenge 5](../events/promptwars-virtual-5.md)

- The original edition explored assisted celebration planning. A later static showcase represents a separate release shape.

## 04. Problem Statement

### Background

A celebration planner needs suggestions that can be revised and checked before they affect the working plan.

### Origin and motivation

UtsavOS grew out of a PromptWars event-planning brief covering celebrations and community gatherings. It gives an organizer a structured place to develop the event plan.

### Development milestones

- Original full-stack planning prototype
- Later static showcase with a reduced scope

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

The original Next.js application separates generated drafts from domain entities such as tasks, guest information, vendor options, and budgets.

## 10. Technology Stack and Selection Rationale

Next.js, TypeScript

## 11. Application Workflow and Data Flow

### Workflow

An authenticated user selects a workspace and event, then submits a planning request through a versioned Next.js API. The application validates the session, event and input fields. Domain rules and application modules shape the resulting event draft for the user to review.

## 12. Features and Functionality

### Implementation

A structured brief produces editable suggestions. The application validates proposed changes before applying them to user-controlled planning state.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

Time zones, event type, audience and preferences belong to the event context. A generated schedule or estimate remains a proposal, with the organizer responsible for checking feasibility before using it.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

A dated release handoff documents a Vercel candidate, a successful build and CI at that revision. Current provider availability and real organizer adoption were outside that evidence.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

The planner does not book vendors or make payments. The static showcase does not provide the original backend features.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/UtsavOS)

<a id="25-media-assets"></a>

<a id="26-presentation-requirements"></a>

<a id="27-verification-status-and-unresolved-information"></a>
