---
source: src/modules/observability/tests/audit-target.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T11:47:07.926604+00:00
=======
generated_at: 2026-12-19T06:21:28.917051+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/audit-target.spec.ts

## Purpose
<<<<<<< HEAD
Vitest spec for `auditTargetLocation` and `shortTargetId` from `src/modules/observability/audit-target.ts`. It pins down which audit targets link to a detail page (only types that have a registered detail route, in a build that ships that route) and how target ids are shortened for display.

## Key elements
- `routerWith(...names)`: test helper returning a minimal router stub whose `hasRoute(name)` is true only for the given route names.
- `describe('auditTargetLocation')`:
  - `beforeEach` registers a mapping through `registerAuditTargets` (from `src/kernel/record-routes.ts`): `order`→`OrderTarget`, `user`→`UserTarget`, `product`→`ProductTarget`, `webhook_subscription`→`WebhookTarget`.
  - A parameterized test checks that each registered type resolves to `{ name, params: { id } }`.
  - Tests (using `toBeUndefined`) that there is no location when:
    - the type has no page (`api_key`);
    - no module declared a page, simulated by `registerAuditTargets({})`;
    - the router lacks the route;
    - the target type or id is missing.
- `describe('shortTargetId')`:
  - A 24-character record id shows its last 8 characters (`e46df72f`).
  - A short language tag (`es`) is shown whole.
  - A 64-character digest shows its first 8 characters.

## Relationships
- Tests `auditTargetLocation` and `shortTargetId` in `src/modules/observability/audit-target.ts`.
- Uses `registerAuditTargets` from `src/kernel/record-routes.ts` (not a listed graph neighbor) to set the type-to-route mapping. The spec comment says the owning modules' own specs prove those declarations.
- `src/modules/shop-tasks/tests/notices.spec.ts` is a graph neighbor, but this file shows no direct interaction with it.

## Notes
- The registry is re-registered in `beforeEach`. The "no enabled module declared a page" test calls `registerAuditTargets({})` to replace it, and the next test's `beforeEach` restores it.
- The tests don't show whether `registerAuditTargets` replaces or merges the mapping. They only show that `{}` leaves `order` unlinkable.
=======
Vitest spec for `auditTargetLocation` and `shortTargetId` from `src/modules/observability/audit-target.ts`. It pins down which audit targets link to a detail page (types with a registered detail route, in a build that ships that route) and how target IDs are shortened for display.

## Key elements
- **`routerWith(...names)`**: test helper. It returns a fake router whose `hasRoute(name)` is true only for the names given.
- **`describe('auditTargetLocation')`**:
  - `beforeEach` calls `registerAuditTargets` with the mapping `order→OrderTarget`, `user→UserTarget`, `product→ProductTarget` and `webhook_subscription→WebhookTarget`. The comment says the owning modules' own specs prove these declarations.
  - A parameterized test checks that each registered type resolves to `{ name, params: { id } }` when the router has that route.
  - Tests assert `toBeUndefined()` in four cases:
    - a type with no page (`api_key`);
    - a type no enabled module registered (after `registerAuditTargets({})`);
    - a build without the route (empty router);
    - a row with no target, meaning the type or the id is missing.
- **`describe('shortTargetId')`**:
  - A 24-character record id shortens to its last 8 characters (`'6adc83737c230dfde46df72f'` → `'e46df72f'`).
  - A short language tag such as `'es'` is returned whole.
  - A 64-character digest shortens to its first 8 characters.

## Relationships
- Tests `auditTargetLocation` and `shortTargetId` in `src/modules/observability/audit-target.ts`, its only graph neighbor.
- Calls `registerAuditTargets` (imported from `@/kernel/record-routes.ts`) to set up the type-to-route-name mapping. This mapping is global state, so the spec re-registers it before each test.

## Notes
- A target is linkable only if both conditions hold: the type is registered and the router has the route.
- `shortTargetId` has no single rule. The tests show last-8 for a record id, the whole value for a short tag, and first-8 for a 64-character digest. The spec's own comment says this matches how log lines start.
>>>>>>> core
