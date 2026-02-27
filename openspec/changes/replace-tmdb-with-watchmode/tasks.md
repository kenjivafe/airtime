## 1. Proposal Acceptance Criteria

- [ ] 1.1 Confirm Watchmode terms/attribution requirements for this project
- [ ] 1.2 Confirm canonical timestamp mapping rules for movies and TV (Watchmode fields + fallbacks)
- [ ] 1.3 Confirm migration UX for existing TMDB local events (auto-migrate + warnings)

## 2. Implementation

- [ ] 2.1 Add environment configuration for Watchmode API key (server-only) and document required variables
- [ ] 2.2 Implement server-side Watchmode client wrapper (typed responses, error handling)
- [ ] 2.3 Implement proxy route(s) for Watchmode search and title details (no key leakage)
- [ ] 2.4 Add caching strategy for search/details (time-based cache + safe defaults)
- [ ] 2.5 Add basic rate limiting/throttling on proxy routes
- [ ] 2.6 Implement mapping from Watchmode title objects to Airtime event model
- [ ] 2.7 Replace TMDB UI flow with Watchmode search/select and event creation
- [ ] 2.8 Implement best-effort migration for TMDB local events using Watchmode TMDB-ID search
- [ ] 2.9 Add graceful error/empty states (no key configured, rate limited, Watchmode unavailable)

## 3. Quality

- [ ] 3.1 Unit tests for Watchmode-to-event mapping (date selection, missing dates)
- [ ] 3.2 Unit tests for migration mapping (tmdb id -> watchmode id -> event)

## 4. Validation

- [ ] 4.1 Run `openspec validate replace-tmdb-with-watchmode --strict --no-interactive`
