# LoadGuard 3D

## 01. Project Identity and Metadata

project:loadguard-3d · Hackathon · August–September 2026 · challenge window

[Engineering case study route](https://kaaush.vercel.app/project/loadguard-3d)

## 02. Executive Summary

A truck-loading workspace where agents can propose and validate a load while a human controls whether the plan is applied.

## 03. Origin and Motivation

- [The WebMCP Challenge](../events/webmcp-challenge-2026.md)

- I entered the challenge individually with a prototype that puts authorization in the operator’s hands.

## 04. Problem Statement

### Background

The prototype explores a loading workflow where proposed updates should be inspectable before changing an active truck state.

### Origin and motivation

I built LoadGuard 3D individually for the WebMCP Challenge to explore how a browser agent and an operator could collaborate on a physical planning task.

### Contribution

My work covered the WebMCP interface, deterministic planning and constraint checks, the operator approval flow and Supabase-backed state.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A WebMCP surface exposes inspection, planning, validation, and staging around a deterministic packing workflow. The operator UI holds the final approval control.

## 10. Technology Stack and Selection Rationale

WebMCP, TypeScript, React

## 11. Application Workflow and Data Flow

### Workflow

The operator sees truck and package placement in the React 3D workspace. Browser tools can inspect the load state and package constraints and propose a plan. TanStack server functions validate requested actions and access Supabase-backed state.

1. Read truck state
2. Propose a layout
3. Validate constraints
4. Operator reviews
5. Commit approved plan

## 12. Features and Functionality

### Implementation

The planner and validator evaluate constraints such as package placement and urgency. Proposed state is retained separately and becomes active only after the human approval and commit flow.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

The planner uses a deterministic greedy heuristic for axis-aligned boxes. Proposal and commit are separate. A server-side authority check requires human approval and rejects changes to the reviewed proposal or stale state.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

Unit tests exercise authorization, planning validation, tampering and stale state. A geometric fit does not establish safe axle loading, orientation constraints or globally optimal packing.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

Packing and authorization are demonstrated with illustrative scenarios. Physical loading and operational safety require separate assessment.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/Load-WebMCP)

<a id="25-media-assets"></a>

<a id="26-presentation-requirements"></a>

<a id="27-verification-status-and-unresolved-information"></a>
