---
tags:
  - 2brain
  - 2brain/arch
  - project/target-repo
type: architecture
component: Runtime_UI_State_Module_Store_Layer
---

```mermaid
graph LR
    Shared_UI_State_Interaction_Composables["Shared UI State & Interaction Composables"]
    Blocking_Error_Stale_Record_Guard_Composables["Blocking-Error & Stale-Record Guard Composables"]
    Module_Domain_Stores_api_keys_webhooks_["Module Domain Stores (api-keys & webhooks)"]
    Shared_UI_State_Interaction_Composables -- "calls" --> Blocking_Error_Stale_Record_Guard_Composables
```

## Details

The runtime state layer the design lint protects: the shared dialog store, the reusable infrastructure composables for blocking errors and stale records, and the per-module Pinia stores (api-keys, webhooks) that own filters and cell-editing state. It is the consumer side of the design system — the code whose class usage, theme tokens, and module boundaries the lint scripts enforce.

### Shared UI State & Interaction Composables
The module-agnostic, reusable state and interaction layer of the design system. It owns the global dialog queue (a Pinia store that serializes confirm/answer/declineAll across the app) and a family of small composables that standardize cross-cutting UI behaviors: filter-choice handling (including deleted-filter options), copy-to-clipboard, hold-while-submitting, leave-guard, list search, and the cell-save / dictionary-cell-editor machinery used by editable tables. These are the primitives every domain view composes, and the primary surface the design lint enforces for consistent class usage and theme tokens.

**Related Classes/Methods**:

- `src.ui.dialog.useDialogStore`:83-123
- `src.ui.composables.use-any-filter-choice.useAnyFilterChoice`:23-30
- `src.ui.composables.use-leave-guard.useLeaveGuard`:50-130
- `src.ui.composables.use-hold-while-submitting.holdWhileSubmitting`:20-32
- `src.ui.composables.use-copy-to-clipboard.useCopyToClipboard`:25-35

**Source Files:**

- `src/modules/locales/composables/use-cell-saves.ts`
  - `src.modules.locales.composables.use-cell-saves.CellSave` (L13-L28) - Interface
  - `src.modules.locales.composables.use-cell-saves.useCellSaves` (L37-L127) - Function
  - `src.modules.locales.composables.use-cell-saves.useCellSaves.onScopeDispose() callback` (L60-L62) - Function
  - `src.modules.locales.composables.use-cell-saves.useCellSaves.save.waiting.set() callback` (L82-L84) - Function
  - `src.modules.locales.composables.use-cell-saves.useCellSaves.save.then() callback` (L94-L99) - Function
  - `src.modules.locales.composables.use-cell-saves.useCellSaves.save.finally() callback` (L101-L106) - Function
- `src/modules/locales/composables/use-dictionary-cell-editor.ts`
  - `src.modules.locales.composables.use-dictionary-cell-editor.useDictionaryCellEditor` (L55-L436) - Function
  - `src.modules.locales.composables.use-dictionary-cell-editor.useDictionaryCellEditor.markSaved` (L153-L158) - Class
  - `src.modules.locales.composables.use-dictionary-cell-editor.useDictionaryCellEditor.markSaved.setTimeout() callback` (L155-L157) - Function
  - `src.modules.locales.composables.use-dictionary-cell-editor.useDictionaryCellEditor.failCell` (L174-L194) - Class
  - `src.modules.locales.composables.use-dictionary-cell-editor.useDictionaryCellEditor.failCell.<function>` (L177-L193) - Function
  - `src.modules.locales.composables.use-dictionary-cell-editor.useDictionaryCellEditor.writeCell` (L210-L227) - Class
  - `src.modules.locales.composables.use-dictionary-cell-editor.useDictionaryCellEditor.writeCell.request.then() callback` (L219-L225) - Function
  - `src.modules.locales.composables.use-dictionary-cell-editor.useDictionaryCellEditor.writeCell.then() callback` (L226-L226) - Function
  - `src.modules.locales.composables.use-dictionary-cell-editor.handleCellBlur` (L243-L259) - Class
  - `src.modules.locales.composables.use-dictionary-cell-editor.useDictionaryCellEditor.handleCellBlur.write` (L255-L255) - Method
  - `src.modules.locales.composables.use-dictionary-cell-editor.useDictionaryCellEditor.handleCellBlur.again` (L256-L256) - Method
  - `src.modules.locales.composables.use-dictionary-cell-editor.handleCellClear` (L274-L329) - Class
  - `src.modules.locales.composables.use-dictionary-cell-editor.handleCellClear.remove.then() callback` (L293-L303) - Function
- `src/ui/composables/use-any-filter-choice.ts`
  - `src.ui.composables.use-any-filter-choice.useAnyFilterChoice` (L23-L30) - Class
  - `src.ui.composables.use-any-filter-choice.useAnyFilterChoice.get` (L28-L28) - Method
  - `src.ui.composables.use-any-filter-choice.useAnyFilterChoice.set` (L29-L29) - Method
- `src/ui/composables/use-copy-to-clipboard.ts`
  - `src.ui.composables.use-copy-to-clipboard.useCopyToClipboard` (L25-L35) - Class
  - `src.ui.composables.use-copy-to-clipboard.useCopyToClipboard.<function>` (L30-L34) - Function
  - `src.ui.composables.use-copy-to-clipboard.useCopyToClipboard.<function>.then() callback` (L31-L34) - Function
- `src/ui/composables/use-deleted-filter-options.ts`
  - `src.ui.composables.use-deleted-filter-options.DeletedFilterOption` (L22-L27) - Interface
  - `src.ui.composables.use-deleted-filter-options.useDeletedFilterOptions` (L34-L42) - Class
  - `src.ui.composables.use-deleted-filter-options.useDeletedFilterOptions.computed() callback` (L37-L41) - Function
  - `src.ui.composables.use-deleted-filter-options.useDeletedFilterChoice` (L52-L61) - Class
  - `src.ui.composables.use-deleted-filter-options.useDeletedFilterChoice.get` (L57-L57) - Method
  - `src.ui.composables.use-deleted-filter-options.useDeletedFilterChoice.set` (L58-L60) - Method
- `src/ui/composables/use-hold-while-submitting.ts`
  - `src.ui.composables.use-hold-while-submitting.holdWhileSubmitting` (L20-L32) - Class
  - `src.ui.composables.use-hold-while-submitting.holdWhileSubmitting.computed() callback` (L25-L31) - Function
- `src/ui/composables/use-leave-guard.ts`
  - `src.ui.composables.use-leave-guard.UseLeaveGuardReturn` (L16-L22) - Interface
  - `src.ui.composables.use-leave-guard.LeaveGuardWords` (L28-L37) - Interface
  - `src.ui.composables.use-leave-guard.useLeaveGuard` (L50-L130) - Class
  - `src.ui.composables.use-leave-guard.watch() callback` (L68-L70) - Function
  - `src.ui.composables.use-leave-guard.useLeaveGuard.onBeforeRouteLeave() callback` (L76-L97) - Function
  - `src.ui.composables.use-leave-guard.useLeaveGuard.onBeforeRouteLeave() callback.then() callback` (L89-L96) - Function
  - `src.ui.composables.use-leave-guard.useLeaveGuard.onBeforeRouteLeave() callback.then() callback.then() callback` (L92-L95) - Function
  - `src.ui.composables.use-leave-guard.useLeaveGuard.watch() callback` (L117-L120) - Function
  - `src.ui.composables.use-leave-guard.useLeaveGuard.onScopeDispose() callback` (L123-L123) - Function
  - `src.ui.composables.use-leave-guard.useLeaveGuard.markSaved` (L126-L128) - Method
- `src/ui/composables/use-list-search.ts`
  - `src.ui.composables.use-list-search.ListSearchOptions` (L12-L29) - Interface
  - `src.ui.composables.use-list-search.ListSearchHandlers` (L34-L39) - Interface
  - `src.ui.composables.use-list-search.useListSearch` (L47-L63) - Class
  - `src.ui.composables.use-list-search.useListSearch.handleSearch` (L50-L54) - Method
  - `src.ui.composables.use-list-search.useListSearch.handleReset` (L55-L62) - Method
- `src/ui/composables/use-list-url-state.ts`
  - `src.ui.composables.use-list-url-state.ListUrlStateOptions` (L49-L66) - Interface
  - `src.ui.composables.use-list-url-state.ListUrlState` (L71-L77) - Interface
  - `src.ui.composables.use-list-url-state.useListUrlState.ownKeys` (L143-L143) - Class
  - `src.ui.composables.use-list-url-state.useListUrlState.ownKeys.map() callback` (L143-L143) - Function
  - `src.ui.composables.use-list-url-state.useListUrlState.hydrate.present` (L151-L151) - Class
  - `src.ui.composables.use-list-url-state.useListUrlState.hydrate.present.ownKeys.some() callback` (L151-L151) - Function
  - `src.ui.composables.use-list-url-state.useListUrlState.sync.foreign` (L190-L192) - Class
  - `src.ui.composables.use-list-url-state.useListUrlState.sync.foreign.filter() callback` (L191-L191) - Function
- `src/ui/composables/use-return-focus.ts`
  - `src.ui.composables.use-return-focus.useReturnFocus` (L17-L68) - Class
  - `src.ui.composables.use-return-focus.useReturnFocus.watch() callback` (L46-L56) - Function
  - `src.ui.composables.use-return-focus.useReturnFocus.watch() callback.nextTick() callback` (L55-L55) - Function
  - `src.ui.composables.use-return-focus.useReturnFocus.onScopeDispose() callback` (L62-L67) - Function
  - `src.ui.composables.use-return-focus.useReturnFocus.onScopeDispose() callback.nextTick() callback` (L66-L66) - Function
- `src/ui/composables/use-row-actions.ts`
  - `src.ui.composables.use-row-actions.RowActionErrorSink` (L18-L27) - Interface
  - `src.ui.composables.use-row-actions.RowActionRequest` (L32-L45) - Interface
  - `src.ui.composables.use-row-actions.ConfirmedRowActionRequest` (L50-L59) - Interface
  - `src.ui.composables.use-row-actions.UseRowActionsReturn` (L64-L74) - Interface
  - `src.ui.composables.use-row-actions.run` (L94-L101) - Class
  - `src.ui.composables.use-row-actions.run.then() callback` (L97-L97) - Function
  - `src.ui.composables.use-row-actions.useRowActions.run.then() callback` (L99-L99) - Function
  - `src.ui.composables.use-row-actions.useRowActions.run.catch() callback` (L100-L100) - Function
  - `src.ui.composables.use-row-actions.runConfirmed` (L109-L114) - Class
  - `src.ui.composables.use-row-actions.useRowActions.runConfirmed.singleFlight() callback` (L110-L113) - Function
  - `src.ui.composables.use-row-actions.useRowActions.runConfirmed.singleFlight() callback.then() callback` (L113-L113) - Function
- `src/ui/composables/use-theme-color-meta.ts`
  - `src.ui.composables.use-theme-color-meta.useThemeColorMeta` (L18-L37) - Class
  - `src.ui.composables.use-theme-color-meta.watch() callback` (L27-L27) - Function
  - `src.ui.composables.use-theme-color-meta.useThemeColorMeta.watch() callback` (L28-L34) - Function
- `src/ui/composables/use-translation-tab-order.ts`
  - `src.ui.composables.use-translation-tab-order.useTranslationTabOrder.computed() callback.tags` (L30-L30) - Class
  - `src.ui.composables.use-translation-tab-order.useTranslationTabOrder.computed() callback.tags.filter() callback` (L32-L32) - Function
- `src/ui/dialog.ts`
  - `src.ui.dialog.DialogRequest` (L17-L51) - Interface
  - `src.ui.dialog.DialogEntry` (L56-L65) - Interface
  - `src.ui.dialog.useDialogStore` (L83-L123) - Class
  - `src.ui.dialog.useDialogStore.defineStore('dialog') callback` (L83-L123) - Function
  - `src.ui.dialog.defineStore('dialog') callback.confirm` (L100-L103) - Class
  - `src.ui.dialog.useDialogStore.defineStore('dialog') callback.confirm.<function>` (L101-L103) - Function
- `src/ui/directives/focusable-scroll.ts`
  - `src.ui.directives.focusable-scroll.vFocusableScroll` (L20-L36) - Class
  - `src.ui.directives.focusable-scroll.vFocusableScroll.mounted` (L22-L29) - Method
  - `src.ui.directives.focusable-scroll.vFocusableScroll.updated` (L31-L35) - Method
- `src/ui/vuetify/icons.ts`
  - `src.ui.vuetify.icons.lucideIconSet` (L122-L138) - Class
  - `src.ui.vuetify.icons.lucideIconSet.component` (L132-L137) - Method

### Blocking-Error & Stale-Record Guard Composables
The reactive guard layer that converts backend failure semantics into bindable UI state. useBlockingError exposes a reactive message/type pair with report/warn/clear actions (reporting also feeds the observability store), and useStaleRecord builds on it to detect 412 precondition-failed responses, flag isStale, and drive a reloadLatest recovery path. useOrderDocuments is a concrete consumer that wires these guards into the orders module's document workflow. This is the explicit error/stale state as a first-class concern pattern the architecture mandates.

**Related Classes/Methods**:

- `src.infrastructure.utils.use-blocking-error.useBlockingError`:58-85
- `src.infrastructure.utils.use-stale-record.useStaleRecord`:48-74
- `src.modules.orders.composables.use-order-documents.useOrderDocuments`:20-192

**Source Files:**

- `src/infrastructure/utils/use-blocking-error.ts`
  - `src.infrastructure.utils.use-blocking-error.UseBlockingErrorReturn` (L18-L49) - Interface
  - `src.infrastructure.utils.use-blocking-error.useBlockingError` (L58-L85) - Class
  - `src.infrastructure.utils.use-blocking-error.useBlockingError.report` (L72-L76) - Method
  - `src.infrastructure.utils.use-blocking-error.useBlockingError.warn` (L77-L80) - Method
  - `src.infrastructure.utils.use-blocking-error.useBlockingError.clear` (L81-L83) - Method
- `src/infrastructure/utils/use-stale-record.ts`
  - `src.infrastructure.utils.use-stale-record.UseStaleRecordReturn` (L17-L39) - Interface
  - `src.infrastructure.utils.use-stale-record.useStaleRecord` (L48-L74) - Class
  - `src.infrastructure.utils.use-stale-record.useStaleRecord.handle` (L59-L64) - Method
  - `src.infrastructure.utils.use-stale-record.useStaleRecord.reloadLatest` (L65-L69) - Method
  - `src.infrastructure.utils.use-stale-record.useStaleRecord.clear` (L70-L72) - Method
- `src/modules/orders/composables/use-order-documents.ts`
  - `src.modules.orders.composables.use-order-documents.useOrderDocuments` (L20-L192) - Class
  - `src.modules.orders.composables.use-order-documents.useOrderDocuments.invoiceAvailable.computed() callback` (L36-L36) - Function
  - `src.modules.orders.composables.use-order-documents.useOrderDocuments.withInvoice` (L62-L75) - Class
  - `src.modules.orders.composables.use-order-documents.useOrderDocuments.withInvoice.then() callback` (L68-L70) - Function
  - `src.modules.orders.composables.use-order-documents.useOrderDocuments.withInvoice.catch() callback` (L71-L71) - Function
  - `src.modules.orders.composables.use-order-documents.useOrderDocuments.withInvoice.finally() callback` (L72-L74) - Function
  - `src.modules.orders.composables.use-order-documents.useOrderDocuments.viewInvoice.withInvoice() callback` (L92-L97) - Function
  - `src.modules.orders.composables.use-order-documents.useOrderDocuments.viewInvoice.withInvoice() callback.tab.addEventListener('load') callback` (L95-L95) - Function
  - `src.modules.orders.composables.use-order-documents.useOrderDocuments.watch() callback` (L147-L154) - Function
  - `src.modules.orders.composables.use-order-documents.useOrderDocuments.downloadCreditNote.then() callback` (L172-L174) - Function
  - `src.modules.orders.composables.use-order-documents.useOrderDocuments.downloadCreditNote.catch() callback` (L175-L175) - Function
  - `src.modules.orders.composables.use-order-documents.useOrderDocuments.downloadCreditNote.finally() callback` (L176-L178) - Function

### Module Domain Stores (api-keys & webhooks)
The per-module Pinia stores that own each bounded context's runtime state — filters, pagination, selection, cell-editing, and CRUD/action state — built on the shared useStructureCrudApi toolkit. useApiKeysStore manages credential mint/revoke and its ApiKeyFilters; useWebhooksStore manages subscriptions (with hand-written secret-rotation actions that scrub plaintext secrets from the cache), deliveries (read + replay), and the event catalogue, each with its own filter objects (SubscriptionFilters, DeliveryFilters). These stores are the consumer-side bridge between the generated client and the views, and the module-boundary surface the lint enforces.

**Related Classes/Methods**:

- `src.modules.webhooks.store.useWebhooksStore`:91-389
- `src.modules.api-keys.store.useApiKeysStore`:33-155

**Source Files:**

- `src/modules/api-keys/store.ts`
  - `src.modules.api-keys.store.ApiKeyFilters` (L26-L28) - Interface
  - `src.modules.api-keys.store.useApiKeysStore` (L33-L155) - Class
  - `src.modules.api-keys.store.useApiKeysStore.defineStore('api-keys') callback` (L33-L155) - Function
  - `src.modules.api-keys.store.defineStore('api-keys') callback.mintCredential` (L93-L111) - Class
  - `src.modules.api-keys.store.useApiKeysStore.defineStore('api-keys') callback.mintCredential.fetchAny() callback` (L94-L110) - Function
  - `src.modules.api-keys.store.useApiKeysStore.defineStore('api-keys') callback.mintCredential.fetchAny() callback.then() callback` (L95-L110) - Function
  - `src.modules.api-keys.store.defineStore('api-keys') callback.revokeCredential` (L125-L136) - Class
  - `src.modules.api-keys.store.useApiKeysStore.defineStore('api-keys') callback.revokeCredential.fetchAny() callback` (L126-L126) - Function
  - `src.modules.api-keys.store.useApiKeysStore.defineStore('api-keys') callback.revokeCredential.then() callback` (L126-L136) - Function
- `src/modules/webhooks/store.ts`
  - `src.modules.webhooks.store.SubscriptionFilters` (L51-L58) - Interface
  - `src.modules.webhooks.store.DeliveryFilters` (L61-L64) - Interface
  - `src.modules.webhooks.store.useWebhooksStore` (L91-L389) - Class
  - `src.modules.webhooks.store.useWebhooksStore.defineStore('webhooks') callback` (L91-L389) - Function
  - `src.modules.webhooks.store.defineStore('webhooks') callback.createSubscription` (L181-L188) - Class
  - `src.modules.webhooks.store.useWebhooksStore.defineStore('webhooks') callback.createSubscription.fetchAnySubscriptions() callback` (L182-L187) - Function
  - `src.modules.webhooks.store.useWebhooksStore.defineStore('webhooks') callback.createSubscription.fetchAnySubscriptions() callback.then() callback` (L183-L187) - Function
  - `src.modules.webhooks.store.defineStore('webhooks') callback.writingSubscription` (L193-L193) - Class
  - `src.modules.webhooks.store.useWebhooksStore.defineStore('webhooks') callback.writingSubscription.computed() callback` (L193-L193) - Function
  - `src.modules.webhooks.store.useWebhooksStore.defineStore('webhooks') callback.createSecret.fetchAnySubscriptions() callback` (L208-L213) - Function
  - `src.modules.webhooks.store.useWebhooksStore.defineStore('webhooks') callback.createSecret.fetchAnySubscriptions() callback.then() callback` (L209-L213) - Function
  - `src.modules.webhooks.store.useWebhooksStore.defineStore('webhooks') callback.removeSecret.fetchAnySubscriptions() callback` (L229-L235) - Function
  - `src.modules.webhooks.store.useWebhooksStore.defineStore('webhooks') callback.removeSecret.fetchAnySubscriptions() callback.then() callback` (L232-L235) - Function
  - `src.modules.webhooks.store.useWebhooksStore.defineStore('webhooks') callback.enableSubscription.fetchAnySubscriptions() callback` (L248-L252) - Function
  - `src.modules.webhooks.store.useWebhooksStore.defineStore('webhooks') callback.enableSubscription.fetchAnySubscriptions() callback.then() callback` (L249-L252) - Function
  - `src.modules.webhooks.store.useWebhooksStore.defineStore('webhooks') callback.disableSubscription.fetchAnySubscriptions() callback` (L263-L267) - Function
  - `src.modules.webhooks.store.useWebhooksStore.defineStore('webhooks') callback.disableSubscription.fetchAnySubscriptions() callback.then() callback` (L264-L267) - Function
  - `src.modules.webhooks.store.defineStore('webhooks') callback.replayDelivery` (L316-L317) - Class
  - `src.modules.webhooks.store.useWebhooksStore.defineStore('webhooks') callback.replayDelivery.updateTargetDelivery() callback` (L317-L317) - Function
  - `src.modules.webhooks.store.defineStore('webhooks') callback.eventCatalog` (L337-L337) - Class
  - `src.modules.webhooks.store.useWebhooksStore.defineStore('webhooks') callback.eventCatalog.computed() callback` (L337-L337) - Function
  - `src.modules.webhooks.store.defineStore('webhooks') callback.fetchEventCatalog` (L342-L342) - Class
  - `src.modules.webhooks.store.useWebhooksStore.defineStore('webhooks') callback.fetchEventCatalog.then() callback` (L342-L342) - Function
