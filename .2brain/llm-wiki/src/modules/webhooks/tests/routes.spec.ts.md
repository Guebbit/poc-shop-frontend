---
source: src/modules/webhooks/tests/routes.spec.ts
source_sha256: ddd3d539c744847793b330b6e6f1c367887088e019dc9a495b37a81754b889a7
context_sha256: 63b28ac1b0105cf19ed412d4619e2762e1aebd4b15a04449b964240674015917
generated_at: 2026-12-14T13:16:33.296312+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/routes.spec.ts

## Purpose
A Vitest spec that pins the `meta.access` and `meta.can` values declared by every route in the webhooks module. It checks the module's raw route records by name. It needs no resolved router, locale prefix, or other app code. Expected values are written out explicitly instead of derived, so a route that silently loses its access metadata (and so looks public) fails the test. It complements the router spec, which checks that enforcement is attached. This spec checks that the declarations exist.

## Key elements
- `byName(name)`: helper that finds a `RouteRecordRaw` in the imported `routes` array by its `name`, or returns `undefined`.
- `it.each` table in `describe('webhooks route access')`: one row per route, giving `[name, access, action, subject]`. Each case asserts that:
  - the route exists;
  - `meta.access` equals the expected value (`'auth'` for all five routes);
  - `meta.can` equals `[action, subject]`.
- Expected routes:

  | Route | Action | Subject |
  |---|---|---|
  | `WebhooksList` | `read` | `WebhookSubscription` |
  | `WebhookCreate` | `create` | `WebhookSubscription` |
  | `WebhookTarget` | `read` | `WebhookSubscription` |
  | `WebhookEdit` | `update` | `WebhookSubscription` |
  | `WebhookDeliveries` | `read` | `WebhookSubscription` |

- Exhaustiveness test, `'declares no route this file does not know about'`: compares the sorted list of route names in `routes` against the sorted list of the five names above. A new route added without an access decision fails the test.

## Relationships
- Imports the default export of `../routes` (`src/modules/webhooks/routes.ts`), an array of `RouteRecordRaw`. This is the only thing under test.
- Uses the `RouteRecordRaw` type from `vue-router`, as a type import only.

## Notes
- Adding or renaming a webhooks route requires updating both the table and the name list in the exhaustiveness test.
- The `action ? [action, subject] : undefined` branch handles a row with no action, which would expect `meta.can` to be `undefined`. Every current row has an action, so that branch is unused.
- Uses `Array.prototype.toSorted`, so it needs a runtime that supports it.
