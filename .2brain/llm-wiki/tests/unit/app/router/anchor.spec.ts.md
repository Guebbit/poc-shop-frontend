---
source: tests/unit/app/router/anchor.spec.ts
generated_at: 2026-12-19T12:15:31.732557+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/router/anchor.spec.ts

## Purpose
Unit tests for `waitForAnchor`, which the spec imports through the `@/app/router/anchor.ts` alias. The function takes a fragment selector (e.g. `#late`) and resolves `true` once a matching element is in the page, including one a lazy component adds later. It resolves `false` if the wait runs out first.

## Key elements
- `addElement(id)`: test helper that appends an `<li>` with the given id to `document.body`.
- `afterEach` hook: restores real timers (`vi.useRealTimers()`) and clears `document.body` with `replaceChildren()`, so tests don't leak state.
- `describe('waitForAnchor')` has four cases:
  - **Already present:** an element already in the page resolves `true`.
  - **Added later:** the promise is created first. A `<ul>` wrapper is then appended and its `innerHTML` set to `<li id="late">`. This checks that nested, late-added elements are detected and the promise resolves `true`.
  - **Timeout:** with fake timers, `waitForAnchor('#never', 3000)` is called. An unrelated element is added and the clock advances 3000 ms. The promise resolves `false`. The second argument is the timeout in milliseconds.
  - **Invalid selector id:** `#1abc` is not a valid CSS selector, but the function still resolves `true` for an element with id `1abc`.

## Relationships
The graph lists no neighbors for this file. Its only import is `waitForAnchor`, the function under test, from the `@/app/router/anchor.ts` alias. The tests use Vitest and the DOM environment's `document`.

## Notes
- The "added later" and "timeout" tests call `waitForAnchor` before changing the DOM, so they exercise the waiting path and not the immediate-hit path.
- The timeout test uses fake timers, so it doesn't actually wait 3 seconds.
- The `#1abc` case shows the implementation can't pass the fragment straight to `querySelector`, which would throw on that selector. It must handle ids that are not valid selectors.
