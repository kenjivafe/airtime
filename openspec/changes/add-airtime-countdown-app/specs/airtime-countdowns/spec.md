## ADDED Requirements

### Requirement: Countdown event model

The system SHALL represent each countdown as an event with:

- a stable identifier,
- a title,
- an event type (at minimum: movie release and episode airing),
- a canonical event timestamp that supports timezone-correct countdown calculation.

#### Scenario: User opens the app and events are loaded

- **WHEN** the app loads available countdown events
- **THEN** each event has an id, title, type, and canonical timestamp

### Requirement: Upcoming list with live countdown

The system SHALL provide an upcoming list view that displays each event with a continuously updating countdown showing days, hours, minutes, and seconds until the event timestamp.

#### Scenario: Upcoming event countdown updates

- **WHEN** an event is scheduled in the future
- **THEN** the countdown decreases over time and remains consistent with the current clock

### Requirement: Event status for past and current events

The system SHALL indicate whether an event is upcoming, happening now, or already released/aired.

#### Scenario: Event time is reached

- **WHEN** the current time becomes greater than or equal to the event timestamp
- **THEN** the event is shown as happening now or released/aired (per the UI’s defined status wording)

### Requirement: Event detail view with exact time

The system SHALL provide an event detail view that shows:

- the exact event date/time,
- the user’s local timezone context,
- and the live countdown or released/aired state.

#### Scenario: User views an event’s details

- **WHEN** the user opens an event detail view
- **THEN** the exact event timestamp is displayed alongside a countdown or status

### Requirement: Search and filtering

The system SHALL allow users to find events by title and filter events by type and status.

#### Scenario: User searches for a title

- **WHEN** the user enters a search query
- **THEN** the list view updates to show only matching events

### Requirement: Mobile-first minimal UI

The system SHALL present a mobile-first layout optimized for quick scanning, using a minimal visual style (iOS-inspired) with clear typography and spacing.

#### Scenario: User views the app on a phone-sized viewport

- **WHEN** the viewport is phone-sized
- **THEN** content is readable without horizontal scrolling and primary actions are reachable

### Requirement: Accessibility preferences

The system SHALL respect user accessibility preferences where applicable (e.g., reduced motion) and maintain usable contrast for essential countdown information.

#### Scenario: Reduced motion is enabled

- **WHEN** the user has reduced motion enabled
- **THEN** non-essential animations are reduced or disabled while countdown information remains visible
