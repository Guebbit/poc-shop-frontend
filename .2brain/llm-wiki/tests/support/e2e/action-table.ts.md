---
source: tests/support/e2e/action-table.ts
source_sha256: 3860aafd242a5369b3ad07b59b86a30c8d7268c73dfbff755bd5f0296af7448e
context_sha256: 24d9045afdd2a77ac089c2eb26951c05ad7461e4bd4c08c182fa6935ebc26c7d
generated_at: 2026-12-19T12:09:05.287166+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/action-table.ts

## Purpose
A single Cypress runner for "this control, answered with a failure or an empty list" rows. Each module declares rows (one control, no story arc) in its own `src/modules/<m>/tests/e2e/actions.cy.ts`, and this file owns the steps and assertions. It names no domain. It runs under JWT only, because a stubbed answer never reaches the session layer. With `E2E_DESIGN_CAPTURE=true`, the same rows are photographed instead of asserted.

## Key elements
- `ActionKind`: `'form' | 'dialog' | 'row' | 'read' | 'empty' | 'slow'`. It selects the runner and decides what "still there" means after a failure.
- `ActionIntercept`: the stubbed request, as `method`, `url` (a `cy.intercept` pattern) and `operation` (the OpenAPI path, against which the status is checked).
- `BodySchema`: a minimal `{ parse }` interface. A Zod schema fits it, and `emptyBody` is validated against it.
- `ActionRow`: the row definition. Fields:
  - Core: `name`, `persona` (an `E2ERole`), `route` (a string or a function returning a chainable path), `prepare`, `trigger`, `intercept`, `kind`.
  - Failure answer: `status` (default 500), `code` (default `INTERNAL_SERVER_ERROR`), `message`.
  - Selectors: `alert`, `control`, `dialog`, `listed`.
  - `valuesNotCompared`: skips the typed-values comparison.
  - `slow` rows: `field` and `typed`.
  - `empty` rows: `emptyBody`, `emptySchema`, and `empty` (`copy`, `rows`, optional `pager` and `cta`).
- `apiRequest`: the intercept matcher. It restricts matching to `resourceType: 'xhr'`, so a path that is also an app page address isn't stubbed into a JSON "page".
- Internal helpers:
  - `typedValues`: collects the values of all inputs and textareas.
  - `visitRoute`: visits `row.route`, whether it is a string or a function.
  - `stubFailure`: builds the response with `rejectEnvelope` and registers it as `@failure`.
  - `passThrough`: registers a retry intercept that counts requests.
  - `expectFailureHandled`: asserts the alert is visible and shows the message, the URL is unchanged, typed values are preserved, the dialog or row still exists, and the control is enabled.
  - `expectRetryWorks`: removes the stub and triggers again. It expects exactly one 2xx request and the alert gone.
- Runners:
  - `runActionFailure` handles `form`, `dialog` and `row`: visit, prepare, stub, trigger, assert, retry.
  - `runReadFailure` handles `read`. The page's own load fails, the alert shows, the activity indicator hides within 10 s, and a reload with the stub removed renders an `h1`.
  - `runEmpty` handles `empty`. It parses `emptyBody` with `emptySchema`, serves it as a 200, then checks the empty copy is visible and the rows and pager are absent. If a CTA is given, it clicks the CTA and checks the pathname.
  - `runSlowRead` handles `slow`. It holds the page's own record read back (`SLOW_READ_MS` = 2000) and checks that typing is refused until the record arrives and that a refetch doesn't replace typed input. It requires `field`.
- Constants: `ANY_ALERT` (`[role=alert]`), `ACTIVITY_INDICATOR`, `SPINNER_TIMEOUT_MS`, `DEFAULT_STATUS`, `DEFAULT_CODE`.

## Relationships
- Imports `expectDeclaredStatus`, `rejectEnvelope` and `ErrorCode` from `./envelope`, `skipUnlessSessionMode` from `./harness`, and `applyViewport` from `./apply-viewport`. The visible code uses `rejectEnvelope` directly. The other imports are not used in the visible portion.
- Imports the `E2ERole` type from `../scenario-description`.
- Imports `expandActionRows` and `PlannedActionShot` from `scripts/audit/design-manual/scripts/capture-matrix.ts`. In capture mode, `expandActionRows` decides which shots each row becomes.
- Each module's `actions.cy.ts` supplies rows to this runner: `src/modules/addresses/tests/e2e/actions.cy.ts`, `src/modules/api-keys/tests/e2e/actions.cy.ts`, `src/modules/cart/tests/e2e/actions.cy.ts`, `src/modules/delivery/tests/e2e/actions.cy.ts`, `src/modules/inventory/tests/e2e/actions.cy.ts`, `src/modules/locales/tests/e2e/actions.cy.ts`, `src/modules/notes/tests/e2e/actions.cy.ts`, `src/modules/orders/tests/e2e/actions.cy.ts`, `src/modules/payments/tests/e2e/actions.cy.ts`, `src/modules/products/tests/e2e/actions.cy.ts`, `src/modules/returns/tests/e2e/actions.cy.ts`, `src/modules/stats/tests/e2e/actions.cy.ts`, `src/modules/stock-alerts/tests/e2e/actions.cy.ts` and `src/modules/tasks/tests/e2e/actions.cy.ts`.

## Notes
- Rows live next to their module, so deleting a module removes its rows with them.
- `trigger` runs twice: once against the stub and once after it is removed, to prove a retry works. It is required for `form`, `dialog` and `row`, and unused for `read`, `empty` and `slow`.
- `status` must be one that the contract declares for `intercept.operation`.
- `empty` and `slow` rows throw if their required fields (`empty`, `field`) are missing.
- `valuesNotCompared` is for forms whose controls rewrite their own text on blur, such as an autocomplete. It should state what does the rewriting.
- The file header points to a section named "the action table" in the project's live-e2e build docs for further steps.
