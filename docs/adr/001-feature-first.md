# ADR-001: Feature First Architecture

## Status

Accepted

## Context

FinSight contains multiple business domains:
- Accounts
- Transactions
- Dashboard
- Profile

A folder-by-type architecture becomes difficult to maintain as the application grows.

## Decision

The project will follow a Feature First architecture.

Each feature owns:
- components
- hooks
- api
- schemas
- pages
- types

## Consequences

Pros
- Better scalability
- Better ownership
- Easier maintenance

Cons
- Some shared components may be duplicated before being generalized