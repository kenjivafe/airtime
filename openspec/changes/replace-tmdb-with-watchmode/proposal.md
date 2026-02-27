# Change: Replace TMDB integration with Watchmode API

## Why

The current Airtime app integrates with TMDB for title discovery and event creation. We want to switch to Watchmode to better align with streaming availability use-cases and to leverage Watchmode’s unified title IDs and search capabilities.

## What Changes

- Replace TMDB as the external provider used for title search and details.
- Add a server-side Watchmode client and proxy routes so the Watchmode API key is never exposed to browser clients.
- Update the “Add from …” UI flow to use Watchmode search and Watchmode title details.
- Implement a best-effort migration for locally-saved TMDB-derived events by resolving TMDB IDs to Watchmode IDs using Watchmode’s TMDB-ID search fields.
- Update environment variable configuration to use Watchmode credentials.

## Impact

- Affected specs:
  - `specs/airtime-data-sources/spec.md` (provider changes: Watchmode replaces TMDB)
  - `specs/airtime-countdowns/spec.md` (event source metadata + migration behavior)
- Affected code:
  - Server route handlers for provider proxy/search/details
  - Data mapping from provider entities to Airtime event model
  - UI for search/select and event creation
  - Local storage migration logic
  - App configuration (.env)

## Non-Goals

- Supporting both TMDB and Watchmode simultaneously in the UI.
- Building a persistent backend database of titles.
- Perfect migration for all previously saved TMDB events (migration is best-effort and non-blocking).
