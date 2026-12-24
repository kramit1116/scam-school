# Progress

- Done: milestones 1 to 5 of `docs/design.md`, and "Done means". `npm run check` passes.
- Done: the seven important findings of the first review and the medium and small ones, with tests in
  `tests/browser/review.test.ts`.
- Done: recheck 1's findings 17 to 21 (21 only as far as a test in headless Chromium can go; step in for-people.md).
- CI run 51468933636 (2026-12-24 00:01 UTC) failed one layout test: before the app's font arrives, his words could be
  scrolled past their first line. Fixed, with a test that uses a wide stand-in font; 39 + 61 pass in the session.
- Next: recheck, then the Experience list. Push `claude/ci` after 2026-12-25 00:00 UTC and see it green.
- Known: speech never heard with a real voice; not tried on a device; first load is 2 KB under budget (Mukta Devanagari
  700, 105 KB, is the thing to drop if something must be added).
