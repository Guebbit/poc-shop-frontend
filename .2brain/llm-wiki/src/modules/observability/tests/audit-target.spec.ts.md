---
source: src/modules/observability/tests/audit-target.spec.ts
generated_at: 2026-12-14T11:47:07.926604+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/audit-target.spec.ts

## Purpose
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
