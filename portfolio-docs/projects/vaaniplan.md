# VaaniPlan - Voice-First AI Daily Planning Assistant

## 01. Project Identity and Metadata

project:vaaniplan · Event association · January 2026 · repository history

[Engineering case study route](https://kaaush.vercel.app/project/vaaniplan)

## 02. Executive Summary

A planning prototype that captures spoken tasks and uses a language-model-backed service to organize them into a daily plan.

## 03. Origin and Motivation

- [UNLEASH LLM Innovation Challenge](../events/unleash-llm-innovation-challenge.md)

- I participated individually in the challenge with this voice-first planning prototype.

## 04. Problem Statement

### Background

The prototype explores whether speaking a set of loose tasks can be easier than entering each one into a schedule manually.

### Origin and motivation

I participated individually in the UNLEASH challenge. I used the prototype to explore turning an informal request into a plan a user could inspect.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A browser speech interface and a FastAPI service handle voice or text input and connect it to a language-model-backed planning flow.

## 10. Technology Stack and Selection Rationale

FastAPI, Python, Web Speech API, JavaScript

## 11. Application Workflow and Data Flow

### Workflow

The browser collects typed or recognized speech and sends text to a FastAPI planning route. A separate upload endpoint handles audio input. The provider client stays on the server and the browser renders the response.

1. Capture the spoken task
2. Send the text for planning
3. Receive structured tasks
4. Review the daily plan

## 12. Features and Functionality

### Implementation

The workflow turns an utterance into task text, asks the model to structure the material, and presents the plan in the browser.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

Keeping the text request separate from audio input means the basic flow can remain useful without browser speech support. The prototype is stateless, so there is no established reminder or calendar-conflict service.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The source advertises GitHub Pages and a separately hosted API. The record did not establish a committed automated application suite or verify current live service behavior.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

Recognition depends on browser and input conditions. Published measurement evidence for time saved or productivity gains is unavailable.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/VaaniPlan)
- [Prototype interface](https://yellankikaushik.github.io/VaaniPlan/)

<a id="25-media-assets"></a>

<a id="26-presentation-requirements"></a>

<a id="27-verification-status-and-unresolved-information"></a>
