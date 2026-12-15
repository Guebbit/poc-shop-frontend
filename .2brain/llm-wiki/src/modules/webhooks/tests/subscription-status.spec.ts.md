---
source: src/modules/webhooks/tests/subscription-status.spec.ts
source_sha256: 56d8d5499a5e5d90291403fdbf8bf3c2ad2942622324b2deefc51379de5d9ba6
context_sha256: 4cb43013c44ba347a5371eb1f48ee5e2132d20c73288ee6a31c134659b13d9e4
generated_at: 2026-12-14T13:17:19.133680+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/subscription-status.spec.ts

## Purpose
Vitest spec for the subscription status helpers in `src/modules/webhooks/domain/subscription-status.ts`. It pins down how a webhook subscription's three states are derived: enabled, paused by hand (`disabledAt` only), and auto-disabled by the server's failure guard (`autoDisabledAt` as well). It also pins down how those states convert to and from a list filter.

## Key elements
- **`describe('subscriptionStatusOf')`**
  - Table test: `{ enabled: true }` gives `'enabled'`.
  - `{ enabled: false }` gives `'paused'`.
  - `{ enabled: false, autoDisabledAt: <timestamp> }` gives `'auto-disabled'`.
  - Separate test: `enabled: true` gives `'enabled'` even when `autoDisabledAt` is set, so `enabled` is the source of truth.
- **`describe('the status filter')`**
  - Round-trip table test of `filterOfStatus` and `statusOfFilter`:
    - `undefined` ↔ `{}`
    - `'enabled'` ↔ `{ enabled: true }`
    - `'paused'` ↔ `{ enabled: false, autoDisabled: false }`
    - `'auto-disabled'` ↔ `{ enabled: false, autoDisabled: true }`
  - `statusOfFilter({ autoDisabled: false })` returns `undefined` ("any"), because that filter selects no single status. The test is described as covering a URL-borne filter.
  - `statusOfFilter({ enabled: false })` returns `'paused'` even when `autoDisabled` is absent. This test also type-checks the result against `SubscriptionStatus | undefined`.

## Relationships
- Imports `filterOfStatus`, `statusOfFilter`, `subscriptionStatusOf` and the `SubscriptionStatus` type from `src/modules/webhooks/domain/subscription-status.ts`. That module is the only code under test.

## Notes
- The header comment names `subscriptionStatusOf` as "the one place" the three states are told apart.
- Tables use `as const`, so the inputs keep literal types and are checked against the helpers' signatures.
