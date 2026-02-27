## MODIFIED Requirements

### Requirement: TMDB external data source

The system SHALL support using Watchmode as an external data source to discover movies and TV series and create countdown events derived from provider titles.

#### Scenario: Watchmode is not configured

- **WHEN** the Watchmode API key is not configured
- **THEN** the app continues to function with local/seed events and Watchmode features are unavailable with a clear, non-fatal error state

### Requirement: Server-side provider proxy

The system SHALL proxy Watchmode requests through a server-side endpoint so that the Watchmode API key is never exposed to browser clients.

#### Scenario: User searches for a title

- **WHEN** the client performs a Watchmode search
- **THEN** the request is sent to the server-side proxy endpoint and no Watchmode API key is present in client-side code or network requests

### Requirement: Caching and rate limiting

The system SHALL apply caching and basic rate limiting to Watchmode proxy endpoints to reduce latency and avoid quota exhaustion.

#### Scenario: Repeated searches are performed

- **WHEN** the user repeats a previously executed search within the cache window
- **THEN** the server returns a cached response without making a new upstream Watchmode request

#### Scenario: Too many requests are made

- **WHEN** the client exceeds the rate limit for Watchmode proxy requests
- **THEN** the server responds with a rate-limit error and the UI shows a recoverable message

### Requirement: Mapping provider titles to Airtime events

The system SHALL map a Watchmode title selection into an Airtime countdown event with a stable identifier, title, event type, and canonical timestamp.

#### Scenario: User creates an event from a Watchmode title

- **WHEN** the user selects a Watchmode title from search results
- **THEN** an Airtime event is created with a canonical timestamp derived from the Watchmode title’s available date fields using the project’s defined fallback rules

## ADDED Requirements

### Requirement: Migration from TMDB local events

The system SHALL perform a best-effort migration of locally-saved TMDB-derived events to Watchmode-derived events when sufficient identifier data is available.

#### Scenario: Migrating a stored TMDB movie event

- **WHEN** a locally stored event has `sourceProvider=tmdb` and a TMDB movie identifier
- **THEN** the app attempts to resolve a Watchmode title via Watchmode TMDB-ID search and replaces the local event with a Watchmode-derived event on success

#### Scenario: Migration cannot resolve an equivalent Watchmode title

- **WHEN** no Watchmode title can be resolved for a stored TMDB event
- **THEN** the event remains available and the UI surfaces a non-fatal warning and/or offers the user a re-add flow
