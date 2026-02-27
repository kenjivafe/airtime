## Context

This change introduces a new end-user web app experience focused on a mobile-first, minimal UI that presents countdown timers for media release/airing times.

## Goals / Non-Goals

- Goals:
  - Glanceable countdown timers with reliable time calculations.
  - Mobile-first layout with iOS-style minimalism.
  - Clear timezone handling to avoid “wrong day” and “wrong hour” surprises.
- Non-Goals:
  - Third-party data ingestion.
  - Accounts, sync, or payments.

## Decisions

- Decision: Store canonical event time as an absolute instant.
  - Rationale: Prevent ambiguity; countdowns are computed from a single source of truth.
- Decision: Display times in user’s local timezone by default, with the ability to also show the event’s original timezone metadata when available.
  - Rationale: Users care about “when for me”, but provenance matters when users compare sources.
- Decision: Countdown ticking strategy should avoid excessive re-renders.
  - Rationale: Battery/performance on mobile; use a single scheduler and update only visible timers.

## Risks / Trade-offs

- Timer accuracy vs battery usage.
  - Mitigation: Use 1-second ticks only when sub-day precision is visible; otherwise allow coarser updates.
- Background tab throttling.
  - Mitigation: Recompute on visibility change and use `Date.now()` deltas rather than trusting interval cadence.

## Migration Plan

No migration. New capability.

## Open Questions

- Should reminders be in scope (Notifications API), or deferred?
- What is the initial event source (seed JSON in repo vs minimal API endpoint)?
