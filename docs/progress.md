# Progress

- Done: milestones 1 to 5 of `docs/design.md`, "Done means", both rounds of review findings (1 to 21), the final's 22 to 25, and all ten items
  of the review's Experience list. 41 core and 103 browser tests pass in the session.
- The Devanagari fonts are now subsetted without hinting (`tools/fonts.py`): first load 349 KB of 450.
- CI: run 51614672851 (2026-12-24, 15:27 UTC, `df9ac0a`) passed all but one test: the runner's wider fallback font made the
  strip tall and the clock met "You" sideways at 200%. Fixed since. Today's pushes are used up: after 2026-12-25 00:00 UTC
  push `claude/build` to `claude/ci`; green -> `done scam-school final`.
- Known: speech never heard with a real voice; not tried on a device.
