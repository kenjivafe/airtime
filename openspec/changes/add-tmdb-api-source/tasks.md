## 1. Proposal Acceptance Criteria

- [ ] 1.1 Confirm TMDB usage constraints (attribution, allowed caching, rate limits) for this project
- [ ] 1.2 Confirm which TMDB fields map to Airtime’s canonical timestamp for movie and TV (initial iteration)
- [ ] 1.3 Confirm minimum viable UI flow (search -> select -> create event) and where it lives

## 2. Implementation

- [ ] 2.1 Add environment configuration for TMDB API key (server-only) and document required variables
- [ ] 2.2 Implement server-side TMDB client wrapper (typed responses, error handling)
- [ ] 2.3 Implement proxy route(s) for TMDB search and title details (no key leakage)
- [ ] 2.4 Add caching strategy for search/details (time-based cache + safe defaults)
- [ ] 2.5 Add basic rate limiting/throttling on proxy routes
- [ ] 2.6 Implement mapping from TMDB movie/TV objects to Airtime event model
- [ ] 2.7 Add UI to search TMDB and create an Airtime event from a selection
- [ ] 2.8 Add UI attribution where TMDB data is displayed
- [ ] 2.9 Add graceful error/empty states (no key configured, rate limited, TMDB unavailable)

## 3. Quality

- [ ] 3.1 Unit tests for TMDB-to-event mapping (date selection, missing dates)
- [ ] 3.2 Unit tests for proxy route error handling (401/404/429 passthrough semantics)

## 4. Validation

- [ ] 4.1 Run `openspec validate add-tmdb-api-source --strict --no-interactive`
