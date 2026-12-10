# Vishwas Khata

## 01. Project Identity and Metadata

project:vishwas-khata · Hackathon · October–November 2026 · two event editions

[Engineering case study route](https://kaaush.vercel.app/project/vishwas-khata)

## 02. Executive Summary

A synthetic merchant-credit ledger that separates confirmed repayments from collection commitments and human-reviewed reminder drafts.

## 03. Origin and Motivation

- [Paytm Build for India AI Hackathon, Bengaluru](../events/paytm-build-for-india-bengaluru-2026-10.md)
- [Paytm Build for India AI Hackathon, Hyderabad](../events/paytm-build-for-india-hyderabad-2026-11.md)

- I pitched and presented the capture-and-ledger prototype in the Merchant Growth AI track.
- I adapted and presented the approach in Hyderabad. This edition adds commitments, due-state evidence and unsent reminder drafts.

## 04. Problem Statement

### Background

The project explores a lightweight way for merchants to capture informal credit, verify a balance, and follow up on a repayment expectation.

### Origin and motivation

Two prototypes explored the same merchant workflow in separate Bengaluru and Hyderabad event contexts. The later edition extends the idea with a separate view for commitments. Both used synthetic merchant scenarios.

### Development milestones

- Bengaluru: capture, confirmation, ledger, and briefing
- Hyderabad: commitments, due-state evidence, and manual follow-up drafts

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A React and TypeScript interface uses a local FastAPI service and SQLite. Reviewed drafts, authoritative journal entries, and repayment commitments have distinct responsibilities.

## 10. Technology Stack and Selection Rationale

React, TypeScript, FastAPI, SQLite

## 11. Application Workflow and Data Flow

### Workflow

A React interface captures a proposed entry and lets the user review it before confirmation. FastAPI writes the confirmed journal entry and records the request in SQLite. Corrections add a reversal so the earlier transaction remains traceable.

1. Capture a ledger item
2. Review and confirm the entry
3. Track the commitment and due state
4. Review the reminder draft

## 12. Features and Functionality

### Implementation

Amounts are stored as integer paise. A confirmation records the journal write and retry receipt together. Hyderabad adds due-state questions and unsent reminder drafts while preserving the original journal boundary.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

Integer minor units avoid floating-point ambiguities in transaction amounts. The reviewed draft and committed journal have separate states, which supports safe retries and clearer review.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The available demonstrations establish local prototype behavior using fictional data. They do not establish a production payment integration or business outcome.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

Both editions demonstrate synthetic workflows. They do not process payments, send customer messages, or establish collections outcomes.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

<a id="24-supporting-evidence-and-links"></a>

<a id="25-media-assets"></a>

<a id="26-presentation-requirements"></a>

<a id="27-verification-status-and-unresolved-information"></a>
