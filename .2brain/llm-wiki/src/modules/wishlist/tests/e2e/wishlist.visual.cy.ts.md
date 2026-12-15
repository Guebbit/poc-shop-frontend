---
source: src/modules/wishlist/tests/e2e/wishlist.visual.cy.ts
source_sha256: 36b286308f6ee1765ede5f2ee034f7fb52fa3a6143dced07269f836eca26a4ec
context_sha256: 1dc013d72030c971afe80bf9cc359259eb0933741b0c49fe4960d8397bf25e10
generated_at: 2026-12-14T13:22:36.419638+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/wishlist/tests/e2e/wishlist.visual.cy.ts

## Purpose
Cypress visual regression test for the wishlist module's own screen. It is the module's screen list. The screenshot comparison logic lives in a shared helper. Baseline images are stored in `__snapshots__/` next to this file, so removing the module also removes its baselines.

## Key elements
- `sweepVisual('wishlist', [['wishlist', '/en/wishlist', '#wishlist-page']], 'user')`: the file's only statement. It registers one screen:
  - name: `wishlist`
  - route: `/en/wishlist`
  - selector: `#wishlist-page`
  - the final argument, `'user'`, is passed to the sweep. The file doesn't say what it controls. It may select the auth persona.

## Relationships
- Imports `sweepVisual` from `tests/support/e2e/visual-sweep.ts`. That file holds the sweep implementation. This file only supplies the module name, the screen tuples and the last argument.

## Notes
- It is not part of `npm run complete`. Run it with `npm run test:e2e:visual`.
- Re-record baselines with `npm run test:e2e:visual:update`, and only after looking at the diff image. Re-recording without looking defeats the suite.
- Only the English route (`/en/wishlist`) is covered.
