## Context

This change integrates The Movie Database (TMDB) as an external data source for movies and TV series. The integration must keep secrets server-side, respect rate limits, and map TMDB’s data into Airtime’s canonical countdown event model.

## Goals / Non-Goals

- Goals:
  - Allow users to search TMDB for movies and TV series.
  - Create Airtime countdown events derived from TMDB titles.
  - Keep the TMDB API key out of the browser.
  - Provide predictable performance via caching.
  - Provide required attribution.
- Non-Goals:
  - Persisting a full TMDB mirror database.
  - Supporting every possible release/airing nuance on day one.

## Decisions

- Decision: Use server-side proxy routes for TMDB.
  - Rationale: The TMDB API key must not be exposed to the client; proxy routes also provide a single place for caching and rate limiting.

- Decision: Cache responses for search and details.
  - Rationale: Search results and title metadata are read-heavy and can be cached to reduce latency and protect the TMDB quota.

- Decision: Map TMDB entities into the existing Airtime event model.
  - Rationale: Airtime’s UI and countdown engine operate on a stable event abstraction; TMDB becomes an input source, not a parallel model.

- Decision: Prefer a single canonical timestamp per derived event.
  - Rationale: Countdown UI needs a single target instant. For TV, the initial iteration will use the next episode air date when available; otherwise fall back to the show’s first air date.

## Risks / Trade-offs

- TMDB data completeness varies by region and title.
  - Mitigation: Use a clear “source” label in the UI and provide fallback behavior when dates are missing.

- Rate limits / quota exhaustion.
  - Mitigation: Cache aggressively, keep API calls server-side, and add basic throttling.

- Terms of use / attribution requirements.
  - Mitigation: Display TMDB attribution and link where required.

## Migration Plan

No migration required. The app continues to work with seed data if TMDB is not configured.

## Open Questions

- Which release date should be considered canonical for movies (theatrical vs digital vs region-specific)?
- Should we add a manual override/edit flow for derived event timestamps?
- Should reminders be extended to TMDB-derived events in this same change or deferred?
