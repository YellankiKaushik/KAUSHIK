# FitZone Gym Membership Management System

## 01. Project Identity and Metadata

project:gym-membership · Personal

[Engineering case study route](https://kaaush.vercel.app/project/gym-membership)

## 02. Executive Summary

A single-gym membership prototype for keeping a roster, handling renewals and checking membership expiry.

<a id="03-origin-and-motivation"></a>

## 04. Problem Statement

### Background

FitZone explores how a small gym could maintain a clear roster and notice membership renewals and expirations with a lightweight setup.

### Origin and motivation

The original idea was to give one gym a simple way to manage renewals and expirations. FitZone focuses on the roster and membership lifecycle. Fitness OS has a separate personal tracker and education focus.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A React and TypeScript interface talks to a Google Apps Script service backed by a Google Sheet configured for one installation.

## 10. Technology Stack and Selection Rationale

React, TypeScript, Google Apps Script, Google Sheets

## 11. Application Workflow and Data Flow

### Workflow

A browser interface submits roster changes to a Google Apps Script service backed by a single-installation Google Sheet. The administrative path checks permissions and validates changes before writing. Member lookup exposes a narrower set of status information.

## 12. Features and Functionality

### Implementation

Owner-facing roster operations and a limited membership lookup serve different workflows. Calendar-aware renewal logic handles expiry boundaries. Input and duplicate checks help keep the roster consistent.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

Date-based renewal rules distinguish current membership from impending expiry. The single-installation design keeps the stack small, with operational limits tied to the platform and the configured installation.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The project documents test scenarios for membership rules, authorization, and recovery. Installation-specific release checks remain separate from synthetic tests.

The research documents synthetic tests for membership rules, authorization, and recovery. The former hosted demo is unavailable, and current production rollout remains unverified.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

This is a single-gym prototype. Production operation would require an authorized installation and validation.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

<a id="24-supporting-evidence-and-links"></a>

<a id="25-media-assets"></a>

## 26. Presentation Requirements

- [Fitness OS](fitness-os.md)

<a id="27-verification-status-and-unresolved-information"></a>
