---
tags:
  - 2brain
  - 2brain/arch
  - project/target-repo
type: architecture
component: Tour_Runtime_Seen_State_Persistence
---

```mermaid
graph LR
    Browser_Storage_Inventory_Persistence_Foundation["Browser Storage Inventory & Persistence Foundation"]
    Tour_Execution_Runtime["Tour Execution Runtime"]
    Tour_Seen_State_Definition_Catalogue["Tour Seen-State & Definition Catalogue"]
    Tour_Execution_Runtime -- "drives tour execution against the seen-state gate and step catalogue" --> Tour_Seen_State_Definition_Catalogue
    Tour_Seen_State_Definition_Catalogue -- "persists the seen-state record under the shared storage-key registry and lifetime constant" --> Browser_Storage_Inventory_Persistence_Foundation
```

## Details

The execution and persistence layer. use-tour.startTour drives the step-by-step tour interaction (highlight, next, skip, complete). Before starting, it consults readToursEnabled (runtime config) and tour-seen.readKeys (browser-storage) to decide whether the tour has already been shown. On completion, it writes the tour key back through browserStorageFor so the user never sees the same tour twice. The group also contains collectModuleTourDefinitions and collectModuleAuditTargets — the definition-merging callbacks that feed the catalogue in Group 2 — closing the loop from raw module declarations to executable tour objects.

### Browser Storage Inventory & Persistence Foundation
The shared browser-storage contract that the tour seen-state layer persists through. It defines the single source of truth for every cookie/storage key the app leaves behind (BrowserStorageItem, BROWSER_STORAGE_NAME, BROWSER_STORAGE_ITEMS) and exposes browserStorageFor, which filters the inventory to the items a given deployment can actually hold. This is the persistence substrate that tour-seen.ts reads/writes against (via BROWSER_STORAGE_NAME.toursSeen and SIX_MONTHS_DAYS), and it anchors the storage-key registry so the seen-state record cannot drift from what the browser actually holds.

**Related Classes/Methods**:

- `src.infrastructure.browser-storage.browserStorageFor`:107-111

**Source Files:**

- `src/infrastructure/browser-storage.ts`
  - `src.infrastructure.browser-storage.BrowserStorageItem` (L42-L74) - Interface
  - `src.infrastructure.browser-storage.browserStorageFor` (L107-L111) - Class
  - `src.infrastructure.browser-storage.browserStorageFor.BROWSER_STORAGE_ITEMS.filter() callback` (L111-L111) - Function
- `src/infrastructure/utils/money.ts`
  - `src.infrastructure.utils.money.sumDecimals.scale` (L98-L98) - Class
  - `src.infrastructure.utils.money.sumDecimals.scale.amounts.map() callback` (L98-L98) - Function
- `src/modules/inventory/composables/use-watch-availability.ts`
  - `src.modules.inventory.composables.use-watch-availability.idBatches` (L30-L33) - Class
  - `src.modules.inventory.composables.use-watch-availability.idBatches.Array.from() callback` (L31-L32) - Function
  - `src.modules.inventory.composables.use-watch-availability.fetchAvailability` (L44-L63) - Class
  - `src.modules.inventory.composables.use-watch-availability.fetchAvailability.due` (L49-L52) - Class
  - `src.modules.inventory.composables.use-watch-availability.fetchAvailability.due.filter() callback` (L49-L52) - Function
  - `src.modules.inventory.composables.use-watch-availability.fetchAvailability.map() callback` (L55-L60) - Function
  - `src.modules.inventory.composables.use-watch-availability.fetchAvailability.map() callback.then() callback` (L56-L60) - Function
  - `src.modules.inventory.composables.use-watch-availability.fetchAvailability.then() callback` (L62-L62) - Function
  - `src.modules.inventory.composables.use-watch-availability.useWatchAvailability` (L72-L112) - Class
  - `src.modules.inventory.composables.use-watch-availability.useWatchAvailability.refresh` (L79-L83) - Class
  - `src.modules.inventory.composables.use-watch-availability.useWatchAvailability.refresh.catch() callback` (L80-L82) - Function
  - `src.modules.inventory.composables.use-watch-availability.useWatchAvailability.useResetOnViewerChange() callback` (L91-L94) - Function
  - `src.modules.inventory.composables.use-watch-availability.useWatchAvailability.onScopeDispose() callback` (L108-L111) - Function

### Tour Execution Runtime
The interactive execution path of a tour. useTour.startTour assembles the tour's steps, drops anchors not on screen, translates them, and drives the step-by-step highlight/next/skip/complete interaction through driver.js (loaded lazily so it never joins the boot bundle). It enforces one-tour-at-a-time, polls for anchors to appear (whenAnchored, isAnchorVisible), and records the tour as seen on close. This group also carries the registry collectors that feed the catalogue (collectModuleAuditTargets) and the locale-override merging that supplies translated step text.

**Related Classes/Methods**:

- `src.kernel.registry.collectModuleAuditTargets`:509-510

**Source Files:**

- `src/app/tours/use-tour.ts`
  - `src.app.tours.use-tour.startTour` (L119-L164) - Class
  - `src.app.tours.use-tour.startTour.then() callback` (L128-L133) - Function
  - `src.app.tours.use-tour.useTour.startTour.then() callback.then() callback` (L132-L132) - Function
  - `src.app.tours.use-tour.useTour.startTour.then() callback` (L135-L159) - Function
  - `src.app.tours.use-tour.useTour.startTour.catch() callback` (L160-L163) - Function
- `src/infrastructure/locale-overrides.ts`
  - `src.infrastructure.locale-overrides.mergeRemoteLocales.then() callback.added` (L276-L276) - Class
  - `src.infrastructure.locale-overrides.mergeRemoteLocales.then() callback.added.target.filter() callback` (L276-L276) - Function
- `src/kernel/registry.ts`
  - `src.kernel.registry.collectModuleAuditTargets` (L509-L510) - Class
  - `src.kernel.registry.collectModuleAuditTargets.mergeDeclared('Audit target type') callback` (L510-L510) - Function
- `src/modules/inventory/composables/use-product-picker.ts`
  - `src.modules.inventory.composables.use-product-picker.ProductPickerOption` (L14-L17) - Interface
  - `src.modules.inventory.composables.use-product-picker.useProductPicker` (L37-L104) - Class
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.runSearch` (L50-L60) - Class
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.runSearch.debounce() callback` (L50-L60) - Function
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.runSearch.debounce() callback.then() callback` (L52-L54) - Function
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.runSearch.debounce() callback.catch() callback` (L59-L59) - Function
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.watch() callback` (L66-L66) - Function
  - `src.modules.inventory.composables.use-product-picker.options` (L72-L78) - Class
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.options.computed() callback` (L72-L78) - Function
  - `src.modules.inventory.composables.use-product-picker.pin` (L86-L101) - Class
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.pin.results.value.some() callback` (L87-L87) - Function
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.pin.then() callback` (L93-L95) - Function
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.pin.catch() callback` (L100-L100) - Function
- `src/modules/inventory/composables/use-watch-availability.ts`
  - `src.modules.inventory.composables.use-watch-availability.fetchAvailability.map() callback.then() callback.answered` (L57-L57) - Class
  - `src.modules.inventory.composables.use-watch-availability.fetchAvailability.map() callback.then() callback.answered.items.map() callback` (L57-L57) - Function

### Tour Seen-State & Definition Catalogue
The decision and persistence logic that governs whether a tour runs and how it is remembered. readToursEnabled (src/infrastructure/runtime-config.ts) is the deployment switch; readKeys/hasSeenTour/markTourSeen (src/infrastructure/tour-seen.ts) implement the per-account, versioned, six-month-expiring seen-state record keyed by account:tour:version. collectModuleTourDefinitions (src/kernel/registry.ts) merges each enabled module's tour declarations into the executable catalogue (throwing on duplicate tour ids), closing the loop from raw module declarations to the tour objects the runtime executes.

**Related Classes/Methods**:

- `src.infrastructure.tour-seen.readKeys`:55-62
- `src.infrastructure.runtime-config.readToursEnabled`:69-73
- `src.kernel.registry.collectModuleTourDefinitions`:518-521

**Source Files:**

- `src/app/tours/use-tour.ts`
  - `src.app.tours.use-tour.useTour.startTour.isActive` (L123-L123) - Method
- `src/infrastructure/runtime-config.ts`
  - `src.infrastructure.runtime-config.readToursEnabled` (L69-L73) - Function
- `src/infrastructure/tour-seen.ts`
  - `src.infrastructure.tour-seen.readKeys` (L55-L62) - Class
  - `src.infrastructure.tour-seen.readKeys.filter() callback` (L61-L61) - Function
  - `src.infrastructure.tour-seen.keys` (L82-L82) - Class
  - `src.infrastructure.tour-seen.markTourSeen.keys.filter() callback` (L82-L82) - Function
- `src/infrastructure/utils/money.ts`
  - `src.infrastructure.utils.money.normalizeAmount.mark` (L176-L176) - Class
  - `src.infrastructure.utils.money.normalizeAmount.mark.parts.find() callback` (L176-L176) - Function
- `src/kernel/registry.ts`
  - `src.kernel.registry.collectModuleTourDefinitions` (L518-L521) - Class
  - `src.kernel.registry.collectModuleTourDefinitions.mergeDeclared('Tour') callback` (L521-L521) - Function
- `src/modules/inventory/composables/use-product-picker.ts`
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.options.computed() callback.products` (L73-L76) - Class
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.options.computed() callback.products.results.value.every() callback` (L74-L74) - Function
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.options.computed() callback.products.map() callback` (L77-L77) - Function
- `src/modules/inventory/composables/use-stock-count.ts`
  - `src.modules.inventory.composables.use-stock-count.useStockCount` (L18-L39) - Class
  - `src.modules.inventory.composables.use-stock-count.watch() callback` (L22-L22) - Function
  - `src.modules.inventory.composables.use-stock-count.useStockCount.watch() callback` (L23-L36) - Function
  - `src.modules.inventory.composables.use-stock-count.useStockCount.watch() callback.then() callback` (L28-L30) - Function
  - `src.modules.inventory.composables.use-stock-count.useStockCount.watch() callback.catch() callback` (L31-L34) - Function
- `src/modules/inventory/domain/preorder-rows.ts`
  - `src.modules.inventory.domain.preorder-rows.PreorderRow` (L13-L24) - Interface
  - `src.modules.inventory.domain.preorder-rows.preorderRows` (L33-L60) - Class
  - `src.modules.inventory.domain.preorder-rows.preorderRows.toSorted() callback` (L55-L58) - Function
