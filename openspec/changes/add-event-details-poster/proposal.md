# Change: Add poster image on event details page

## Why

The event details page currently shows title, countdown, and metadata but does not show a poster image. Adding a poster improves visual recognition and makes the details view feel more complete and “media-native”.

## What Changes

- Fetch and display a poster image for Watchmode-backed events on the event details page.
- Add a server-side proxy route for retrieving the poster URL (or image metadata) from Watchmode title details.
- Update the event mapping/domain model as needed to carry an optional poster URL.
- Ensure graceful fallback when posters are missing or Watchmode is not configured.

## Impact

- Affected specs:
  - `specs/airtime-countdowns/spec.md` (event details rendering)
  - `specs/airtime-data-sources/spec.md` (Watchmode title details fields used)
- Affected code:
  - `src/app/event/[id]/page.tsx`
  - Watchmode client + proxy routes (title details fields)
  - Event mapping/types to include poster URL
