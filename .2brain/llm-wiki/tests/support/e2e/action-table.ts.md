---
source: tests/support/e2e/action-table.ts
source_sha256: 3860aafd242a5369b3ad07b59b86a30c8d7268c73dfbff755bd5f0296af7448e
context_sha256: 24d9045afdd2a77ac089c2eb26951c05ad7461e4bd4c08c182fa6935ebc26c7d
generated_at: 2026-12-14T14:25:00.125213+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/action-table.ts

## Purpose
A single Cypress runner for "this control, answered with a failure or an empty list" rows. Each row describes one control with no story arc, so rows live next to their module (`src/modules/<m>/tests/e2e/actions.cy.ts`) and run through this runner. The file is domain-free: callers supply rows, and this file owns the steps and assertions. It is JWT-only, since a stubbed answer never reaches the session layer. With `E2E_DESIGN_CAPTURE=true` the same rows are photographed instead of asserted.

## Key elements
- `ActionKind`: `'form' | 'dialog' | 'row' | 'read' | 'empty' | 'slow'`. It decides what "still there" means after a failure.
- `ActionIntercept`: the stubbed request (`method`, `url` pattern, and the `openapi.yaml` `operation` path against which the status is checked).
- `BodySchema`: any object with `parse(value)`, such as a Zod schema. It validates `emptyBody` before it is served.
- `ActionRow`: one row. Required fields are `name`, `persona` (an `E2ERole`), `route` (a string or a function returning a chainable path), `intercept` and `kind`. Optional fields:
  - Steps: `prepare`, `trigger`.
  - Failure answer: `status` (default 500), `code` (default `INTERNAL_SERVER_ERROR`), `message`.
  - Failure assertions: `alert`, `control`, `valuesNotCompared`, `dialog`, `listed`.
  - `slow` fields: `field`, `typed`.
  - `empty` fields: `emptyBody`, `emptySchema`, `empty` (selectors for copy, rows, pager and an optional CTA).
- `apiRequest(intercept)`: the intercept matcher. It restricts matching to `resourceType: 'xhr'`, so an API path that is also an app page address is not stubbed into a JSON "page".
- `typedValues()`: reads the values of all `input` and `textarea` elements in document order.
- `visitRoute(row)`: visits the route, whether it is a string or a function.
- `stubFailure(row)`: stubs the request with `rejectEnvelope(status, code, message)` and aliases it `@failure`.
- `passThrough(row, counter)`: registers a counting pass-through aliased `@retry`.
- `expectFailureHandled(row, before)`: asserts that:
  - the alert is visible and contains the message (or the code);
  - the href is unchanged;
  - typed values are unchanged, unless `valuesNotCompared` is set;
  - `dialog` and `listed` still exist;
  - `control` is not disabled.
- `expectRetryWorks(row)`: removes the stub effect via a pass-through and re-triggers. It expects exactly one request, a 2xx status, and the alert gone.
- `runActionFailure(row)`: the runner for `form`, `dialog` and `row` kinds. The sequence is visit, prepare, stub, trigger, wait for `@failure`, assert, then retry.
- `runReadFailure(row)`: stubs first, then visits. It asserts the alert shows and the activity indicator hides within 10 s (`SPINNER_TIMEOUT_MS`). It then lets requests through, reloads, and expects an `h1` with no alert.
- `runEmpty(row)`: throws if `empty` is missing. It parses `emptyBody` against `emptySchema`, serves it as a 200, and asserts the empty copy is visible and the rows and pager are absent. If a CTA is given, it clicks it and checks the pathname.
- `runSlowRead(row)`: requires `field` and holds the page's own read back for `SLOW_READ_MS` (2000 ms). It checks that typing is refused until the record loads and that a later refetch does not replace typed text. The rest of the function is not visible in the provided excerpt.

## Relationships
- Imports `expectDeclaredStatus`, `rejectEnvelope` and `ErrorCode` from `./envelope`, `skipUnlessSessionMode` from `./harness`, and `applyViewport` from `./apply-viewport`. It imports the `E2ERole` type from `../scenario-description`.
- Imports `expandActionRows` and `PlannedActionShot` from `scripts/audit/design-manual/scripts/capture-matrix.ts`. In capture mode, `expandActionRows` decides which shots a row becomes.
- Each module's actions spec supplies `ActionRow`s to this runner: `src/modules/addresses/tests/e2e/actions.cy.ts`, `src/modules/api-keys/tests/e2e/actions.cy.ts`, `src/modules/cart/tests/e2e/actions.cy.ts`, `src/modules/delivery/tests/e2e/actions.cy.ts`, `src/modules/inventory/tests/e2e/actions.cy.ts`, `src/modules/locales/tests/e2e/actions.cy.ts`, `src/modules/notes/tests/e2e/actions.cy.ts`, `src/modules/orders/tests/e2e/actions.cy.ts`, `src/modules/payments/tests/e2e/actions.cy.ts`, `src/modules/products/tests/e2e/actions.cy.ts`, `src/modules/returns/tests/e2e/actions.cy.ts`, `src/modules/stats/tests/e2e/actions.cy.ts`, `src/modules/stock-alerts/tests/e2e/actions.cy.ts` and `src/modules/tasks/tests/e2e/actions.cy.ts`.

## Notes
- The `read` runner stubs before visiting because the page's own load is the failing request. The other failure runners visit and prepare first.
- `apiRequest` is XHR-only on purpose. Without that, a path like `/orders` would also match the app's own page.
- The default failure assertion text is `row.message ?? row.code ?? 'INTERNAL_SERVER_ERROR'`.
- `trigger` is required for `form`, `dialog` and `row` rows. `read`, `empty` and `slow` rows have no control to press.
- `status` must be declared by the contract for `intercept.operation`. The imports suggest this is checked via `expectDeclaredStatus`, but its call site is not visible in the shown portion.
