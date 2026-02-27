# Change: Add TMDB API as a movie/series data source

## Why

The current Airtime app uses static, local seed events, which limits coverage and requires manual updates. Integrating TMDB provides a large, maintained catalog of movies and TV series that can be searched and used to create countdown events with real release/air dates.

## What Changes

- Add a server-side TMDB client that can search movies and TV series and fetch detail pages from TMDB.
- Add server-side API routes that proxy TMDB requests (to keep the TMDB API key off the client) and apply caching and basic rate-limiting.
- Extend the app’s event creation flow to allow picking a TMDB title and generating an Airtime event from the selected movie/series (initially: first-release date / next-episode air date as available).
- Add configuration via environment variables for the TMDB API key and base URL.
- Ensure required TMDB attribution is displayed in the UI where TMDB data is surfaced.

## Impact

- Affected specs:
  - `specs/airtime-countdowns/spec.md` (updated to include externally-sourced events)
  - `specs/airtime-data-sources/spec.md` (new capability: external data source via TMDB)
- Affected code:
  - Server route handlers for TMDB proxy/search
  - Data mapping from TMDB entities to Airtime event model
  - UI for search/select and event creation
  - App configuration (.env)

## Non-Goals

- Full local database sync/mirroring of TMDB.
- User accounts, cloud sync, or shared lists.
- Paid TMDB features or advanced personalization.
- Guaranteeing complete accuracy for all regions/release types in the first iteration (initial mapping will favor a single canonical date per item).
