## 1. Proposal Acceptance Criteria

- [x] 1.1 Confirm initial scope: static/local events vs backend API
- [x] 1.2 Confirm target platforms: mobile-first, desktop supported
- [x] 1.3 Confirm timezone display rules (local time vs event timezone vs both)

## 2. Implementation

- [x] 2.1 Create core domain model for countdown events (type, title, releaseAt, timezone metadata)
- [x] 2.2 Implement countdown engine (tick schedule, drift handling, background tab behavior)
- [x] 2.3 Build UI shell (navigation, safe-area spacing, iOS-like typography)
- [x] 2.4 Build Upcoming list view with live countdowns
- [x] 2.5 Build Event details view with full timestamp, countdown, and status
- [x] 2.6 Implement search + filters (movie vs episode; upcoming vs released)
- [x] 2.7 Add empty/loading states and graceful “no events” state
- [x] 2.8 Add basic accessibility checks (reduced motion, contrast, keyboard navigation)

## 3. Quality

- [x] 3.1 Add unit tests for countdown calculations (timezone, boundary conditions)
- [ ] 3.2 Add UI smoke coverage for list/detail rendering

## 4. Validation

- [x] 4.1 Run `openspec validate add-airtime-countdown-app --strict --no-interactive`
