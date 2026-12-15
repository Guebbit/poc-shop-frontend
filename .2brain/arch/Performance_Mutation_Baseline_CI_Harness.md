---
tags:
  - 2brain
  - 2brain/arch
  - project/target-repo
type: architecture
component: Performance_Mutation_Baseline_CI_Harness
---

```mermaid
graph LR
    Baseline_Gate_Banding_Arithmetic["Baseline Gate & Banding Arithmetic"]
    Audit_Output_Normalization_Shared_Utilities["Audit Output Normalization & Shared Utilities"]
    Baseline_Capture_Report_Ingestion["Baseline Capture & Report Ingestion"]
    Baseline_Gate_Banding_Arithmetic -- "calls" --> Audit_Output_Normalization_Shared_Utilities
    Baseline_Gate_Banding_Arithmetic -- "Provides shared browser-safe banding arithmetic consumed by the design-capture stitcher" --> Baseline_Capture_Report_Ingestion
    Baseline_Capture_Report_Ingestion -- "Spawns gate subprocess to re-derive baseline from pulled report" --> Baseline_Gate_Banding_Arithmetic
```

## Details

The CI harness that ratchets quality baselines over time. It evaluates Lighthouse performance (banding, baseline capture, ratchet comparison) and mutation-testing coverage (baseline check, report pull), turning each run into a pass/fail gate against a stored baseline. It is the report-producing half of the pipeline that consumes the audit outputs and compares them to committed baselines.

### Baseline Gate & Banding Arithmetic
The pass/fail gate half of the harness. It reads the last mutation run's report, compares each file's score against the committed mutation-baseline.json, and emits a verdict (held / improved / regressed / new / removed) with the exit code that gates CI. It also carries the pure, browser-safe banding arithmetic (stepsFor, classifyFixed, bandsOf) that both the capture and the stitcher share to decide where to scroll and which fixed chrome to cut. This is the decision point that turns a measured run into a gate.

**Related Classes/Methods**:

- `src.infrastructure.utils.list-row.createListStaleTracker`:40-69

**Source Files:**

- `scripts/audit/design-manual/scripts/bands.ts`
  - `scripts.audit.design-manual.scripts.bands.FixedBox` (L43-L52) - Interface
- `scripts/mutation/check-baseline.ts`
  - `scripts.mutation.check-baseline.map() callback` (L88-L88) - Function
  - `scripts.mutation.check-baseline.counts.held.comparisons.filter() callback` (L100-L100) - Function
  - `scripts.mutation.check-baseline.counts.improved.comparisons.filter() callback` (L101-L101) - Function
  - `scripts.mutation.check-baseline.counts.added.comparisons.filter() callback` (L102-L102) - Function
  - `scripts.mutation.check-baseline.counts.removed.comparisons.filter() callback` (L103-L103) - Function
  - `scripts.mutation.check-baseline.comparisons.filter() callback` (L126-L126) - Function
- `src/infrastructure/utils/list-row.ts`
  - `src.infrastructure.utils.list-row.createListStaleTracker` (L40-L69) - Class
  - `src.infrastructure.utils.list-row.createListStaleTracker.note` (L52-L62) - Method
  - `src.infrastructure.utils.list-row.createListStaleTracker.take` (L67-L67) - Method
- `src/modules/orders/store.ts`
  - `src.modules.orders.store.withOmittedUnset` (L135-L136) - Class
  - `src.modules.orders.store.withOmittedUnset.items.map() callback` (L136-L136) - Function
  - `src.modules.orders.store.useOrdersStore` (L226-L554) - Class
  - `src.modules.orders.store.useOrdersStore.defineStore('orders') callback` (L226-L554) - Function
  - `src.modules.orders.store.defineStore('orders') callback.fetchOrder` (L341-L344) - Class
  - `src.modules.orders.store.useOrdersStore.defineStore('orders') callback.fetchOrder.then() callback` (L342-L343) - Function
  - `src.modules.orders.store.useOrdersStore.defineStore('orders') callback.watchOrder.watchOneOrder() callback` (L354-L363) - Function
  - `src.modules.orders.store.useOrdersStore.defineStore('orders') callback.watchOrder.watchOneOrder() callback.catch() callback` (L361-L361) - Function
  - `src.modules.orders.store.useOrdersStore.defineStore('orders') callback.hardDeleteOrder.deleteTarget() callback` (L376-L376) - Function
  - `src.modules.orders.store.useOrdersStore.defineStore('orders') callback.restoreOrder.updateTarget() callback` (L386-L386) - Function
  - `src.modules.orders.store.useOrdersStore.defineStore('orders') callback.cancelOrder.updateTarget() callback` (L405-L408) - Function
  - `src.modules.orders.store.useOrdersStore.defineStore('orders') callback.cancelOrder.updateTarget() callback.then() callback` (L407-L407) - Function
  - `src.modules.orders.store.useOrdersStore.defineStore('orders') callback.overrideStatus.updateTarget() callback` (L426-L426) - Function
  - `src.modules.orders.store.useOrdersStore.defineStore('orders') callback.correctShippingAddress.updateTarget() callback` (L438-L438) - Function
  - `src.modules.orders.store.useOrdersStore.defineStore('orders') callback.correctBillingAddress.updateTarget() callback` (L452-L452) - Function
  - `src.modules.orders.store.useOrdersStore.defineStore('orders') callback.correctBillingAddress.then() callback` (L453-L463) - Function
  - `src.modules.orders.store.useOrdersStore.defineStore('orders') callback.correctBillingAddress.then() callback.setTimeout() callback` (L459-L461) - Function
  - `src.modules.orders.store.useOrdersStore.defineStore('orders') callback.createOrder.sendKeyed() callback` (L475-L476) - Function
  - `src.modules.orders.store.useOrdersStore.defineStore('orders') callback.createOrder.then() callback` (L477-L480) - Function
  - `src.modules.orders.store.useOrdersStore.defineStore('orders') callback.fetchInvoice.fetchAny() callback` (L502-L502) - Function
  - `src.modules.orders.store.useOrdersStore.defineStore('orders') callback.fetchCreditNote.fetchAny() callback` (L513-L514) - Function
- `src/modules/users/store.ts`
  - `src.modules.users.store.asRecords` (L97-L98) - Class
  - `src.modules.users.store.asRecords.items.map() callback` (L98-L98) - Function
  - `src.modules.users.store.useUsersStore` (L107-L413) - Class
  - `src.modules.users.store.useUsersStore.defineStore('users') callback` (L107-L413) - Function
  - `src.modules.users.store.defineStore('users') callback.hardDeleteUser` (L249-L250) - Class
  - `src.modules.users.store.useUsersStore.defineStore('users') callback.hardDeleteUser.deleteTarget() callback` (L250-L250) - Function
  - `src.modules.users.store.defineStore('users') callback.restoreUser` (L259-L265) - Class
  - `src.modules.users.store.useUsersStore.defineStore('users') callback.restoreUser.fetchAny() callback` (L260-L264) - Function
  - `src.modules.users.store.useUsersStore.defineStore('users') callback.restoreUser.fetchAny() callback.then() callback` (L261-L264) - Function
  - `src.modules.users.store.defineStore('users') callback.activateUser` (L274-L280) - Class
  - `src.modules.users.store.useUsersStore.defineStore('users') callback.activateUser.fetchAny() callback` (L275-L279) - Function
  - `src.modules.users.store.useUsersStore.defineStore('users') callback.activateUser.fetchAny() callback.then() callback` (L276-L279) - Function
  - `src.modules.users.store.defineStore('users') callback.deactivateUser` (L289-L295) - Class
  - `src.modules.users.store.useUsersStore.defineStore('users') callback.deactivateUser.fetchAny() callback` (L290-L294) - Function
  - `src.modules.users.store.useUsersStore.defineStore('users') callback.deactivateUser.fetchAny() callback.then() callback` (L291-L294) - Function
  - `src.modules.users.store.defineStore('users') callback.assignRole` (L306-L312) - Class
  - `src.modules.users.store.useUsersStore.defineStore('users') callback.assignRole.fetchAny() callback` (L307-L311) - Function
  - `src.modules.users.store.useUsersStore.defineStore('users') callback.assignRole.fetchAny() callback.then() callback` (L308-L311) - Function
  - `src.modules.users.store.defineStore('users') callback.revokeRole` (L321-L327) - Class
  - `src.modules.users.store.useUsersStore.defineStore('users') callback.revokeRole.fetchAny() callback` (L322-L326) - Function
  - `src.modules.users.store.useUsersStore.defineStore('users') callback.revokeRole.fetchAny() callback.then() callback` (L323-L326) - Function
  - `src.modules.users.store.defineStore('users') callback.applyAccessChange` (L338-L350) - Class
  - `src.modules.users.store.useUsersStore.defineStore('users') callback.applyAccessChange.then() callback` (L347-L350) - Function
  - `src.modules.users.store.defineStore('users') callback.fetchUser` (L360-L363) - Class
  - `src.modules.users.store.useUsersStore.defineStore('users') callback.fetchUser.then() callback` (L361-L362) - Function
  - `src.modules.users.store.defineStore('users') callback.watchUser` (L372-L381) - Class
  - `src.modules.users.store.useUsersStore.defineStore('users') callback.watchUser.watchOneUser() callback` (L373-L381) - Function
  - `src.modules.users.store.useUsersStore.defineStore('users') callback.watchUser.watchOneUser() callback.catch() callback` (L379-L379) - Function

### Audit Output Normalization & Shared Utilities
The normalization layer that turns heterogeneous audit outputs into comparable records before they reach the gate. It provides the shared infrastructure utilities the harness's report consumers rely on — extracting the first actionable API error message and stripping nulls from form/record payloads — alongside the product-domain record model (product lines, release-date impact) that the audit outputs describe. It is the data-shaping foundation that makes the raw run outputs comparable against a baseline.

**Related Classes/Methods**:

- `src.infrastructure.utils.errors.firstApiMessage`:28-38
- `src.infrastructure.utils.forms.omitNulls`:235-241
- `src.modules.products.store.useProductsStore`:166-575
- `src.modules.products.composables.use-product-lines.useProductLines`:95-161

**Source Files:**

- `src/infrastructure/utils/errors.ts`
  - `src.infrastructure.utils.errors.firstApiMessage` (L28-L38) - Class
  - `src.infrastructure.utils.errors.firstApiMessage.find() callback` (L36-L36) - Function
- `src/infrastructure/utils/forms.ts`
  - `src.infrastructure.utils.forms.omitNulls` (L235-L241) - Class
  - `src.infrastructure.utils.forms.omitNulls.keys.filter() callback` (L240-L240) - Function
  - `src.infrastructure.utils.forms.omitNulls.map() callback` (L240-L240) - Function
- `src/modules/products/composables/use-product-lines.ts`
  - `src.modules.products.composables.use-product-lines.LineStock` (L19-L28) - Interface
  - `src.modules.products.composables.use-product-lines.ProductLines` (L33-L88) - Interface
  - `src.modules.products.composables.use-product-lines.useProductLines` (L95-L161) - Class
  - `src.modules.products.composables.use-product-lines.useProductLines.loadProducts` (L117-L118) - Method
  - `src.modules.products.composables.use-product-lines.useProductLines.titleOf` (L120-L121) - Method
  - `src.modules.products.composables.use-product-lines.useProductLines.lineLabel` (L123-L158) - Method
- `src/modules/products/composables/use-release-date-confirm.ts`
  - `src.modules.products.composables.use-release-date-confirm.ReleaseDateImpact` (L20-L25) - Interface
  - `src.modules.products.composables.use-release-date-confirm.useReleaseDateConfirm.confirmReleaseDateMove.then() callback` (L75-L84) - Function
  - `src.modules.products.composables.use-release-date-confirm.useReleaseDateConfirm.confirmReleaseDateMove.catch() callback` (L90-L90) - Function
- `src/modules/products/store.ts`
  - `src.modules.products.store.idBatches` (L144-L147) - Class
  - `src.modules.products.store.idBatches.Array.from() callback` (L145-L146) - Function
  - `src.modules.products.store.searchBatch` (L155-L158) - Class
  - `src.modules.products.store.searchBatch.then() callback` (L157-L157) - Function
  - `src.modules.products.store.useProductsStore` (L166-L575) - Class
  - `src.modules.products.store.useProductsStore.defineStore('products') callback` (L166-L575) - Function
  - `src.modules.products.store.defineStore('products') callback.hardDeleteProduct` (L387-L388) - Class
  - `src.modules.products.store.useProductsStore.defineStore('products') callback.hardDeleteProduct.deleteTarget() callback` (L388-L388) - Function
  - `src.modules.products.store.defineStore('products') callback.restoreProduct` (L397-L403) - Class
  - `src.modules.products.store.useProductsStore.defineStore('products') callback.restoreProduct.fetchAny() callback` (L398-L402) - Function
  - `src.modules.products.store.useProductsStore.defineStore('products') callback.restoreProduct.fetchAny() callback.then() callback` (L399-L402) - Function
  - `src.modules.products.store.useProductsStore.defineStore('products') callback.fetchProductForEdit.fetchAny() callback` (L417-L417) - Function
  - `src.modules.products.store.defineStore('products') callback.loadingProductForEdit` (L425-L425) - Class
  - `src.modules.products.store.useProductsStore.defineStore('products') callback.loadingProductForEdit.computed() callback` (L425-L425) - Function
  - `src.modules.products.store.defineStore('products') callback.fetchProductsByIds` (L441-L471) - Class
  - `src.modules.products.store.useProductsStore.defineStore('products') callback.fetchProductsByIds.fetchMultiple() callback` (L449-L457) - Function
  - `src.modules.products.store.useProductsStore.defineStore('products') callback.fetchProductsByIds.fetchMultiple() callback.map() callback` (L450-L450) - Function
  - `src.modules.products.store.useProductsStore.defineStore('products') callback.fetchProductsByIds.fetchMultiple() callback.then() callback` (L451-L456) - Function
  - `src.modules.products.store.useProductsStore.defineStore('products') callback.fetchProductsByIds.then() callback` (L460-L470) - Function
  - `src.modules.products.store.defineStore('products') callback.loadingTranslationLocales` (L488-L488) - Class
  - `src.modules.products.store.useProductsStore.defineStore('products') callback.loadingTranslationLocales.computed() callback` (L488-L488) - Function
  - `src.modules.products.store.defineStore('products') callback.fetchTranslationLocales` (L505-L516) - Class
  - `src.modules.products.store.useProductsStore.defineStore('products') callback.fetchTranslationLocales.fetchAny() callback` (L506-L506) - Function
  - `src.modules.products.store.useProductsStore.defineStore('products') callback.fetchTranslationLocales.then() callback` (L507-L511) - Function
  - `src.modules.products.store.useProductsStore.defineStore('products') callback.fetchTranslationLocales.catch() callback` (L512-L516) - Function
  - `src.modules.products.store.defineStore('products') callback.fetchFacets` (L533-L539) - Class
  - `src.modules.products.store.useProductsStore.defineStore('products') callback.fetchFacets.fetchAny() callback` (L534-L538) - Function
  - `src.modules.products.store.useProductsStore.defineStore('products') callback.fetchFacets.fetchAny() callback.then() callback` (L535-L538) - Function

### Baseline Capture & Report Ingestion
The report-producing, ingest half of the harness. It captures and normalizes each run's artifacts: the Lighthouse timing baseline and its ratchet (recording improvements and new cases, dropping undeclared ones, never auto-lowering), the mutation report pull that brings the nightly's mutation.json/index.html home and re-derives the baseline from it so the two can never disagree, and the design-capture manifest/stitch that assembles the stitched page into model-sized tiles. This is the upstream source of the numbers the gate in Sub-component 1 compares against.

**Related Classes/Methods**:

- `scripts.lighthouse.baseline.LighthouseBaseline`:45-52
- `scripts.lighthouse.baseline.RatchetResult`:58-67
- `scripts.audit.design-manual.scripts.manifest.DesignCaptureManifest`:114-131

**Source Files:**

- `scripts/audit/design-manual/scripts/manifest.ts`
  - `scripts.audit.design-manual.scripts.manifest.InputFact` (L24-L35) - Interface
  - `scripts.audit.design-manual.scripts.manifest.PageGeometry` (L40-L53) - Interface
  - `scripts.audit.design-manual.scripts.manifest.DesignTile` (L58-L69) - Interface
  - `scripts.audit.design-manual.scripts.manifest.DesignShot` (L74-L109) - Interface
  - `scripts.audit.design-manual.scripts.manifest.DesignCaptureManifest` (L114-L131) - Interface
  - `scripts.audit.design-manual.scripts.manifest.mergeManifests.shots.parts.flatMap() callback` (L147-L147) - Function
  - `scripts.audit.design-manual.scripts.manifest.mergeManifests.viewports.parts.flatMap() callback` (L155-L155) - Function
  - `scripts.audit.design-manual.scripts.manifest.mergeManifests.chromeSources.parts.flatMap() callback` (L156-L156) - Function
- `scripts/audit/design-manual/scripts/stitch.ts`
  - `scripts.audit.design-manual.scripts.stitch.Segment` (L35-L40) - Interface
  - `scripts.audit.design-manual.scripts.stitch.StitchInput` (L45-L54) - Interface
  - `scripts.audit.design-manual.scripts.stitch.Tile` (L59-L64) - Interface
- `scripts/lighthouse/baseline.ts`
  - `scripts.lighthouse.baseline.CaseMetrics` (L19-L32) - Interface
  - `scripts.lighthouse.baseline.BaselineEnvironment` (L35-L42) - Interface
  - `scripts.lighthouse.baseline.LighthouseBaseline` (L45-L52) - Interface
  - `scripts.lighthouse.baseline.RatchetResult` (L58-L67) - Interface
  - `scripts.lighthouse.baseline.dropped` (L111-L111) - Class
  - `scripts.lighthouse.baseline.ratchet.dropped.filter() callback` (L111-L111) - Function
- `scripts/mutation/pull-report.ts`
  - `scripts.mutation.pull-report.files.map() callback` (L38-L41) - Function
  - `scripts.mutation.pull-report.then() callback` (L45-L50) - Function
  - `scripts.mutation.pull-report.catch() callback` (L51-L54) - Function
- `src/modules/api-keys/schemas.ts`
  - `src.modules.api-keys.schemas.apiKeyNameSchema` (L15-L18) - Class
  - `src.modules.api-keys.schemas.apiKeyNameSchema.error` (L18-L18) - Method
  - `src.modules.api-keys.schemas.apiKeyPermissionsSchema` (L24-L26) - Class
  - `src.modules.api-keys.schemas.apiKeyPermissionsSchema.error` (L26-L26) - Method
  - `src.modules.api-keys.schemas.apiKeyExpiresAtSchema` (L34-L39) - Class
  - `src.modules.api-keys.schemas.error` (L35-L35) - Method
  - `src.modules.api-keys.schemas.apiKeyExpiresAtSchema.refine() callback` (L37-L37) - Function
  - `src.modules.api-keys.schemas.apiKeyExpiresAtSchema.error` (L38-L38) - Method
