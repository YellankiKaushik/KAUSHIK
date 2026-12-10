# Secure Inbox AI Agent

## 01. Project Identity and Metadata

project:secure-inbox-ai-agent · Personal · November 2026 · repository and release history

[Engineering case study route](https://kaaush.vercel.app/project/secure-inbox-ai-agent)

## 02. Executive Summary

A draft-only inbox workflow that analyzes one selected message and applies deterministic review rules before preparing a possible reply.

<a id="03-origin-and-motivation"></a>

## 04. Problem Statement

### Background

The workflow supports triage and useful replies while keeping irreversible communication under a human’s control.

### Next steps

Repeatable offline fixtures can test ambiguous messages, guarded actions and what a reviewer sees when draft preparation fails.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A reference implementation can operate on synthetic messages or one selected message through Gmail OAuth. Policy checks sit between model classification and draft creation.

## 10. Technology Stack and Selection Rationale

Python, Gmail API, OAuth, Agent Skills

## 11. Application Workflow and Data Flow

### Workflow

The local demo takes synthetic messages through a mailbox boundary, classification and a draft policy. Deterministic checks recognize sensitive or suspicious requests, and an optional model can assist with classification or draft writing.

## 12. Features and Functionality

### Implementation

The app routes ambiguous cases for review, can create a draft, and handles uncertain replies from the draft endpoint so retries are inspectable. Sending email is outside the application interface.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

Mailbox text is untrusted input. Policy and approval checks govern the result independently of any model suggestion. The Gmail adapter is intended to prepare drafts for review. It provides no automatic send workflow.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The available baseline is an offline demonstration. The repository includes evaluation fixtures and policy tests. The most recent documented review did not exercise a real mailbox or provider.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

The live path needs explicit account access. Classification and suggested language require human review.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/Skill-YT)

<a id="25-media-assets"></a>

<a id="26-presentation-requirements"></a>

<a id="27-verification-status-and-unresolved-information"></a>
