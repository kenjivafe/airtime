# Change: Add Airtime countdown web app

## Why

People want a simple, glanceable way to know exactly when a movie releases or when a show episode airs. Existing sites are often cluttered, inconsistent about time zones, and not optimized for a mobile-first “timer” experience.

## What Changes

- Introduce a minimal, iOS-style web app experience for viewing upcoming releases as live countdown timers.
- Add a canonical data model for “events” (movie release, episode air time) with timezone-aware timestamps.
- Add list + detail views with precise countdown (days/hours/minutes/seconds) and clear “released/airing now” state.
- Add basic search and filtering to quickly find titles.
- Add optional local reminders (client-side) as a stretch goal.

## Impact

- Affected specs:
  - `specs/airtime-countdowns/spec.md` (new capability)
- Affected code:
  - Frontend app shell (routing, layout, styling)
  - Countdown timing utilities (timezone correctness, drift)
  - Event data loading (initially static/local; can be extended to an API later)

## Non-Goals

- Importing data from third-party providers (TMDB/Trakt/etc.) in this change.
- User accounts, cloud sync, or social features.
- Complex calendar management beyond showing an exact timestamp and countdown.
