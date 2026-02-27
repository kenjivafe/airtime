## ADDED Requirements

### Requirement: TMDB external data source

The system SHALL support using TMDB as an external data source to discover movies and TV series and create countdown events derived from TMDB titles.

#### Scenario: TMDB is not configured

- **WHEN** the TMDB API key is not configured
- **THEN** the app continues to function with local/seed events and TMDB features are unavailable with a clear, non-fatal error state

### Requirement: Server-side TMDB proxy

The system SHALL proxy TMDB requests through a server-side endpoint so that the TMDB API key is never exposed to browser clients.

#### Scenario: User searches for a title

- **WHEN** the client performs a TMDB search
- **THEN** the request is sent to the server-side proxy endpoint and no TMDB API key is present in client-side code or network requests

### Requirement: Caching and rate limiting

The system SHALL apply caching and basic rate limiting to TMDB proxy endpoints to reduce latency and avoid quota exhaustion.

#### Scenario: Repeated searches are performed

- **WHEN** the user repeats a previously executed search within the cache window
- **THEN** the server returns a cached response without making a new upstream TMDB request

#### Scenario: Too many requests are made

- **WHEN** the client exceeds the rate limit for TMDB proxy requests
- **THEN** the server responds with a rate-limit error and the UI shows a recoverable message

### Requirement: Mapping TMDB titles to Airtime events

The system SHALL map a TMDB movie or TV series selection into an Airtime countdown event with a stable identifier, title, event type, and canonical timestamp.

#### Scenario: User creates an event from a TMDB movie

- **WHEN** the user selects a TMDB movie from search results
- **THEN** an Airtime event is created with a canonical timestamp derived from the movie’s release date

#### Scenario: User creates an event from a TMDB TV series

- **WHEN** the user selects a TMDB TV series from search results
- **THEN** an Airtime event is created with a canonical timestamp derived from the next available episode air date when present, otherwise a defined fallback date

### Requirement: TMDB attribution

The system SHALL display required TMDB attribution wherever TMDB-sourced data is shown.

#### Scenario: TMDB data is displayed

- **WHEN** the UI shows TMDB-sourced titles or details
- **THEN** TMDB attribution is visible according to the project’s policy
