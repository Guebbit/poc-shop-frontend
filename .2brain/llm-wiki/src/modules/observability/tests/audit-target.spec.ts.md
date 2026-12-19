---
source: src/modules/observability/tests/audit-target.spec.ts
generated_at: 2026-12-19T11:32:11.886432+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/audit-target.spec.ts

## Purpose
Vitest spec for `auditTargetLocation` and `shortTargetId` from `src/modules/observability/audit-target.ts`. It pins down which audit targets link to a detail page: only types with a registered detail route, in a build that actually ships that route. It also pins down how target ids are shortened for display.

## Key elements
- `routerWith(...names)`: test helper that returns a minimal router stub whose `hasRoute(name)` is true only for the given names.
- `describe('auditTargetLocation')`:
  - `beforeEach` calls `registerAuditTargets` with `order`→`OrderTarget`, `user`→`UserTarget`, `product`→`ProductTarget` and `webhook_subscription`→`WebhookTarget`.
  - A parameterized test checks that each registered type resolves to `{ name, params: { id } }` when the router has that route.
  - Four tests expect `toBeUndefined()`:
    - A type with no declared page (`api_key`).
    - A type whose declaration was cleared by `registerAuditTargets({})`.
    - A router without the route.
    - A missing target type, or a missing target id.
- `describe('shortTargetId')`:
  - A 24-character record id gives its last 8 characters (`e46df72f`).
  - A short language tag (`es`) is returned whole.
  - A 64-character digest gives its first 8 characters.

## Relationships
- Tests `auditTargetLocation` and `shortTargetId` from `src/modules/observability/audit-target.ts`.
- Uses `registerAuditTargets` from `@/kernel/record-routes.ts` to set up the type-to-route-name mapping, instead of depending on the owning modules. This module is imported by the spec but is not among the listed graph neighbors.
- `src/modules/shop-tasks/tests/notices.spec.ts` is a graph neighbor, but this file has no visible interaction with it.

## Notes
- The registry is re-registered in `beforeEach`. The "no enabled module declared a page" test overwrites it with `{}` mid-test, and the next `beforeEach` restores it.
- A comment in the spec says the owning modules' own specs prove their declarations. This spec only checks the lookup logic.
- Id shortening is length-dependent in what the tests show. A 24-character id uses the last 8 characters, a 64-character digest uses the first 8, and a 2-character tag is unchanged. The exact rule lives in `audit-target.ts`.
