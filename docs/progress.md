# Progress

- Done: milestones 1 to 5 of `docs/design.md`, "Done means", both rounds of review findings (1 to 21), the final's 22 to 25, and all ten items
  of the review's Experience list. 41 core and 101 browser tests pass in the session.
- The Devanagari fonts are now subsetted without hinting (`tools/fonts.py`): first load 349 KB of 450.
- CI: the last run (00:01 UTC on 2026-12-24) failed one layout test, fixed since. Push `claude/build` to `claude/ci` after
  2026-12-25 00:00 UTC; `final` needs that run green.
- Known: speech never heard with a real voice; not tried on a device.
