# Nasiko ToolZip Contribution

## 01. Project Identity and Metadata

project:nasiko-toolzip · Hackathon · 3 October 2026 · event and PR history

[Engineering case study route](https://kaaush.vercel.app/project/nasiko-toolzip)

## 02. Executive Summary

A Rust library that compacts supported tool schemas and decodes abbreviated tool calls through a shared canonical model.

## 03. Origin and Motivation

- [Nasiko Build-A-Thon, Hyderabad](../events/nasiko-buildathon-hyderabad-2026.md)

- Built for the compact tool schema track. The event repository and the upstream proposals are separate artifacts.

## 04. Problem Statement

### Background

Sending verbose tool definitions with each request can take up context that the model could use for the task at hand.

### Origin and motivation

The contribution was prepared during the Nasiko Build-A-Thon. It explores reducing tool-description overhead while retaining the information a tool caller needs.

### Contribution

I prepared the implementation and a demo. The patch covers the library, schema parser and validator, tests and examples. The upstream pull requests closed without merging.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A Rust library parses a supported JSON Schema subset into a canonical model, then renders a compact signature for model-facing tool definitions.

## 10. Technology Stack and Selection Rationale

Rust, JSON Schema

## 11. Application Workflow and Data Flow

### Workflow

Rust code analyzes native JSON Schemas and creates a bounded representation before rendering compact messages. Unsupported definitions remain native. The example evaluator builds comparable request bodies and exercises both formats against public fixtures.

1. Read a supported tool schema
2. Compile the canonical representation
3. Expose abbreviated names
4. Decode the call against the model

## 12. Features and Functionality

### Implementation

The decoder translates abbreviated tool calls back into structured invocation data. Both directions use the same validation rules so the format does not silently discard unsupported semantics.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

Eligibility checks keep compaction within the supported schema subset. Round-trip and boundary tests cover the compact format, with incomplete coverage for the broader range of JSON Schema features.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

Offline evaluator examples exercise the supported round trip. The two linked upstream proposals were both closed without merging.

The repository includes encoding, round-trip and unsupported-schema tests. The result is a contribution and local library demonstration. No adoption or measured production savings were verified.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

Support is limited to the documented schema subset. Upstream acceptance and deployment are separate from the event artifact.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Event project](https://github.com/YellankiKaushik/Nasiko-Build-a-thon)
- [Upstream PR #214 · closed unmerged](https://github.com/Nasiko-Labs/nasiko/pull/214)
- [Upstream PR #228 · closed unmerged](https://github.com/Nasiko-Labs/nasiko/pull/228)

<a id="25-media-assets"></a>

<a id="26-presentation-requirements"></a>

<a id="27-verification-status-and-unresolved-information"></a>
