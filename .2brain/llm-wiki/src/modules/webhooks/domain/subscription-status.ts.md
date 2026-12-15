---
source: src/modules/webhooks/domain/subscription-status.ts
source_sha256: 96b308f4b074134ce3345e99e8504bfe4094871b5aaabb0d6e23a23792435f97
context_sha256: b50d9445fbd559d25a0137596507404118b6a29919085452787fc19c092ca2c2
generated_at: 2026-12-14T13:13:16.591665+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/domain/subscription-status.ts

## Purpose
Single place where a webhook subscription's three states are distinguished. The server stores `disabledAt` and `autoDisabledAt` (set only when its failure guard disabled the subscription) and derives `enabled`. This file maps those wire fields to three UI states, because "paused by hand" and "switched off after repeated failures" call for different actions from the visitor. It also converts between a status and the server's list filters.

## Key elements
- `SubscriptionStatus` is the type `'enabled' | 'paused' | 'auto-disabled'`.
- `subscriptionStatusOf(subscription)` takes `enabled` and `autoDisabledAt` from a `WebhookSubscription`. It returns `enabled` if enabled. Otherwise it returns `auto-disabled` if `autoDisabledAt` is set, and `paused` if not.
- `SubscriptionStatusFilter` is the interface `{ enabled?: boolean; autoDisabled?: boolean }`, matching the two server filters.
- `filterOfStatus(status)` converts a status to filters:
  - `undefined` gives `{}`.
  - `enabled` gives `{ enabled: true }`.
  - `paused` gives `{ enabled: false, autoDisabled: false }`.
  - `auto-disabled` gives `{ enabled: false, autoDisabled: true }`.
- `statusOfFilter(filter)` is the inverse of `filterOfStatus`, used for filters that arrive from the URL. It returns `undefined` when the filters don't select exactly one status.

## Relationships
- Imports the `WebhookSubscription` type from `@types`.
- `SubscriptionStatusChip.vue`, `WebhookTarget.vue` and `WebhooksList.vue` are in the same module and are its neighbors in the dependency graph. This file's contents suggest they use the status and filter helpers for display and list filtering, but the file itself doesn't show how.
- `index.ts` is a graph neighbor of this file.
- `subscription-status.spec.ts` is the test file for these helpers.

## Notes
- `statusOfFilter` checks in order: `enabled === true`, then `autoDisabled === true`, then `enabled === false`. As a result, `{ autoDisabled: true }` alone maps to `auto-disabled`. `{ enabled: false }` alone maps to `paused`, even if `autoDisabled` is unset. `{}` maps to `undefined`.
- Contradictory filters such as `{ enabled: true, autoDisabled: true }` resolve to `enabled`.
- All functions are pure.
