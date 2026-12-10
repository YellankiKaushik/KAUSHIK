# Krishi Seva AI Agent

## 01. Project Identity and Metadata

project:krishi-seva · Hackathon · April 2026 · challenge build

[Engineering case study route](https://kaaush.vercel.app/project/krishi-seva)

## 02. Executive Summary

A Python command-line prototype that converts a city’s current weather into simple crop-risk flags and recommendations.

## 03. Origin and Motivation

- [GitAgent Hackathon](../events/gitagent-hackathon-2026.md)

- I entered the Open Innovation track with a command-line prototype.

## 04. Problem Statement

### Background

The build explores a low-friction way to translate familiar weather measurements into practical warnings in an agricultural setting.

### Origin and motivation

This project was an individual build for the Lyzr GitAgent Hackathon. It offers a small command-line experiment for tailoring simple farm suggestions to city weather.

### Next steps

A mocked weather fixture, explicit fetch-failure handling and source-backed rules would make behavior easier to evaluate safely.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A Python CLI requests current weather and runs a small ruleset. GitAgent manifest and skill files describe the intended persona and interactions.

## 10. Technology Stack and Selection Rationale

Python, OpenWeather, GitAgent

## 11. Application Workflow and Data Flow

### Workflow

A local runner prompts for a city, then fetches current weather. Rules compare the returned observations with predefined conditions and print recommendations for the scenario. GitAgent metadata describes skills and a preferred model, while the demonstrated rule path runs independently.

1. Enter a city
2. Fetch current weather
3. Apply fixed risk thresholds
4. Print advisory suggestions

## 12. Features and Functionality

### Implementation

The program extracts temperature, humidity, and a short weather description. Fixed thresholds determine which risk labels and recommendations to display.

<a id="13-personal-ownership-and-contributions"></a>

<a id="14-engineering-decisions-and-trade-offs"></a>

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

A scenario printer demonstrates four fixed inputs. It has no assertions or CI suite, and the source describes a local runtime. City-level current conditions cannot substitute for a field forecast, soil context or expert recommendations.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

The demonstrated path depends on city-level weather and fixed rules. Agronomic decision-making and learned or multi-agent behavior are outside this implementation.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/Krishi-Seva-AI)

<a id="25-media-assets"></a>

<a id="26-presentation-requirements"></a>

<a id="27-verification-status-and-unresolved-information"></a>
