# ADR-002: Use TanStack Query for Server State Management

## Status

Accepted

## Context

FinSight relies heavily on server data. The application will frequently fetch and update:

- Accounts
- Transactions
- Categories
- User profile

The data needs to remain synchronized with the backend while providing a responsive user experience.

## Decision

We chose TanStack Query to manage all server state.

API requests will not be handled directly inside React components.

Instead, each feature will expose custom hooks built on top of TanStack Query.

For example:

- useAccounts()
- useTransactions()
- useCreateTransaction()

## Alternatives Considered

### fetch + useEffect

Pros
- No additional dependency
- Simple for very small applications

Cons
- Manual loading and error management
- No caching
- Manual refetching
- Boilerplate code increases as the application grows

### Redux Toolkit

Pros
- Centralized state management
- Excellent DevTools

Cons
- Server data would be duplicated in the global store
- More boilerplate
- TanStack Query already solves the server-state problem

## Consequences

### Advantages

- Automatic caching
- Background refetching
- Request deduplication
- Optimistic updates
- Automatic loading and error states
- Cleaner components

### Disadvantages

- Additional dependency
- Learning curve
- Requires understanding the distinction between Server State and Client State