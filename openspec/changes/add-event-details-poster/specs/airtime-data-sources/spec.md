## ADDED Requirements

### Requirement: Poster URL derivation from Watchmode

The system SHALL derive a poster URL for a Watchmode-backed event using Watchmode title details when poster metadata is available.

#### Scenario: Poster metadata present

- **WHEN** Watchmode title details include poster metadata
- **THEN** the system selects a poster URL using a deterministic rule (primary + fallbacks)

#### Scenario: Poster metadata missing

- **WHEN** Watchmode title details do not include poster metadata
- **THEN** the system does not set a poster URL for the event
