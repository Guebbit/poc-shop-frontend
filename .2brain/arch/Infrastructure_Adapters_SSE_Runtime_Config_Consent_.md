---
tags:
  - 2brain
  - 2brain/arch
  - project/target-repo
type: architecture
component: Infrastructure_Adapters_SSE_Runtime_Config_Consent_
---

```mermaid
graph LR
    Runtime_Config_Consent_State["Runtime Config & Consent State"]
    SSE_Transport_HTTP_Mutator["SSE Transport & HTTP Mutator"]
    Inbox_Store_Router_Anchor["Inbox Store & Router Anchor"]
    Runtime_Config_Consent_State -- "Resolves API base URL and SSE endpoint for transport adapters" --> SSE_Transport_HTTP_Mutator
    Runtime_Config_Consent_State -- "Resolves the API base URL that the inbox store's REST calls target" --> Inbox_Store_Router_Anchor
    SSE_Transport_HTTP_Mutator -- "Delivers validated SSE event frames and REST transport for inbox CRUD" --> Inbox_Store_Router_Anchor
```

## Details

The foundational adapter layer that abstracts external runtime concerns: the SSE client for server-pushed events, the runtime-config reader that resolves API base URLs and feature flags from the deployment environment, and the analytics-consent Pinia store that tracks user opt-in state. These adapters are consumed by every domain module and the router but never import domain code, enforcing the one-way dependency invariant.

### Runtime Config & Consent State
The single reader for all deployment-overridable values (API URL, SSE endpoint, locale, log level, observability endpoints, tour switch) plus the Pinia store that tracks the visitor's analytics-consent choice. runtimeValue() reads window.__APP_CONFIG (injected by the container entrypoint) and falls through to import.meta.env.VITE_*; readApiUrl() is the canonical base-URL accessor shared by the HTTP client and trace propagation. The consent store (useAnalyticsConsentStore) holds the guest cookie choice, the signed-in account override, and exposes effective / effectiveAnswer / promptOpen as the reactive gate that trackers and the backend consult before collecting data.

**Related Classes/Methods**:

- `src.infrastructure.runtime-config.runtimeValue`:46-50
- `src.infrastructure.runtime-config.readApiUrl`:58-60
- `src.infrastructure.analytics-consent.useAnalyticsConsentStore`:87-224
- `src.infrastructure.observability.config.readFaroConfig`:131-163
- `src.infrastructure.observability.config.readUmamiRequireConsent`:93-97

**Source Files:**

- `src/infrastructure/analytics-consent.ts`
  - `src.infrastructure.analytics-consent.useAnalyticsConsentStore` (L87-L224) - Class
  - `src.infrastructure.analytics-consent.useAnalyticsConsentStore.defineStore('analytics-consent') callback` (L87-L224) - Function
  - `src.infrastructure.analytics-consent.useAnalyticsConsentStore.defineStore('analytics-consent') callback.effective.computed() callback` (L103-L106) - Function
  - `src.infrastructure.analytics-consent.useAnalyticsConsentStore.defineStore('analytics-consent') callback.effectiveAnswer.computed() callback` (L112-L113) - Function
  - `src.infrastructure.analytics-consent.useAnalyticsConsentStore.defineStore('analytics-consent') callback.promptOpen.computed() callback` (L134-L134) - Function
- `src/infrastructure/observability/config.ts`
  - `src.infrastructure.observability.config.FaroConfig` (L14-L36) - Interface
  - `src.infrastructure.observability.config.UmamiConfig` (L41-L50) - Interface
  - `src.infrastructure.observability.config.originToRegExp` (L58-L61) - Function
  - `src.infrastructure.observability.config.readUmamiConfig` (L69-L84) - Function
  - `src.infrastructure.observability.config.readUmamiRequireConsent` (L93-L97) - Function
  - `src.infrastructure.observability.config.umamiOriginPattern` (L109-L113) - Function
  - `src.infrastructure.observability.config.propagationTargets` (L121-L123) - Function
  - `src.infrastructure.observability.config.readFaroConfig` (L131-L163) - Function
- `src/infrastructure/observability/store.ts`
  - `src.infrastructure.observability.store.SpanAttribute` (L72-L75) - Interface
  - `src.infrastructure.observability.store.OtlpPayload` (L80-L82) - Interface
  - `src.infrastructure.observability.store.spanAttributes` (L91-L95) - Class
  - `src.infrastructure.observability.store.flatMap() callback` (L93-L93) - Function
  - `src.infrastructure.observability.store.spanAttributes.flatMap() callback` (L95-L95) - Function
  - `src.infrastructure.observability.store.EventPayload` (L139-L142) - Interface
  - `src.infrastructure.observability.store.ApiRejectEnvelope` (L180-L187) - Interface
  - `src.infrastructure.observability.store.describeApiRejectError` (L210-L213) - Class
  - `src.infrastructure.observability.store.describeApiRejectError.filter() callback` (L212-L212) - Function
  - `src.infrastructure.observability.store.useObservabilityStore` (L236-L604) - Class
  - `src.infrastructure.observability.store.useObservabilityStore.defineStore('observability') callback` (L236-L604) - Function
  - `src.infrastructure.observability.store.defineStore('observability') callback.initFaro` (L299-L391) - Class
  - `src.infrastructure.observability.store.useObservabilityStore.defineStore('observability') callback.initFaro.then() callback` (L311-L373) - Function
  - `src.infrastructure.observability.store.useObservabilityStore.defineStore('observability') callback.initFaro.catch() callback` (L374-L388) - Function
  - `src.infrastructure.observability.store.defineStore('observability') callback.setFaroConsent` (L401-L424) - Class
  - `src.infrastructure.observability.store.useObservabilityStore.defineStore('observability') callback.setFaroConsent.then() callback` (L411-L419) - Function
  - `src.infrastructure.observability.store.useObservabilityStore.defineStore('observability') callback.setFaroConsent.catch() callback` (L421-L423) - Function
  - `src.infrastructure.observability.store.useObservabilityStore.defineStore('observability') callback.sendUmamiEvent` (L478-L486) - Class
  - `src.infrastructure.observability.store.useObservabilityStore.defineStore('observability') callback.sendUmamiEvent.catch() callback` (L482-L484) - Function
  - `src.infrastructure.observability.store.normalizeContext` (L612-L614) - Function
  - `src.infrastructure.observability.store.normalizeContext.mapValues() callback` (L613-L613) - Function
- `src/infrastructure/runtime-config.ts`
  - `src.infrastructure.runtime-config.RuntimeConfig` (L14-L35) - Interface
  - `src.infrastructure.runtime-config.runtimeValue` (L46-L50) - Function
  - `src.infrastructure.runtime-config.readApiUrl` (L58-L60) - Function
- `src/infrastructure/utils/forms.ts`
  - `src.infrastructure.utils.forms.filter() callback` (L114-L114) - Function
  - `src.infrastructure.utils.forms.uploadThenClear` (L205-L224) - Class
  - `src.infrastructure.utils.forms.uploadThenClear.clears` (L215-L217) - Class
  - `src.infrastructure.utils.forms.uploadThenClear.clears.entries.filter() callback` (L216-L216) - Function
  - `src.infrastructure.utils.forms.uploadThenClear.then() callback` (L221-L222) - Function
- `src/infrastructure/utils/list-row.ts`
  - `src.infrastructure.utils.list-row.createListStaleTracker.note.changed` (L57-L59) - Class
  - `src.infrastructure.utils.list-row.createListStaleTracker.note.changed.some() callback` (L58-L58) - Function
- `src/infrastructure/utils/logger.ts`
  - `src.infrastructure.utils.logger.LogScopes` (L47-L51) - Interface
  - `src.infrastructure.utils.logger.resolveScopes` (L78-L89) - Class
  - `src.infrastructure.utils.logger.resolveScopes.map() callback` (L86-L86) - Function
- `src/infrastructure/utils/sort.ts`
  - `src.infrastructure.utils.sort.sortFieldsOf` (L100-L102) - Class
  - `src.infrastructure.utils.sort.sortFieldsOf.map() callback` (L101-L101) - Function
- `src/infrastructure/utils/use-link-token.ts`
  - `src.infrastructure.utils.use-link-token.useLinkTokenCleanup` (L44-L49) - Class
  - `src.infrastructure.utils.use-link-token.useLinkTokenCleanup.onMounted() callback` (L45-L48) - Function
- `src/modules/tasks/helpdesk.ts`
  - `src.modules.tasks.helpdesk.readZammadUrl` (L13-L15) - Function
- `src/modules/tasks/schemas.ts`
  - `src.modules.tasks.schemas.cappedText` (L23-L24) - Class
  - `src.modules.tasks.schemas.cappedText.error` (L24-L24) - Method
  - `src.modules.tasks.schemas.email.error` (L32-L32) - Method
  - `src.modules.tasks.schemas.contactSchema.email.error` (L34-L34) - Method
  - `src.modules.tasks.schemas.contactSchema.subject.error` (L37-L37) - Method
  - `src.modules.tasks.schemas.contactSchema.message.error` (L40-L40) - Method

### SSE Transport & HTTP Mutator
The transport adapters that move data between the browser and the backend. createSseClient opens a credential-bearing EventSource, registers one listener per typed event name, JSON-parses each frame, validates it against the AsyncAPI-derived Zod schema (dropping or reporting mismatches per the isReportOnly gate), and auto-reconnects with backoff on a CLOSED source. The HTTP mutator (orvalMutator / send) is the axios adapter injected into the generated OpenAPI client, resolving the base URL from readApiUrl() and attaching the session cookie. use-realtime-observability is the composable that wires the SSE client to the observability pipeline (Faro/Umami) and respects the consent gate.

**Related Classes/Methods**:

- `src.infrastructure.create-sse-client.createSseClient`:128-213
- `src.infrastructure.create-sse-client.SseClientCallbacks`:31-45
- `src.infrastructure.http.index.orvalMutator`:60-76

**Source Files:**

- `src/infrastructure/analytics-consent.ts`
  - `src.infrastructure.analytics-consent.defineStore('analytics-consent') callback.effective` (L103-L106) - Class
  - `src.infrastructure.analytics-consent.defineStore('analytics-consent') callback.effectiveAnswer` (L112-L114) - Class
  - `src.infrastructure.analytics-consent.defineStore('analytics-consent') callback.promptOpen` (L134-L134) - Class
- `src/infrastructure/create-sse-client.ts`
  - `src.infrastructure.create-sse-client.SseClientCallbacks` (L31-L45) - Interface
  - `src.infrastructure.create-sse-client.SseClient` (L50-L52) - Interface
  - `src.infrastructure.create-sse-client.createSseClient` (L128-L213) - Class
  - `src.infrastructure.create-sse-client.createSseClient.open` (L156-L189) - Class
  - `src.infrastructure.create-sse-client.createSseClient.open.source.addEventListener('open') callback` (L165-L168) - Function
  - `src.infrastructure.create-sse-client.createSseClient.open.source.addEventListener('error') callback` (L169-L173) - Function
  - `src.infrastructure.create-sse-client.createSseClient.open.source.addEventListener() callback` (L177-L187) - Function
  - `src.infrastructure.create-sse-client.createSseClient.close` (L207-L211) - Method
- `src/infrastructure/http/index.ts`
  - `src.infrastructure.http.index.send` (L24-L39) - Class
  - `src.infrastructure.http.index.send.then() callback` (L25-L39) - Function
  - `src.infrastructure.http.index.orvalMutator` (L60-L76) - Class
  - `src.infrastructure.http.index.orvalMutator.then() callback` (L74-L74) - Function
- `src/infrastructure/locale-overrides.ts`
  - `src.infrastructure.locale-overrides.mergeRemoteLocales.then() callback.target` (L273-L275) - Class
  - `src.infrastructure.locale-overrides.mergeRemoteLocales.then() callback.target.filter() callback` (L274-L274) - Function
- `src/modules/notifications/composables/use-inbox-lifecycle.ts`
  - `src.modules.notifications.composables.use-inbox-lifecycle.useInboxLifecycle` (L47-L135) - Class
  - `src.modules.notifications.composables.use-inbox-lifecycle.useInboxLifecycle.start` (L99-L111) - Class
  - `src.modules.notifications.composables.use-inbox-lifecycle.useInboxLifecycle.start.onEvent` (L103-L109) - Method
  - `src.modules.notifications.composables.use-inbox-lifecycle.watch() callback` (L120-L120) - Function
  - `src.modules.notifications.composables.use-inbox-lifecycle.useInboxLifecycle.watch() callback` (L130-L130) - Function
- `src/modules/observability/use-realtime-observability.ts`
  - `src.modules.observability.use-realtime-observability.connect` (L71-L114) - Class
  - `src.modules.observability.use-realtime-observability.useRealtimeObservability.connect.onOpen` (L77-L77) - Method
  - `src.modules.observability.use-realtime-observability.useRealtimeObservability.connect.onError` (L78-L81) - Method
  - `src.modules.observability.use-realtime-observability.useRealtimeObservability.connect.onEvent` (L82-L112) - Method

### Inbox Store & Router Anchor
The reactive consumer of the SSE transport: the notifications-inbox Pinia store that maintains the live list of inbox items, read/unread state, and dismissal actions (dismiss, dismissAll, markAllRead, unreadCount, hasWork). It exposes applyRead.live so that an SSE-pushed 'message read' event can be applied without a full refetch. The router anchor (waitForAnchor) is the utility that resolves a DOM anchor element after a route transition completes, enabling smooth-scroll-to-section navigation. Together they represent the state-consumption tier: the inbox store turns raw SSE frames into UI-ready reactive state, and the anchor utility bridges router navigation to DOM positioning.

**Related Classes/Methods**:

- `src.modules.notifications.store.InboxMeta`:87-97
- `src.modules.notifications.store.ReadGuard`:59-76

**Source Files:**

- `src/app/router/anchor.ts`
  - `src.app.router.anchor.waitForAnchor.<function>.timer` (L39-L42) - Class
  - `src.app.router.anchor.waitForAnchor.<function>.timer.setTimeout() callback` (L39-L42) - Function
- `src/modules/notifications/store.ts`
  - `src.modules.notifications.store.ReadGuard` (L59-L76) - Interface
  - `src.modules.notifications.store.InboxMeta` (L87-L97) - Interface
  - `src.modules.notifications.store.defineStore('notifications-inbox') callback.items` (L219-L229) - Class
  - `src.modules.notifications.store.defineStore('notifications-inbox') callback.unreadCount` (L234-L234) - Class
  - `src.modules.notifications.store.defineStore('notifications-inbox') callback.hasWork` (L239-L239) - Class
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.applyRead.live` (L286-L286) - Class
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.applyRead.live.rows.map() callback` (L286-L286) - Function
  - `src.modules.notifications.store.defineStore('notifications-inbox') callback.markAllRead` (L409-L418) - Class
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.markAllRead.unread` (L410-L412) - Class
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.markAllRead.unread.items.value.filter() callback` (L411-L411) - Function
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.markAllRead.unread.map() callback` (L411-L411) - Function
  - `src.modules.notifications.store.defineStore('notifications-inbox') callback.dismiss` (L427-L430) - Class
  - `src.modules.notifications.store.defineStore('notifications-inbox') callback.dismissAll` (L440-L451) - Class
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.dismissAll.ids` (L441-L445) - Class
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.dismissAll.ids.inbox.value.filter() callback` (L443-L443) - Function
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.dismissAll.ids.map() callback` (L445-L445) - Function
