---
tags:
  - 2brain
  - 2brain/arch
  - project/target-repo
type: architecture
component: App_Composition_Root_Boot_Sequence
---

```mermaid
graph LR
    Boot_Orchestration_Module_Registry["Boot Orchestration & Module Registry"]
    Locale_Pseudo_Locale_Resolution["Locale & Pseudo-Locale Resolution"]
    Router_Navigation_Concerns["Router & Navigation Concerns"]
    Boot_Orchestration_Module_Registry -- "Sequences locale resolution before app mount" --> Locale_Pseudo_Locale_Resolution
    Boot_Orchestration_Module_Registry -- "Installs the router as a plugin and hands it to viewer-change invalidation" --> Router_Navigation_Concerns
    Locale_Pseudo_Locale_Resolution -- "Guard redirects drive navigation outcomes" --> Router_Navigation_Concerns
```

## Details

The entry-point orchestration that turns a cold page into a mounted, navigable app. It sequences the boot chain (Pinia activation → pseudo-locale registration → remote locale merge → createApp/plugin install → mount), then attaches the router-driven concerns: viewer-query invalidation, stale-deploy detection, the announcer, and error messaging. This is the architectural anchor of the subsystem — everything else is either a data source it reads at boot or a domain store it invalidates on navigation.

### Boot Orchestration & Module Registry
The architectural anchor of the subsystem. It sequences the entire boot chain (Pinia activation → pseudo-locale → remote-locale merge → createApp/plugin install → mount → readiness signalling), wires the cross-cutting extension points (slots, response-schema map, audit/event targets) from the kernel registry, and attaches the post-mount invalidation concern that empties the shared query cache and held ETags whenever the signed-in viewer changes. It is the single place where enabled modules are collected and their contributions (routes, locales, slots, schemas) are aggregated into the app.

**Related Classes/Methods**:

- `src.main.bootstrapApp`:126-249
- `src.app.forget-viewer-queries.forgetQueriesOnViewerChange`:55-107
- `src.infrastructure.locale-overrides.mergeRemoteLocales`:264-282

**Source Files:**

- `src/app/forget-viewer-queries.ts`
  - `src.app.forget-viewer-queries.forgetQueriesOnViewerChange` (L55-L107) - Class
  - `src.app.forget-viewer-queries.watch() callback` (L63-L63) - Function
  - `src.app.forget-viewer-queries.forgetQueriesOnViewerChange.watch() callback` (L89-L104) - Function
  - `src.app.forget-viewer-queries.forgetQueriesOnViewerChange.watch() callback.predicate` (L101-L102) - Method
- `src/infrastructure/http/response-schema-map.ts`
  - `src.infrastructure.http.response-schema-map.loadResponseSchemas` (L212-L223) - Class
  - `src.infrastructure.http.response-schema-map.loadResponseSchemas.moduleResponseSchemaLoaders.map() callback` (L217-L217) - Function
  - `src.infrastructure.http.response-schema-map.loadResponseSchemas.then() callback` (L220-L223) - Function
- `src/infrastructure/locale-overrides.ts`
  - `src.infrastructure.locale-overrides.readRemoteLocales` (L175-L210) - Class
  - `src.infrastructure.locale-overrides.readRemoteLocales.then() callback` (L178-L205) - Function
  - `src.infrastructure.locale-overrides.readRemoteLocales.catch() callback` (L206-L210) - Function
  - `src.infrastructure.locale-overrides.fetchRemoteLocales` (L222-L223) - Class
  - `src.infrastructure.locale-overrides.fetchRemoteLocales.then() callback` (L223-L223) - Function
  - `src.infrastructure.locale-overrides.mergeRemoteLocales` (L264-L282) - Class
  - `src.infrastructure.locale-overrides.mergeRemoteLocales.then() callback` (L265-L282) - Function
- `src/infrastructure/utils/sort.ts`
  - `src.infrastructure.utils.sort.sortTokensOf.valid` (L90-L90) - Class
  - `src.infrastructure.utils.sort.sortTokensOf.valid.tokens.filter() callback` (L90-L90) - Function
- `src/kernel/record-routes.ts`
  - `src.kernel.record-routes.eventTargetRouteOf.declared.find() callback` (L57-L58) - Function
  - `src.kernel.record-routes.eventTargetRouteOf.declared` (L57-L59) - Class
- `src/kernel/registry.ts`
  - `src.kernel.registry.AppNavigationEntry` (L55-L137) - Interface
  - `src.kernel.registry.AppTourStep` (L146-L179) - Interface
  - `src.kernel.registry.AppTourDefinition` (L186-L197) - Interface
  - `src.kernel.registry.AppDevelopmentLine` (L202-L220) - Interface
  - `src.kernel.registry.AppDevelopmentBlock` (L225-L237) - Interface
  - `src.kernel.registry.AppModule` (L249-L367) - Interface
  - `src.kernel.registry.collectModuleRoutes.routes` (L452-L452) - Class
  - `src.kernel.registry.collectModuleRoutes.routes.appModules.flatMap() callback` (L452-L452) - Function
  - `src.kernel.registry.collectModuleNavigation` (L469-L470) - Class
  - `src.kernel.registry.collectModuleNavigation.appModules.flatMap() callback` (L470-L470) - Function
  - `src.kernel.registry.collectModuleAuditFlags` (L529-L537) - Class
  - `src.kernel.registry.collectModuleAuditFlags.appModules.flatMap() callback` (L531-L531) - Function
  - `src.kernel.registry.sortNavigation` (L558-L563) - Class
  - `src.kernel.registry.sortNavigation.entries.toSorted() callback` (L561-L562) - Function
  - `src.kernel.registry.collectModuleResponseSchemas` (L596-L601) - Class
  - `src.kernel.registry.collectModuleResponseSchemas.appModules.map() callback` (L600-L600) - Function
  - `src.kernel.registry.collectModuleResponseSchemas.filter() callback` (L601-L601) - Function
  - `src.kernel.registry.collectModuleLoadingKeys` (L632-L633) - Class
  - `src.kernel.registry.collectModuleLoadingKeys.appModules.flatMap() callback` (L633-L633) - Function
  - `src.kernel.registry.collectModuleLocaleOverrides.sources.appModules.flatMap() callback` (L668-L669) - Function
  - `src.kernel.registry.collectModuleLocaleOverrides.sources` (L668-L670) - Class
  - `src.kernel.registry.collectModuleSession.credentials` (L684-L684) - Class
  - `src.kernel.registry.collectModuleSession.credentials.appModules.flatMap() callback` (L684-L684) - Function
- `src/kernel/use-badge-refresh.ts`
  - `src.kernel.use-badge-refresh.useBadgeRefresh.staffNoticeCount` (L80-L82) - Class
  - `src.kernel.use-badge-refresh.useBadgeRefresh.staffNoticeCount.computed() callback` (L81-L81) - Function
  - `src.kernel.use-badge-refresh.useBadgeRefresh.staffNoticeCount.computed() callback.notices.value.filter() callback` (L81-L81) - Function
- `src/main.ts`
  - `src.main.onLocaleLoadError() callback` (L73-L75) - Function
  - `src.main.bootstrapApp` (L126-L249) - Class
  - `src.main.then() callback` (L128-L162) - Function
  - `src.main.then() callback.then() callback` (L160-L160) - Function
  - `src.main.bootstrapApp.then() callback` (L163-L249) - Function
  - `src.main.bootstrapApp.then() callback.catch() callback` (L202-L207) - Function
  - `src.main.then() callback.watch() callback` (L229-L229) - Function
  - `src.main.bootstrapApp.then() callback.watch() callback` (L231-L231) - Function
  - `src.main.bootstrapApp.then() callback.then() callback` (L242-L248) - Function
  - `src.main.catch() callback` (L251-L268) - Function
- `src/modules/notifications/notices.ts`
  - `src.modules.notifications.notices.coreNotices.'notifications.staff.webhook-disabled'.describe` (L107-L108) - Method
  - `src.modules.notifications.notices.coreNotices.'notifications.staff.webhook-disabled'.target` (L109-L112) - Method
  - `src.modules.notifications.notices.coreNotices.'notifications.staff.outbox-dead'.describe` (L116-L120) - Method
  - `src.modules.notifications.notices.coreNotices.'notifications.staff.outbox-dead'.target` (L122-L123) - Method

### Locale & Pseudo-Locale Resolution
The i18n resolution layer that runs before and around mount. It registers the development pseudo-locale en-XA (a copy of the English dictionary plus backend overrides), fetches and merges the deployment's language manifest, and supplies the locale-choice guard's language API so the router can validate/redirect unsupported locales. It owns the two-kinds-of-app reconciliation (bundled dictionaries vs. backend overrides) and the per-caller re-read of the manifest on session change.

**Related Classes/Methods**:

- `src.main.registerPseudoLocale`:106-117
- `src.infrastructure.locale-overrides.withLocaleOverrides`:291-295
- `src.infrastructure.locale-overrides.refreshRunningLocale`:314-320
- `src.app.guards.locale-choice.localeChoice`:158-204
- `src.app.guards.locale-choice.fetchLanguageApi`:41-78

**Source Files:**

- `src/app/guards/locale-choice.ts`
  - `src.app.guards.locale-choice.fetchLanguageApi` (L41-L78) - Class
  - `src.app.guards.locale-choice.then() callback` (L61-L61) - Function
  - `src.app.guards.locale-choice.fetchLanguageApi.catch() callback` (L67-L74) - Function
  - `src.app.guards.locale-choice.fetchLanguageApi.then() callback` (L76-L76) - Function
  - `src.app.guards.locale-choice.supportedSpellingOf` (L108-L111) - Class
  - `src.app.guards.locale-choice.supportedSpellingOf.supportedLanguages.find() callback` (L110-L110) - Function
  - `src.app.guards.locale-choice.localeChoice` (L158-L204) - Class
  - `src.app.guards.locale-choice.localeChoice.then() callback.then() callback` (L193-L193) - Function
  - `src.app.guards.locale-choice.localeChoice.then() callback` (L195-L195) - Function
- `src/infrastructure/locale-overrides.ts`
  - `src.infrastructure.locale-overrides.fetchLocaleOverrides` (L234-L241) - Class
  - `src.infrastructure.locale-overrides.fetchLocaleOverrides.catch() callback` (L236-L240) - Function
  - `src.infrastructure.locale-overrides.withLocaleOverrides` (L291-L295) - Class
  - `src.infrastructure.locale-overrides.withLocaleOverrides.then() callback` (L295-L295) - Function
  - `src.infrastructure.locale-overrides.refreshRunningLocale` (L314-L320) - Class
  - `src.infrastructure.locale-overrides.refreshRunningLocale.then() callback` (L317-L317) - Function
  - `src.infrastructure.locale-overrides.refreshRunningLocale.catch() callback` (L318-L320) - Function
- `src/infrastructure/utils/forms.ts`
  - `src.infrastructure.utils.forms.uploadThenClear.rest` (L218-L220) - Class
  - `src.infrastructure.utils.forms.uploadThenClear.rest.entries.filter() callback` (L219-L219) - Function
- `src/infrastructure/utils/list-row.ts`
  - `src.infrastructure.utils.list-row.unsetOmitted.unset` (L25-L25) - Class
  - `src.infrastructure.utils.list-row.unsetOmitted.unset.map() callback` (L25-L25) - Function
- `src/infrastructure/utils/sort.ts`
  - `src.infrastructure.utils.sort.SingleSort` (L17-L22) - Interface
  - `src.infrastructure.utils.sort.sortTokensOf.tokens` (L86-L89) - Class
  - `src.infrastructure.utils.sort.sortTokensOf.tokens.map() callback` (L88-L88) - Function
  - `src.infrastructure.utils.sort.sortTokensOf.tokens.filter() callback` (L89-L89) - Function
- `src/infrastructure/utils/use-missing-record.ts`
  - `src.infrastructure.utils.use-missing-record.useMissingRecord.<function>.status` (L36-L36) - Class
  - `src.infrastructure.utils.use-missing-record.useMissingRecord.<function>.status.find() callback` (L36-L36) - Function
- `src/main.ts`
  - `src.main.registerPseudoLocale` (L106-L117) - Class
  - `src.main.registerPseudoLocale.then() callback` (L113-L113) - Function
  - `src.main.registerPseudoLocale.catch() callback` (L114-L116) - Function

### Router & Navigation Concerns
The router-driven concerns attached after mount. It builds the locale-prefixed router (merging module-contributed routes via the registry, adding locale-less redirects and the 404 shell), and owns the navigation-time behaviors: anchor scrolling, the a11y route-change announcer, stale-deploy (Vite preloadError) one-shot recovery, and known-error-message detection for the error shell. This is the navigable-app half of the subsystem — everything that makes a resolved route land correctly, announce itself, and recover from a stale build.

**Related Classes/Methods**:

- `src.app.router.index.router`:120-225
- `src.app.router.announcer.announceRouteChange`:31-36
- `src.app.router.stale-deploy.registerStaleDeployRecovery`:52-57
- `src.app.router.anchor.waitForAnchor`:24-44
- `src.app.utils.error-messages.isKnownErrorMessage`:28-29

**Source Files:**

- `src/app/router/anchor.ts`
  - `src.app.router.anchor.waitForAnchor` (L24-L44) - Class
  - `src.app.router.anchor.waitForAnchor.<function>` (L25-L44) - Function
- `src/app/router/announcer.ts`
  - `src.app.router.announcer.announceRouteChange` (L31-L36) - Class
  - `src.app.router.announcer.announceRouteChange.nextTick() callback` (L33-L35) - Function
- `src/app/router/index.ts`
  - `src.app.router.index.localeLessRedirects` (L94-L103) - Class
  - `src.app.router.index.localeLessRedirects.filter() callback` (L98-L98) - Function
  - `src.app.router.index.localeLessRedirects.map() callback` (L100-L103) - Function
  - `src.app.router.index.localeLessRedirects.map() callback.redirect` (L102-L102) - Method
  - `src.app.router.index.router` (L120-L225) - Class
  - `src.app.router.index.router.scrollBehavior` (L142-L152) - Method
  - `src.app.router.index.router.scrollBehavior.then() callback` (L147-L148) - Function
  - `src.app.router.index.router.routes.children.component` (L192-L192) - Method
  - `src.app.router.index.router.routes.children.children.redirect` (L199-L206) - Method
  - `src.app.router.index.router.routes.redirect` (L215-L222) - Method
  - `src.app.router.index.router.onError() callback` (L244-L308) - Function
  - `src.app.router.index.router.onError() callback.recoverFromStaleDeploy() callback` (L261-L261) - Function
  - `src.app.router.index.router.beforeEach() callback` (L323-L330) - Function
  - `src.app.router.index.router.beforeEach() callback.then() callback` (L329-L329) - Function
  - `src.app.router.index.router.afterEach() callback` (L361-L396) - Function
- `src/app/router/stale-deploy.ts`
  - `src.app.router.stale-deploy.PreloadErrorSource` (L34-L39) - Interface
  - `src.app.router.stale-deploy.registerStaleDeployRecovery` (L52-L57) - Class
  - `src.app.router.stale-deploy.registerStaleDeployRecovery.target.addEventListener('vite:preloadError') callback` (L53-L56) - Function
- `src/app/utils/error-messages.ts`
  - `src.app.utils.error-messages.isKnownErrorMessage` (L28-L29) - Class
  - `src.app.utils.error-messages.isKnownErrorMessage.KNOWN_ERROR_MESSAGE_PREFIXES.some() callback` (L29-L29) - Function
