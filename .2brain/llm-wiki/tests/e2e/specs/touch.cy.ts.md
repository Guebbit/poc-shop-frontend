---
source: tests/e2e/specs/touch.cy.ts
source_sha256: a4f63dad473059d23b54192076dade085f6e741977ba476cedded4e9b1658786
context_sha256: 805382410eb0a95cd7b86d20aa63cbad3b24f630b3d2defab2d4182c35e662ab
generated_at: 2026-12-14T14:23:44.144197+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/touch.cy.ts

## Purpose
Cypress spec for the shell's touch contract: behavior a finger can exercise that the keyboard spec cannot check. Headless Chromium has no touch screen, so it relies on `applyViewport` to turn on CDP touch emulation for phone and tablet sizes. It then performs real taps and swipes (`cypress-real-events`) and asserts what a user would see. It runs under the demo profile like the other specs in `ci.yml`.

## Key elements
- **`SHOWN_TOOLTIP`**: selector for an active Vuetify tooltip's content.
- **`FIRST_MENU_ENTRY`**: selector for the first `[role=menuitem]` in the open overlay.
- **`mediaMatches(query)`**: runs `matchMedia` in the app window and yields the boolean.
- **`before`**: calls `cy.restore()`. The admin menu signs a staff account in, and a leftover authenticator step from an earlier spec's process could cause a replay refusal on the first code.
- **`on a desktop`**: after `applyViewport('desktop')`, checks `(hover: hover)` and `(pointer: fine)`.
- **`on a phone`**:
  - Checks `(hover: none)`, `(any-hover: hover)` false, `(pointer: coarse)`, `ontouchstart` on window, and `maxTouchPoints === 5`.
  - A following test checks that the next test starts without touch (the reset worked).
  - Opens the drawer (`[aria-controls=app-drawer]`) by tap and checks that every `a`/`button` in `#app-drawer` passes `shouldBeTappable()`. It closes the drawer with `realTouch` on the scrim's free left edge.
  - Opens the drawer with a `realSwipe('toLeft')` from near the right edge of the document, using `documentElement.clientWidth` so a classic scrollbar doesn't break the swipe.
- **`menus and tooltips`**:
  - Loops over `phone/user`, `tablet/user` and `tablet/admin`. Each case logs in with `cy.loginAs(role)`, taps `[data-test=<menu>]`, and asserts the first entry is tappable. It also checks, by bounding-rectangle overlap, that no shown tooltip covers that entry.
  - Switches language to `it` by tapping `language-switcher` then `language-option-it` at tablet width, and checks `html[lang=it]`.
- **`the scan`**: at `phone-small`, injects a zero-opacity button and a `title`-only cut-off span. It asserts that `gatedFindings(classifyTouchProbes(collectTouchProbes(win)))` reports `hidden-control` and `title-only-data`. After removing both, it asserts the findings list is empty.

## Relationships
- `scripts/e2e/touch-findings.ts`: provides `classifyTouchProbes` and `gatedFindings`, used by the scan test.
- `tests/support/e2e/touch.ts`: provides `collectTouchProbes(win)`, which gathers probes from the page.
- `tests/support/e2e/apply-viewport.ts`: provides `applyViewport(name)`, which sets the viewport and touch emulation (`desktop`, `phone`, `phone-small`, `tablet`).
- The spec also uses the custom commands `.tap()` and `.shouldBeTappable()`, which are defined outside the files listed here.

## Notes
- Touch describes deliberately come after the desktop one. In live Chromium, a test following a touch test in the same spec loses its mouse because the reset falls back to "no pointer".
- Order matters with `applyViewport`. For the phone, it is called before `cy.visit` because `ontouchstart` exists only on a document loaded under emulation. In the menu and tablet-language tests, it is called after the visit.
- The administration menu is tested only at tablet size, since below `sm` the drawer lists the same pages.
- The tooltip check uses rectangles rather than a hit test because tooltip content has `pointer-events: none`.
