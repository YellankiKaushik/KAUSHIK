# WishList

## 01. Project Identity and Metadata

project:wishlist · Personal · August 2026 · repository history

[Engineering case study route](https://kaaush.vercel.app/project/wishlist)

## 02. Executive Summary

A private purchase-planning workspace for collecting product links, tracking savings, and recording when an item is bought or dropped.

<a id="03-origin-and-motivation"></a>

## 04. Problem Statement

### Background

I wanted a consistent way to collect products from different stores, follow savings progress and keep purchase decisions visible.

### Origin and motivation

I built and used WishList to keep my ideas in one format and make progress visible. I later retired my deployment and released the source.

### Contribution

I used the project personally for a period, then retired it and released the source.

<a id="05-target-audience-and-use-cases"></a>

<a id="06-research-and-problem-discovery"></a>

<a id="07-objectives-and-requirements"></a>

<a id="08-proposed-solution"></a>

## 09. System Architecture

### Architecture

A React application uses Supabase Auth, PostgreSQL policies, and private storage. Optional server-side extraction handles untrusted product links.

## 10. Technology Stack and Selection Rationale

React, TypeScript, Supabase, PostgreSQL

## 11. Application Workflow and Data Flow

### Workflow

A signed-in user records an item manually or starts with a product URL. The form can request metadata through an authenticated TanStack Start server function. Saved records and savings activity use Supabase-backed storage.

## 12. Features and Functionality

### Implementation

The user can enter details manually or review fetched metadata. Items carry priority, budget, lifecycle, and savings state, with user-scoped storage and relationship checks.

<a id="13-personal-ownership-and-contributions"></a>

## 14. Engineering Decisions and Trade-offs

### Engineering decisions

Manual editing remains available when a source page has incomplete metadata. URL validation and user authentication have separate responsibilities. The inspected implementation uses ordinary application logic for tracking and calculations.

<a id="15-technical-challenges"></a>

<a id="16-problem-solving-approaches"></a>

<a id="17-security-and-reliability"></a>

## 18. Testing and Validation

### Testing and deployment

The source includes Vitest cases for normalization, forms and savings behavior. Deployment guidance targets Vercel, while a current public demo remains unverified.

<a id="19-deployment-and-operational-status"></a>

<a id="20-results-and-measurable-outcomes"></a>

## 21. Limitations

### Limitations

Metadata extraction is best effort and depends on the external product page. There is no established commercial adoption.

<a id="22-technical-and-professional-learnings"></a>

<a id="23-future-improvements"></a>

## 24. Supporting Evidence and Links

- [Source](https://github.com/YellankiKaushik/WishList)

<a id="25-media-assets"></a>

<a id="26-presentation-requirements"></a>

<a id="27-verification-status-and-unresolved-information"></a>
