# PsyMatch

## 01. Project Identity and Metadata

project:psymatch · Personal, Experiment · March 2026 · repository history

[Engineering case study route](https://kaaush.vercel.app/project/psymatch)

## 02. Executive Summary

A personality-comparison experiment that turns sample questionnaire responses into an explainable similarity score.

<a id="03-origin-and-motivation"></a>

## 04. Problem Statement

### Background

An independent experiment in expressing similarities between two sample personality profiles.

### Origin and motivation

I built this experiment to see whether a simple similarity calculation could turn questionnaire responses into a matching result I could explain.

### Next steps

Zero-vector, missing-value and sorting fixtures would make the limitations visible before any experiment involving real profiles.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

The browser demo computes sample scoring, and a separate backend tree contains related API code.

## 10. Technology Stack and Selection Rationale

JavaScript, Python, FastAPI

## 11. Application Workflow and Data Flow

### Workflow

The browser converts selected responses into feature vectors, excludes the current user and ranks the remaining sample profiles by cosine similarity. A separate FastAPI and SQLAlchemy path has its own routers and persistence setup.

## 12. Features and Functionality

### Implementation

Questionnaire answers are reduced to feature values, then compared and shown as a readable result. The two source surfaces can be reviewed independently.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

The visible demo calculates scores in the browser. The available evidence does not establish that the backend powers that ranking or that the questionnaire measures psychological compatibility.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

<a id="18-testing-and-validation"></a>

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

A production link between the two surfaces and a validated assessment method have not been established.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/Similarity-Dating-Platform)

<a id="25-media-assets"></a>

<a id="26-presentation-requirements"></a>

<a id="27-verification-status-and-unresolved-information"></a>
