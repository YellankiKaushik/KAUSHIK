# Answer Plagiarism Detection

## 01. Project Identity and Metadata

project:answer-plagiarism-detection

[Engineering case study route](https://kaaush.vercel.app/project/answer-plagiarism-detection)

## 02. Executive Summary

An assessment-text comparison prototype that uses weighted terms and cosine similarity to flag answer pairs for review.

<a id="03-origin-and-motivation"></a>

## 04. Problem Statement

### Background

A comparison signal can help a reviewer identify answer pairs that need closer inspection.

### Next steps

A consented or synthetic evaluation set with independent common answers and paraphrases would help test review thresholds.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A Python prototype represents text using term frequency–inverse document frequency and compares the resulting vectors with cosine similarity.

## 10. Technology Stack and Selection Rationale

Python, TF-IDF

## 11. Application Workflow and Data Flow

### Workflow

The comparison starts with a submitted answer and a set of previous answers. It normalizes case, punctuation and spacing, builds a TF-IDF representation for each pair and records the largest cosine similarity. The serialized result can be used to prioritize a pair for review.

## 12. Features and Functionality

### Implementation

The method emphasizes shared term patterns. It produces a similarity signal for review without assigning a misconduct outcome.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

The method is a transparent lexical signal. Shared course terminology can raise the score independently of copying, while substantial paraphrasing can push it down. A person reviewing the underlying answers should make the assessment.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The available evidence describes a local prototype and illustrative inputs. Comparative performance across real submissions remains unestablished.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

Lexical similarity is sensitive to paraphrasing, common terminology, and the texts available for comparison.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

<a id="24-supporting-evidence-and-links"></a>

<a id="25-media-assets"></a>

<a id="26-presentation-requirements"></a>

<a id="27-verification-status-and-unresolved-information"></a>
