## MODIFIED Requirements

### Requirement: Countdown event model

The system SHALL represent each countdown as an event with:

- a stable identifier,
- a title,
- an event type (at minimum: movie release and episode airing),
- a canonical event timestamp that supports timezone-correct countdown calculation,
- and optional source metadata indicating whether the event was created locally or derived from an external provider.

#### Scenario: User opens the app and events are loaded

- **WHEN** the app loads available countdown events
- **THEN** each event has an id, title, type, and canonical timestamp

#### Scenario: Event is derived from an external provider

- **WHEN** an event was created from TMDB data
- **THEN** the event includes source metadata that identifies TMDB as the provider
