# Integrated Review of YouTube Videos

## 01. Project Identity and Metadata

project:youtube-review · Academic · January 2026 · earlier repository record

[Engineering case study route](https://kaaush.vercel.app/project/youtube-review)

## 02. Executive Summary

A video analytics dashboard that brings comment sentiment, audience feedback and transcript summaries into a single view.

<a id="03-origin-and-motivation"></a>

## 04. Problem Statement

### Background

The earlier academic project explored a single review surface for comments, transcript material, and audience feedback around a video.

### Origin and motivation

Integrated Review of YouTube Videos was my college major project. Review-YT explores the same objective in a later repository with a separate development and distribution history.

### Development milestones

- Academic implementation
- Later source-only Review-YT distribution. The former hosting is retired.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A browser dashboard presents aggregated results from source-specific backend integrations. The academic implementation and the later Review-YT release have separate repository histories.

## 10. Technology Stack and Selection Rationale

Flask, YouTube Data API, OpenAI API, Recharts, Python

## 11. Application Workflow and Data Flow

### Workflow

The earlier Next.js client sends a video identifier to Flask, which queries YouTube, paginates available comments and runs sentiment analysis. Transcript and summary features depend on the material reachable for that video. The later implementation uses a Next relay and its own processing path.

## 12. Features and Functionality

### Implementation

The earlier flow identifies a video, collects available comment and transcript input, and presents sentiment breakdowns and generated summaries. Availability of the source material affects what can be returned.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

The older Flask source can initialize a DistilBERT sentiment pipeline when needed. Its sentiment labels summarize available comments, with limitations for sarcasm, multilingual discussion and incomplete samples.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

Later release evidence applies to Review-YT at its documented revision. Historical hosting was retired and the later release is source-only. The two repositories’ code lineage and individual contributions still need separate evidence.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

The two repositories are related work. Their exact code lineage and the later project’s original engagement remain unconfirmed.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Academic implementation](https://github.com/YellankiKaushik/Integrated-Review-YT-Videos)
- [Later source-only release](https://github.com/YellankiKaushik/Review-YT)

<a id="25-media-assets"></a>

<a id="26-presentation-requirements"></a>

<a id="27-verification-status-and-unresolved-information"></a>
