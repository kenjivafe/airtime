## 1. Proposal Acceptance Criteria

- [ ] 1.1 Confirm which Watchmode field(s) should be used to derive a poster image URL (primary + fallbacks)
- [ ] 1.2 Confirm poster sizing/cropping rules for the details page (responsive behavior)
- [ ] 1.3 Confirm behavior when poster is unavailable (fallback UI)

## 2. Implementation

- [ ] 2.1 Extend Airtime event model to optionally include `posterUrl`
- [ ] 2.2 Update Watchmode-to-event mapping to populate `posterUrl` when available
- [ ] 2.3 Update event details page to render poster for Watchmode events
- [ ] 2.4 Ensure poster rendering does not introduce hydration mismatches

## 3. Quality

- [ ] 3.1 Unit test mapping: poster URL is populated when Watchmode poster fields exist
- [ ] 3.2 Unit test mapping: poster URL is omitted when fields are missing

## 4. Validation

- [ ] 4.1 Run `openspec validate add-event-details-poster --strict --no-interactive`
