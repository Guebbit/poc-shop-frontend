---
source: src/modules/webhooks/views/WebhookTarget.vue
source_sha256: ac120fd1adc85765f7458602c6d8fb94c791b4109f98fb14cf4c00c7df3ae045
context_sha256: 93f40b27dd11db283c0a5d8be60590c7893ea701253fb4f5fc59ebbfe929f847
generated_at: 2026-12-14T13:20:32.185785+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/views/WebhookTarget.vue

## Purpose
Read-only detail page for a single webhook subscription. It loads the record by route `id` and shows its fields, status, secrets and aside summary. It also hosts the actions the record permits: enable/disable, rotate and remove secrets, and delete. The page's own doc comment says every button appears only when the record's `actions` flag says the server would accept it.

## Key elements
- **Component name block**: a plain `<script>` block exporting `name: 'WebhookTargetPage'`. This gives devtools and `<KeepAlive>` a stable name, because `<script setup>` can't declare one.
- **`id` prop**: the optional route subscription id.
- **Store wiring**: the store's actions are destructured from `useWebhooksStore()`. `currentSubscription` and `writingSubscription` come from `storeToRefs`.
- **`watchSubscription(() => id, { staleTime: 0, onError: useMissingRecord() })`**: reloads whenever the id changes. A missing or forbidden record leaves for the Error page. `staleTime: 0` is used because deliveries write the failure streak and auto-disable, so a cached copy would go stale.
- **`historyTo`**: a `useHistoryLink` link to the audit log filtered on this subscription. It is hidden without `read:AuditLog` or on builds with no audit log.
- **Computed display values**:
  - `heroTitle` is the URL, then the id, then the page title.
  - `heroDescription` is the formatted description.
  - `subscriptionStatus` is the localized `webhook-status.*` label from `subscriptionStatusOf`.
  - `retiresAtBySecret` maps a retiring secret's id to its `retiresAt`. A secret absent from the map is the current one.
  - `asideFields` holds the created and updated rows for the aside card.
- **`handleEnable`**: enables the subscription and toasts the result.
- **`handleDisable`**: `singleFlight`, confirms through the dialog store, then disables and toasts.
- **`handleCreateSecret`**: calls `createSecret(id)` and puts `updated.newSecret` into `revealedSecret`, which opens `SecretRevealModal`.
- **`handleRemoveSecret(secretId)`**: `singleFlight`, confirms with the error colour, then removes the secret.
- **`handleDelete`**: `singleFlight`, confirms with the error colour, deletes, toasts, then pushes to the `WebhooksList` route.
- **`useBlockingError` instances**: four separate ones for status, create-secret, remove-secret and delete. Each is rendered in place as an inline alert.
- **Template**:
  - `SecretRevealModal`, which clears `revealedSecret` on `@done`.
  - `ItemDetailLayout` with an `ItemDetailHero` and three `CardMaterialStat` stats (status, consecutive failures, event-type count).
  - A `CardDetail` of `ItemDetailField` entries in a grid.
  - The rest of the template is not shown here.

## Relationships
- **`src/modules/webhooks/store.ts`**: the data and mutation source. It supplies `watchSubscription`, `createSecret`, `removeSecret`, `deleteSubscription`, `enableSubscription`, `disableSubscription`, `currentSubscription` and `writingSubscription`. The newly minted secret stays in this component and never enters the store cache.
- **`src/modules/webhooks/domain/subscription-status.ts`**: `subscriptionStatusOf` maps a subscription to the status key that is translated for the stat.
- **`src/modules/webhooks/components/SubscriptionStatusChip.vue`**: imported by this page.
- **`src/infrastructure/utils/logger.ts`**: listed as a graph neighbor. No use of it appears in the visible part of the file.
- **`src/modules/webhooks/tests/webhook-target-confirm-once.spec.ts`**: tests for the confirm-once behaviour. This likely relates to the `singleFlight`-wrapped confirm handlers.
- **`src/modules/webhooks/tests/webhook-target-history.spec.ts`**: tests for the History link behaviour.

## Notes
- The page carries no secrets. The newly minted secret exists only in the local `revealedSecret` ref until the modal is dismissed.
- Failures on the dedicated controls (rotate, remove, delete, status) show as blocking inline alerts rather than toasts. Successes are toasted.
- All handlers return early when `id` is undefined.
- The router push after deletion deliberately ignores the returned promise. Navigation failures go through `router.onError`.
