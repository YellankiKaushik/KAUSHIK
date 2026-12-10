# Local AI Side Panel

## 01. Project Identity and Metadata

project:local-ai-side-panel · Personal · September 2026 · public v0.1.1 release

[Engineering case study route](https://kaaush.vercel.app/project/local-ai-side-panel)

## 02. Executive Summary

A Chrome extension that streams responses from Ollama on the same computer and stores conversations in the browser profile.

<a id="03-origin-and-motivation"></a>

## 04. Problem Statement

### Background

I wanted to use models I had installed locally while keeping my current browser tab in view.

### Origin and motivation

I built a Chrome side panel to try a local model without leaving my browsing workflow.

### Development milestones

- Public v0.1.1 release
- Separate later stabilization candidate

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A Chrome MV3 extension uses a React side panel and a small service worker. Ollama handles inference on loopback. IndexedDB holds conversations and Chrome storage holds settings.

## 10. Technology Stack and Selection Rationale

Chrome MV3, Ollama, React, TypeScript, IndexedDB

## 11. Application Workflow and Data Flow

### Workflow

A Manifest V3 side panel mounts React. The client checks the Ollama server and lists installed models before letting the user choose one. The workflow streams text from the local endpoint and saves conversations in IndexedDB in the browser profile.

## 12. Features and Functionality

### Implementation

The client discovers installed models, then parses a stream of newline-delimited responses, with cancellation and conversation persistence. The extension does not need to read the current webpage for this workflow.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

The extension and model have separate lifecycles. The extension handles display, settings and request state, while Ollama runs inference. No automatic page-context capture is described, and runtime access may need an explicit extension-origin configuration.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The repository includes tests for extension origin, model discovery, streaming and settings. GitHub Releases distributes version 0.1.1 as an extension archive. Running it still requires a locally installed model and Ollama service.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

Model installation and availability are the user’s responsibility. The inspected unpacked bundle was not tied to an exact public source revision.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/Gemma-4-e4b)
- [v0.1.1 release](https://github.com/YellankiKaushik/Gemma-4-e4b/releases/tag/v0.1.1)

<a id="25-media-assets"></a>

<a id="26-presentation-requirements"></a>

<a id="27-verification-status-and-unresolved-information"></a>
