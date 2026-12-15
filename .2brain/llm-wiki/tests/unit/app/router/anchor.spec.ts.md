---
source: tests/unit/app/router/anchor.spec.ts
generated_at: 2026-12-14T14:39:36.195800+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/router/anchor.spec.ts

## Purpose
Unit tests for `waitForAnchor` from the `anchor.ts` module under `app/router` (imported as `@/app/router/anchor.ts`). The function takes a fragment selector (such as `#id`) and resolves `true` as soon as the matching element is in the page, including when a lazy component adds it later. It resolves `false` once the wait runs out.

## Key elements
- `addElement(id)`: test helper that creates an `<li>` with the given id and appends it to `document.body`.
- `afterEach` hook: restores real timers (`vi.useRealTimers()`) and empties the body (`document.body.replaceChildren()`) so tests don't leak state.
- Test cases in `describe('waitForAnchor')`:
  - Resolves `true` at once when the element is already in the page.
  - Resolves `true` when the element is added after the call. The test appends a wrapper `<ul>` and sets its `innerHTML` to a nested `<li id="late">`.
  - Resolves `false` when no element has the id before the timeout. The test uses fake timers, passes `3000` as the second argument, adds an unrelated element, then advances time by 3000 ms.
  - Accepts an id that is not a valid CSS selector: `#1abc` still resolves `true`.

## Relationships
No graph neighbors are listed for this file. It imports only the module under test, `@/app/router/anchor.ts`, and checks its behavior through the DOM.

## Notes
- The tests rely on a DOM environment (`document`). The file does not say which one is configured.
- The second argument to `waitForAnchor` is a timeout in milliseconds, inferred from the fake-timer test. The default value is not visible here.
- The test with `#1abc` shows that the function must handle ids that `querySelector` would reject.
