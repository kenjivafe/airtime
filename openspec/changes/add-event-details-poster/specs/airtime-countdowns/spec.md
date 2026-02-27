## ADDED Requirements

### Requirement: Event details poster

The system SHALL display an optional poster image on the event details page when a poster is available for the event.

#### Scenario: Watchmode-backed event with poster available

- **WHEN** the user opens an event details page for a Watchmode-backed event and the provider data contains a poster image
- **THEN** the details page shows the poster image near the top of the page
- **AND** the poster image is loaded using a stable URL that does not expose server-only credentials

#### Scenario: Event without poster

- **WHEN** the user opens an event details page for an event that does not have poster data
- **THEN** the details page renders without a poster image
- **AND** the rest of the details content remains visible and usable

## MODIFIED Requirements

### Requirement: Event details view

The system SHALL render a details view for an event that includes the title, countdown, exact time, and optional poster image.

#### Scenario: Details view renders consistently

- **WHEN** the user opens an event details page
- **THEN** the server-rendered HTML and the client-rendered HTML MUST match for the non-live portions of the view
