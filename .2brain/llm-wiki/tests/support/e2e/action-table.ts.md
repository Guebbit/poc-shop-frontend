---
source: tests/support/e2e/action-table.ts
source_sha256: 3860aafd242a5369b3ad07b59b86a30c8d7268c73dfbff755bd5f0296af7448e
<<<<<<< HEAD
context_sha256: 24d9045afdd2a77ac089c2eb26951c05ad7461e4bd4c08c182fa6935ebc26c7d
generated_at: 2026-12-14T14:25:00.125213+00:00
=======
context_sha256: d64c7d00c222287e35dfc0f581c4578a02ddcc0fc0405de0e05c91de104c9073
generated_at: 2026-12-19T06:30:15.311739+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/action-table.ts

## Purpose
<<<<<<< HEAD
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
=======
A single Cypress runner for "this control, answered with a failure or an empty list" rows. Each row describes one control, the request it stubs, and the expected screen outcome. Modules keep their rows next to their code in `src/modules/<m>/tests/e2e/actions.cy.ts` and run them through this runner. The file names no domain: callers supply rows, and this file owns the steps and assertions. It runs under the jwt session mode only, because a stubbed answer never reaches the session layer. It also has a capture mode, enabled with `E2E_DESIGN_CAPTURE=true`, where the same rows are photographed instead of asserted.

## Key elements
- `ActionKind`: `'form' | 'dialog' | 'row' | 'read' | 'empty' | 'slow'`. It decides what "still there" means after a failure.
- `ActionIntercept`: the stubbed request. It has `method`, a `cy.intercept` `url` pattern, and `operation`, the path as `openapi.yaml` spells it. The declared status is checked against `operation`.
- `BodySchema`: a minimal `{ parse }` shape, which a Zod schema satisfies. It validates `emptyBody` before it is served.
- `ActionRow`: one row. Core fields:
  - `name`, `persona` (`E2ERole`), `route` (a string, or a function returning a chainable path), `intercept` and `kind`.
  - Optional hooks: `prepare` and `trigger`. `trigger` is required for `form`, `dialog` and `row`.
  - Optional failure fields: `status` (default 500), `code` (default `INTERNAL_SERVER_ERROR`), `message`, `alert`, `control` and `valuesNotCompared`.
  - Per-kind fields: `dialog` and `listed`; `field` and `typed` for `slow`; `emptyBody`, `emptySchema` and `empty` (`copy`, `rows`, optional `pager`, optional `cta`) for `empty`.
- `apiRequest`: builds the intercept matcher with `resourceType: 'xhr'`. This keeps a path like `/orders` from stubbing the app's own page.
- `typedValues`: collects the values of all inputs and textareas, in document order.
- `visitRoute`: visits `row.route`, whether it is a string or a function.
- `stubFailure`: uses `rejectEnvelope` to stub the failure and aliases it `@failure`.
- `passThrough`: registers a counting pass-through, aliased `@retry`.
- `expectFailureHandled`: asserts the following after a failure:
  - The alert is visible and contains the message (falling back to the code).
  - The URL is unchanged.
  - Typed values are unchanged, unless `valuesNotCompared` is set.
  - The `dialog` and `listed` selectors still exist.
  - The `control` is enabled again.
- `expectRetryWorks`: re-triggers with the stub removed. It expects exactly one request, a 2xx response, and no alert.
- `runActionFailure`: the flow for `form`, `dialog` and `row` rows: visit, prepare, stub, trigger, assert, retry.
- `runReadFailure`: the flow for `read` rows. The page's own load fails, the alert shows, and the activity indicator hides within 10s (`SPINNER_TIMEOUT_MS`). A reload without the stub then renders an `h1` and no alert.
- `runEmpty`: the flow for `empty` rows. It throws if `empty` is missing and parses `emptyBody` against `emptySchema`. It serves a 200 with the empty body, then checks that the copy is visible and the rows and pager are absent. If a CTA is set, it clicks it and checks the pathname.
- `runSlowRead`: the flow for `slow` rows. The page's record read is held back (`SLOW_READ_MS` = 2000). It throws if `field` is missing, and it checks that typing is refused until the record arrives and that a refetch doesn't overwrite typed text. The visible code stops partway through this function.

## Relationships
- `./envelope`: supplies `expectDeclaredStatus`, `rejectEnvelope` and the `ErrorCode` type. `rejectEnvelope` builds the failure response.
- `./harness`: supplies `skipUnlessSessionMode`, which backs the jwt-only restriction.
- `./apply-viewport`: supplies `applyViewport`, imported here for the capture path.
- `../scenario-description`: supplies the `E2ERole` type used by `persona`.
- `scripts/audit/design-manual/scripts/capture-matrix.ts`: supplies `expandActionRows` and `PlannedActionShot`. These decide which shots a row becomes in capture mode.
- `src/modules/api-keys/tests/e2e/actions.cy.ts`, `src/modules/locales/tests/e2e/actions.cy.ts`, `src/modules/notes/tests/e2e/actions.cy.ts`, `src/modules/users/tests/e2e/actions.cy.ts` and `src/modules/webhooks/tests/e2e/actions.cy.ts`: the consumers. They pass their own rows to this runner.
- `scripts/lighthouse/summary.ts`, `tests/support/problem-stub.ts` and `tests/unit/scripts/audit/design-stitch.spec.ts` are graph neighbors. Nothing in the visible portion shows how they interact with this file.

## Notes
- The row kind decides which runner executes it, and some fields apply only to particular kinds. `trigger` is required for `form`, `dialog` and `row`. A `read`, `empty` or `slow` row has no control to press.
- The `xhr` resource-type filter is deliberate. Without it, a stub could replace the app's own page with JSON.
- The retry stub is registered after the failure stub, so it takes precedence. This is what makes "unstub and retry" work.
- The `valuesNotCompared` field is documented as a reason string. It is meant for forms whose controls rewrite their own text on blur, such as an autocomplete.
- Photographing in capture mode is done by `cy.captureDesign()`, as the file's header comment states.
>>>>>>> core
