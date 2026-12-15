---
source: src/app/router/anchor.ts
source_sha256: e1f6dcea741e967df57ae7202a8b86bf9f4302332ec3bf5ff87d69f928d80620
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:52:50.674580+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/router/anchor.ts

## Purpose
Provides a helper that waits for the element named by a link's `#fragment` to appear in the DOM. Lazy components (e.g. a slot's item, or a chunk loaded on first visit) render after the route does, so the router's scroll-to-fragment would otherwise find nothing.

## Key elements
- `ANCHOR_WAIT_MS` (`3000`): default wait in milliseconds. Long enough for a lazy chunk on a slow connection, short enough that a fragment naming nothing stops watching the page.
- `waitForAnchor(hash, timeoutMs = ANCHOR_WAIT_MS): Promise<boolean>`: resolves `true` once an element with the matching id exists, or `false` when the timeout runs out. `hash` is a route's `hash` including the leading `#`. A `false` result means the viewport should be left alone.

## Relationships
No graph neighbors. The file has no imports and relies only on the browser globals `document`, `MutationObserver`, and `setTimeout`.

## Notes
- If the element already exists, it resolves `true` immediately without creating an observer.
- Otherwise a `MutationObserver` on `document.body` (`childList` + `subtree`) re-checks on each mutation, instead of polling. On success or timeout it disconnects the observer and clears the timer.
- It uses `getElementById(hash.slice(1))` rather than `querySelector`, because a fragment like `#1abc` is a valid id but an invalid selector. An ESLint `unicorn/prefer-query-selector` disable is in place for this reason.
- The promise never rejects. Failure is reported as `false`.
- An empty hash (`""` or `"#"`) is not special-cased. It looks up the id `""`, which never matches, so the call waits out the full timeout.
