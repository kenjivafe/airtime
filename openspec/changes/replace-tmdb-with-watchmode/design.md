## Context

This change replaces TMDB with Watchmode as the external data source for finding titles and creating Airtime countdown events. The integration must keep secrets server-side and preserve Airtime’s canonical “single instant” countdown model.

## Goals / Non-Goals

- Goals:
  - Use Watchmode for title search and title detail retrieval.
  - Keep Watchmode API key server-side via proxy routes.
  - Maintain caching and basic throttling to avoid quota exhaustion.
  - Provide best-effort migration for locally stored TMDB events.
- Non-Goals:
  - Supporting both providers in the same release.
  - Full fidelity handling of region-specific release/air dates.

## Decisions

- Decision: Watchmode API key is passed as a query parameter (`apiKey`) in server-side requests only.
  - Rationale: Watchmode requires `apiKey` as a query parameter; proxy routes prevent exposure to clients.

- Decision: Keep AirtimeEvent IDs stable and provider-prefixed.
  - Rationale: Prevent collisions and make detail resolution deterministic.

- Decision: Migration is best-effort and non-blocking.
  - Rationale: Users should not lose access to the app if migration fails; failed migrations can be surfaced with a clear UI state.

## Risks / Trade-offs

- Watchmode title detail fields may not provide an exact future episode airtime for all shows.
  - Mitigation: Define a fallback canonical timestamp rule (e.g., release/first-air date when next-episode date is not available).

- Migration requires mapping TMDB IDs to Watchmode IDs.
  - Mitigation: Use Watchmode’s search fields for `tmdb_movie_id` and `tmdb_tv_id`. If a mapping is not found, keep the event but mark it as unmigrated or allow user to re-add.

## Migration Plan

- On client startup, scan local events for `sourceProvider=tmdb`.
- For each TMDB event, attempt to resolve a Watchmode title by searching Watchmode via the stored TMDB ID.
- If resolved, create a new Watchmode-derived Airtime event and replace the local event.
- If not resolved, leave the event in place and surface a non-fatal warning.

## Open Questions

- Exact canonical timestamp selection from Watchmode title details (movie release vs original release; series next-episode vs first-air).
- Whether to retain `sourceProvider=tmdb` events indefinitely or automatically prune after a period.
