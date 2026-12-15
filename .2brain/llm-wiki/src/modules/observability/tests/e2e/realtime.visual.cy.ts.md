---
source: src/modules/observability/tests/e2e/realtime.visual.cy.ts
source_sha256: 25d92887e08b8530013281fc9028abb7a519cfd76832cd7221e4e1ead000eaba
context_sha256: 1dc013d72030c971afe80bf9cc359259eb0933741b0c49fe4960d8397bf25e10
generated_at: 2026-12-14T11:47:49.809598+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/e2e/realtime.visual.cy.ts

## Purpose
Cypress visual-regression spec for the observability module's realtime playground screen. It registers that screen with the shared `sweepVisual` runner, which visits the page and diffs a screenshot against its stored baseline.

## Key elements
- `sweepVisual('realtime', [...], 'admin')`: the only call in the file.
  - `'realtime'` is the sweep name.
  - The screen list has one entry: `['realtime-playground', '/en/playground/realtime', '#realtime-playground-page']`. The three values are the screen name, the route, and the ready selector.
  - `'admin'` is the final argument. The file doesn't say what it controls. It is presumably the user or role the sweep runs as.

## Relationships
- Imports `sweepVisual` from `tests/support/e2e/visual-sweep.ts`. That shared runner does the visiting, screenshotting and baseline diffing. This file only supplies the module's screen declarations.

## Notes
- Not part of `npm run complete`. Run it with `npm run test:e2e:visual`.
- Re-record baselines with `npm run test:e2e:visual:update`, and only after looking at the diff image.
- The ready selector `#realtime-playground-page` is what the runner waits on before it captures the screenshot. This is inferred from the header comment, which calls it the screen's "ready selector".
