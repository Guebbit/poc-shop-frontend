---
source: tests/unit/app/router/anchor.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:39:36.195800+00:00
=======
generated_at: 2026-12-19T06:34:13.100350+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/router/anchor.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Unit tests for `waitForAnchor` from `src/app/router/anchor.ts`. The function takes a fragment selector (such as `#late`) and resolves `true` once a matching element is in the page, even if a lazy component adds it later. It resolves `false` if the wait runs out first.

## Key elements
- **`addElement(id)`**: test helper. It creates an `<li>` with the given id and appends it to `document.body`.
- **`afterEach` cleanup**: restores real timers (`vi.useRealTimers()`) and empties the body (`document.body.replaceChildren()`).
- **`describe('waitForAnchor')`** has four cases:
  - **Already present**: the element exists before the call, and the promise resolves `true`.
  - **Added later**: the call is made first. A `<ul>` wrapper is then appended and `<li id="late">` is injected into it with `innerHTML`. The promise resolves `true`, so nested late additions are detected.
  - **Timeout**: uses fake timers and `waitForAnchor('#never', 3000)`. An unrelated element (`other`) is added, then the timers advance 3000 ms. The promise resolves `false`.
  - **Invalid selector**: the id `1abc` is not a valid CSS id selector as written, yet `waitForAnchor('#1abc')` still resolves `true`.

## Relationships
This file has no graph neighbors. It imports only `waitForAnchor`, the code under test, through the `@/app/router/anchor.ts` alias. The tests use Vitest and the DOM `document`, and they run in a DOM environment.

## Notes
- The second argument of `waitForAnchor` is the timeout in milliseconds. The tests don't show its default.
- Each test returns its `expect(...).resolves` assertion so Vitest awaits it.
- The timeout test calls `waitForAnchor` before adding the unrelated element and advancing the clock. So the test also checks that adding a non-matching element does not resolve the wait.
>>>>>>> core
