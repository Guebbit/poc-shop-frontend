---
tags:
  - 2brain
  - 2brain/arch
  - project/target-repo
type: architecture
component: Tour_Catalogue_Kernel_Registry_Collection
---

```mermaid
graph LR
    Payments_Module_Dispute_Hints_Schemas_Store_["Payments Module (Dispute Hints, Schemas, Store)"]
    Kernel_Module_Declaration_Collectors["Kernel Module-Declaration Collectors"]
    Contract_Response_Schema_Map["Contract Response-Schema Map"]
    Payments_Module_Dispute_Hints_Schemas_Store_ -- "Declares tour steps, event targets, and tour definitions into the enabled-module registry for kernel aggregation" --> Kernel_Module_Declaration_Collectors
    Payments_Module_Dispute_Hints_Schemas_Store_ -- "Supplies its backend-module name to filter the generated ROUTES table, producing resolved Zod response-schema entries for the validation interceptor" --> Contract_Response_Schema_Map
    Kernel_Module_Declaration_Collectors -- "No direct communication — both consume the enabled-module registry independently for different concerns" --> Contract_Response_Schema_Map
```

## Details

The kernel/app aggregation layer that collects tour declarations and event targets from all registered modules and organises them into a flat, ordered catalogue of visible steps. collectModuleTours and collectModuleEventTargets iterate the module registry, merge each module's declared tours, and produce the stepsOfTour / visibleSteps arrays consumed by the tour runtime. The group also carries the contract-validation infrastructure (response-schema-map, validate, forms, money, uploads) that the tour steps reference when demonstrating API interactions.

### Payments Module (Dispute Hints, Schemas, Store)
The payments domain module, a bounded context that owns the refund/dispute workflow. disputeHintFor computes the dispute hint for a chargeback row; cancelRefundNoteSchema is the Zod schema for the cancel-refund note field; useOrderRefund and useRowSelect are the composables that drive the refund and row-selection UI; the defineStore('payments') callback exposes cancelRefund, fetchAttention, fetchAwaitingPage, and fetchMethods as the module's public store API. This module is a consumer of the contract-validation lane and a declarer of tour steps and event targets that the kernel collectors merge into the catalogue.

**Related Classes/Methods**:

- `src.modules.payments.schemas.cancelRefundNoteSchema`:20-27
- `src.modules.payments.composables.use-order-refund.useOrderRefund`:35-163
- `src.modules.payments.composables.use-row-select.useRowSelect`:16-33

**Source Files:**

- `src/modules/payments/composables/use-order-refund.ts`
  - `src.modules.payments.composables.use-order-refund.useOrderRefund` (L35-L163) - Class
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.watch() callback` (L60-L62) - Function
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.canRefund.computed() callback` (L70-L70) - Function
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.canRecordLateTransfer.computed() callback` (L75-L75) - Function
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.settleable.computed() callback` (L80-L83) - Function
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.settleable.computed() callback.filter() callback` (L82-L82) - Function
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.refund` (L101-L124) - Method
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.refund.then() callback` (L114-L122) - Function
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.cancelNotice` (L131-L138) - Method
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.settle` (L146-L149) - Method
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.settle.then() callback` (L148-L148) - Function
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.refreshPayment` (L158-L161) - Method
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.refreshPayment.then() callback` (L160-L160) - Function
- `src/modules/payments/composables/use-row-select.ts`
  - `src.modules.payments.composables.use-row-select.useRowSelect` (L16-L33) - Class
  - `src.modules.payments.composables.use-row-select.useRowSelect.watch() callback` (L25-L30) - Function
  - `src.modules.payments.composables.use-row-select.useRowSelect.watch() callback.picked` (L27-L27) - Class
  - `src.modules.payments.composables.use-row-select.useRowSelect.watch() callback.picked.rows.value.find() callback` (L27-L27) - Function
- `src/modules/payments/dispute-hint.ts`
  - `src.modules.payments.dispute-hint.disputeHintFor` (L26-L35) - Class
  - `src.modules.payments.dispute-hint.disputeHintFor.chargebacks` (L31-L31) - Class
  - `src.modules.payments.dispute-hint.disputeHintFor.chargebacks.filter() callback` (L31-L31) - Function
  - `src.modules.payments.dispute-hint.chargebacks.some() callback` (L32-L32) - Function
  - `src.modules.payments.dispute-hint.disputeHintFor.chargebacks.some() callback` (L34-L34) - Function
- `src/modules/payments/schemas.ts`
  - `src.modules.payments.schemas.cancelRefundNoteSchema` (L20-L27) - Class
  - `src.modules.payments.schemas.error` (L23-L23) - Method
  - `src.modules.payments.schemas.cancelRefundNoteSchema.error` (L25-L26) - Method
- `src/modules/payments/store.ts`
  - `src.modules.payments.store.defineStore('payments') callback.fetchMethods` (L106-L112) - Class
  - `src.modules.payments.store.defineStore('payments') callback.rereadAfterFault.then() callback` (L150-L150) - Function
  - `src.modules.payments.store.defineStore('payments') callback.readPayment` (L166-L166) - Class
  - `src.modules.payments.store.defineStore('payments') callback.finishAtProvider` (L229-L245) - Class
  - `src.modules.payments.store.defineStore('payments') callback.settleRefundByHand` (L342-L363) - Class
  - `src.modules.payments.store.defineStore('payments') callback.settleRefundByHand.fetchAny() callback.then() callback` (L348-L348) - Function
  - `src.modules.payments.store.defineStore('payments') callback.cancelRefund` (L378-L400) - Class
  - `src.modules.payments.store.defineStore('payments') callback.cancelRefund.fetchAny() callback.then() callback` (L386-L386) - Function
  - `src.modules.payments.store.defineStore('payments') callback.syncRefunds` (L412-L420) - Class
  - `src.modules.payments.store.defineStore('payments') callback.findOrderIdByReference` (L463-L468) - Class
  - `src.modules.payments.store.defineStore('payments') callback.fetchPaymentsPage` (L514-L524) - Class
  - `src.modules.payments.store.defineStore('payments') callback.fetchAwaitingPage` (L536-L552) - Class
  - `src.modules.payments.store.defineStore('payments') callback.fetchRefundsPage` (L560-L570) - Class
  - `src.modules.payments.store.defineStore('payments') callback.fetchAttention` (L578-L585) - Class

### Kernel Module-Declaration Collectors
The kernel's aggregation primitives that iterate the enabled-module registry and merge each module's declared tours, tour definitions, and event targets into a single flat structure. collectModuleTours flattens every module's tours array into one AppTourStep[]; collectModuleEventTargets and collectModuleTourDefinitions use the shared mergeDeclared helper to build key→value maps while throwing on cross-module key collisions. This is the upstream half of the tour flow, producing the raw, unsorted, unfiltered material that the app-level catalogue then orders and screens.

**Related Classes/Methods**:

- `src.kernel.registry.collectModuleTours`:477-478
- `src.kernel.registry.collectModuleEventTargets`:545-548

**Source Files:**

- `src/app/tours/catalogue.ts`
  - `src.app.tours.catalogue.stepsOfTour` (L110-L116) - Class
  - `src.app.tours.catalogue.stepsOfTour.steps.filter() callback` (L112-L112) - Function
  - `src.app.tours.catalogue.stepsOfTour.toSorted() callback` (L114-L115) - Function
  - `src.app.tours.catalogue.visibleSteps` (L126-L129) - Class
  - `src.app.tours.catalogue.visibleSteps.steps.filter() callback` (L129-L129) - Function
- `src/app/tours/use-tour.ts`
  - `src.app.tours.use-tour.useTour.driveSteps` (L88-L92) - Class
  - `src.app.tours.use-tour.useTour.driveSteps.map() callback` (L89-L92) - Function
  - `src.app.tours.use-tour.useTour.whenAnchored` (L101-L110) - Class
  - `src.app.tours.use-tour.useTour.whenAnchored.<function>` (L102-L110) - Function
- `src/kernel/registry.ts`
  - `src.kernel.registry.collectModuleTours` (L477-L478) - Class
  - `src.kernel.registry.collectModuleTours.appModules.flatMap() callback` (L478-L478) - Function
  - `src.kernel.registry.collectModuleEventTargets` (L545-L548) - Class
  - `src.kernel.registry.collectModuleEventTargets.mergeDeclared('Event target') callback` (L548-L548) - Function

### Contract Response-Schema Map
The contract-validation lane's schema-resolution half. routesForModules filters the generated ROUTES table to rows whose backend x-module is claimed by a given frontend module and resolves each row's schemaName/bodySchemaName keys against the real @api/schemas namespace into concrete zod.ZodType instances. buildCoreRouteSchemas does the same for unclaimed backend modules and session/boot schemas. The result is installed via registerResponseSchemas and read by validate.ts to resolve the schema for a given request.

**Related Classes/Methods**:

- `src.infrastructure.http.response-schema-map.routesForModules`:132-141
- `src.infrastructure.http.response-schema-map.buildCoreRouteSchemas`:154-160

**Source Files:**

- `src/infrastructure/browser-storage.ts`
  - `src.infrastructure.browser-storage.BROWSER_STORAGE_ITEMS` (L94-L96) - Class
  - `src.infrastructure.browser-storage.BROWSER_STORAGE_ITEMS.BROWSER_STORAGE_DATA.map() callback` (L95-L95) - Function
- `src/infrastructure/http/response-schema-map.ts`
  - `src.infrastructure.http.response-schema-map.routesForModules` (L132-L141) - Class
  - `src.infrastructure.http.response-schema-map.routesForModules.ROUTES.filter() callback` (L137-L140) - Function
  - `src.infrastructure.http.response-schema-map.routesForModules.map() callback` (L141-L141) - Function
  - `src.infrastructure.http.response-schema-map.buildCoreRouteSchemas` (L154-L160) - Class
  - `src.infrastructure.http.response-schema-map.buildCoreRouteSchemas.ROUTES.filter() callback` (L156-L159) - Function
  - `src.infrastructure.http.response-schema-map.buildCoreRouteSchemas.map() callback` (L160-L160) - Function
- `src/infrastructure/http/validate.ts`
  - `src.infrastructure.http.validate.formatContractIssues` (L82-L85) - Class
  - `src.infrastructure.http.validate.formatContractIssues.issues.map() callback` (L85-L85) - Function
- `src/infrastructure/utils/forms.ts`
  - `src.infrastructure.utils.forms.shapeObject` (L107-L120) - Class
  - `src.infrastructure.utils.forms.shapeObject.map() callback` (L116-L117) - Function
  - `src.infrastructure.utils.forms.shapeObject.filter() callback` (L119-L119) - Function
  - `src.infrastructure.utils.forms.toRequestBody` (L168-L180) - Class
  - `src.infrastructure.utils.forms.toRequestBody.then() callback` (L174-L179) - Function
- `src/infrastructure/utils/money.ts`
  - `src.infrastructure.utils.money.sumDecimals` (L97-L103) - Class
  - `src.infrastructure.utils.money.sumDecimals.amounts.reduce() callback` (L100-L100) - Function
- `src/infrastructure/utils/uploads.ts`
  - `src.infrastructure.utils.uploads.imageUploadSchema` (L77-L83) - Class
  - `src.infrastructure.utils.uploads.imageUploadSchema.error` (L81-L81) - Method
