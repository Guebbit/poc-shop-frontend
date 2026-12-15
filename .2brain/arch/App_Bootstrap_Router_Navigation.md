---
tags:
  - 2brain
  - 2brain/arch
  - project/target-repo
type: architecture
component: App_Bootstrap_Router_Navigation
---

```mermaid
graph LR
    App_Composition_Root_Boot_Sequence["App Composition Root & Boot Sequence"]
    Locale_Dictionary_Management_Module["Locale & Dictionary Management Module"]
    Account_Notifications_Shop_Task_Domain_Module["Account, Notifications & Shop-Task Domain Module"]
    App_Composition_Root_Boot_Sequence -- "Boot-time locale manifest fetch and dictionary merge" --> Locale_Dictionary_Management_Module
    App_Composition_Root_Boot_Sequence -- "Viewer-change invalidation cascade (cache reset + refetch)" --> Account_Notifications_Shop_Task_Domain_Module
    click App_Composition_Root_Boot_Sequence href "./App_Composition_Root_Boot_Sequence.md" "Details"
    click Account_Notifications_Shop_Task_Domain_Module href "./Account_Notifications_Shop_Task_Domain_Module.md" "Details"
```

## Details

The composition root that bootstraps the Vue app, wires locale overrides and viewer-query invalidation, and drives router navigation concerns such as the announcer, stale-deploy detection, and error messaging.

### App Composition Root & Boot Sequence [[Expand]](./App_Composition_Root_Boot_Sequence.md)
The entry-point orchestration that turns a cold page into a mounted, navigable app. It sequences the boot chain (Pinia activation → pseudo-locale registration → remote locale merge → createApp/plugin install → mount), then attaches the router-driven concerns: viewer-query invalidation, stale-deploy detection, the announcer, and error messaging. This is the architectural anchor of the subsystem — everything else is either a data source it reads at boot or a domain store it invalidates on navigation.

**Related Classes/Methods**:

- `src.main.bootstrapApp`:126-249
- `src.app.forget-viewer-queries.forgetQueriesOnViewerChange`:55-107
- `src.infrastructure.locale-overrides.fetchLocaleOverrides`:234-241
- `src.infrastructure.locale-overrides.mergeRemoteLocales`:264-282

**Source Files:**

- `src/app/forget-viewer-queries.ts`
  - `src.app.forget-viewer-queries.forgetQueriesOnViewerChange` (L55-L107) - Class
  - `src.app.forget-viewer-queries.watch() callback` (L63-L63) - Function
  - `src.app.forget-viewer-queries.forgetQueriesOnViewerChange.watch() callback` (L89-L104) - Function
  - `src.app.forget-viewer-queries.forgetQueriesOnViewerChange.watch() callback.predicate` (L101-L102) - Method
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
  - `src.infrastructure.locale-overrides.fetchLocaleOverrides` (L234-L241) - Class
  - `src.infrastructure.locale-overrides.fetchLocaleOverrides.catch() callback` (L236-L240) - Function
  - `src.infrastructure.locale-overrides.mergeRemoteLocales` (L264-L282) - Class
  - `src.infrastructure.locale-overrides.mergeRemoteLocales.then() callback` (L265-L282) - Function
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
  - `src.infrastructure.utils.sort.sortTokensOf.valid` (L90-L90) - Class
  - `src.infrastructure.utils.sort.sortTokensOf.valid.tokens.filter() callback` (L90-L90) - Function
- `src/infrastructure/utils/use-missing-record.ts`
  - `src.infrastructure.utils.use-missing-record.useMissingRecord.<function>.status` (L36-L36) - Class
  - `src.infrastructure.utils.use-missing-record.useMissingRecord.<function>.status.find() callback` (L36-L36) - Function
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
  - `src.main.registerPseudoLocale` (L106-L117) - Class
  - `src.main.registerPseudoLocale.then() callback` (L113-L113) - Function
  - `src.main.registerPseudoLocale.catch() callback` (L114-L116) - Function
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

### Locale & Dictionary Management Module
The bounded-context module that owns the language manifest and per-app translation dictionaries. It is the data source behind the boot-time locale merge (Group 1 reads mergeRemoteLocales/fetchLocaleOverrides from this domain) and provides the CRUD surface for languages and entries, dictionary import/export, and entity-translation reads/writes. In the flow diagram it sits as the upstream data provider that the composition root consults before the first navigation.

**Related Classes/Methods**:

- `src.modules.locales.store.useLocalesStore`:157-580
- `src.modules.locales.dictionaries.flattenDictionary`:39-50
- `src.modules.locales.dictionaries.findDuplicateKey`:61-62
- `src.modules.locales.store.resolveAfterTagRefresh`:136-140

**Source Files:**

- `src/modules/cart/store.ts`
  - `src.modules.cart.store.defineStore('cart') callback.reorder` (L628-L635) - Class
  - `src.modules.cart.store.defineStore('cart') callback.reorder.replaceCartFrom() callback` (L630-L633) - Function
- `src/modules/locales/dictionaries.ts`
  - `src.modules.locales.dictionaries.DictionaryRow` (L23-L26) - Interface
  - `src.modules.locales.dictionaries.flattenDictionary` (L39-L50) - Class
  - `src.modules.locales.dictionaries.flattenDictionary.flatMap() callback` (L44-L50) - Function
  - `src.modules.locales.dictionaries.findDuplicateKey` (L61-L62) - Class
  - `src.modules.locales.dictionaries.findDuplicateKey.keys.find() callback` (L62-L62) - Function
  - `src.modules.locales.dictionaries.foldNumericNodes` (L118-L134) - Class
  - `src.modules.locales.dictionaries.foldNumericNodes.folded` (L122-L127) - Class
  - `src.modules.locales.dictionaries.foldNumericNodes.folded.map() callback` (L123-L126) - Function
  - `src.modules.locales.dictionaries.foldNumericNodes.keys.every() callback` (L129-L129) - Function
  - `src.modules.locales.dictionaries.foldNumericNodes.keys.toSorted() callback` (L131-L131) - Function
  - `src.modules.locales.dictionaries.foldNumericNodes.map() callback` (L132-L132) - Function
- `src/modules/locales/domain/translation-drafts.ts`
  - `src.modules.locales.domain.translation-drafts.toUpdateEntityTranslationsBody` (L23-L41) - Class
  - `src.modules.locales.domain.translation-drafts.toUpdateEntityTranslationsBody.map() callback` (L27-L40) - Function
  - `src.modules.locales.domain.translation-drafts.toUpdateEntityTranslationsBody.map() callback.fields.map() callback` (L33-L36) - Function
- `src/modules/locales/store.ts`
  - `src.modules.locales.store.LocaleEntriesFilters` (L57-L61) - Interface
  - `src.modules.locales.store.fetchApiDictionary` (L77-L86) - Class
  - `src.modules.locales.store.fetchApiDictionary.then() callback` (L79-L84) - Function
  - `src.modules.locales.store.fetchApiDictionary.then() callback.map() callback` (L82-L82) - Function
  - `src.modules.locales.store.fetchApiDictionary.catch() callback` (L86-L86) - Function
  - `src.modules.locales.store.fetchBundledDictionary` (L95-L98) - Class
  - `src.modules.locales.store.fetchBundledDictionary.then() callback` (L96-L97) - Function
  - `src.modules.locales.store.fetchBundledDictionary.then() callback.map() callback` (L97-L97) - Function
  - `src.modules.locales.store.refreshDictionaryTag` (L123-L124) - Class
  - `src.modules.locales.store.refreshDictionaryTag.then() callback` (L124-L124) - Function
  - `src.modules.locales.store.resolveAfterTagRefresh` (L136-L140) - Class
  - `src.modules.locales.store.resolveAfterTagRefresh.then() callback` (L139-L139) - Function
  - `src.modules.locales.store.useLocalesStore` (L157-L580) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback` (L157-L580) - Function
  - `src.modules.locales.store.defineStore('locales') callback.backendApp` (L228-L230) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.backendApp.computed() callback` (L229-L229) - Function
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.backendApp.computed() callback.apps.value.find() callback` (L229-L229) - Function
  - `src.modules.locales.store.defineStore('locales') callback.appLabel` (L238-L238) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.appLabel.apps.value.find() callback` (L238-L238) - Function
  - `src.modules.locales.store.defineStore('locales') callback.fetchApps` (L245-L251) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.fetchApps.fetchAny() callback` (L246-L250) - Function
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.fetchApps.fetchAny() callback.then() callback` (L247-L250) - Function
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.upsertLanguage` (L269-L275) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.upsertLanguage.capabilities.value.filter() callback` (L271-L271) - Function
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.upsertLanguage.toSorted() callback` (L273-L273) - Function
  - `src.modules.locales.store.defineStore('locales') callback.fetchLanguages` (L282-L290) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.fetchLanguages.fetchAny() callback` (L283-L289) - Function
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.fetchLanguages.fetchAny() callback.then() callback` (L284-L289) - Function
  - `src.modules.locales.store.defineStore('locales') callback.fetchLanguage` (L298-L299) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.fetchLanguage.fetchAny() callback` (L299-L299) - Function
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.fetchLanguage.fetchAny() callback.then() callback` (L299-L299) - Function
  - `src.modules.locales.store.defineStore('locales') callback.createLanguage` (L307-L308) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.createLanguage.fetchAny() callback` (L308-L308) - Function
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.createLanguage.fetchAny() callback.then() callback` (L308-L308) - Function
  - `src.modules.locales.store.defineStore('locales') callback.editLanguage` (L320-L321) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.editLanguage.fetchAny() callback` (L321-L321) - Function
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.editLanguage.fetchAny() callback.then() callback` (L321-L321) - Function
  - `src.modules.locales.store.defineStore('locales') callback.activateLanguage` (L329-L330) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.activateLanguage.fetchAny() callback` (L330-L330) - Function
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.activateLanguage.fetchAny() callback.then() callback` (L330-L330) - Function
  - `src.modules.locales.store.defineStore('locales') callback.deactivateLanguage` (L338-L339) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.deactivateLanguage.fetchAny() callback` (L339-L339) - Function
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.deactivateLanguage.fetchAny() callback.then() callback` (L339-L339) - Function
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.forgetLanguage` (L347-L349) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.forgetLanguage.capabilities.value.filter() callback` (L348-L348) - Function
  - `src.modules.locales.store.defineStore('locales') callback.removeLanguage` (L359-L364) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.removeLanguage.fetchAny() callback` (L360-L363) - Function
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.removeLanguage.fetchAny() callback.then() callback` (L361-L363) - Function
  - `src.modules.locales.store.defineStore('locales') callback.addEntry` (L377-L390) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.addEntry.fetchAny() callback` (L378-L389) - Function
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.addEntry.fetchAny() callback.then() callback` (L379-L389) - Function
  - `src.modules.locales.store.defineStore('locales') callback.editEntry` (L401-L408) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.editEntry.fetchAny() callback` (L402-L407) - Function
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.editEntry.fetchAny() callback.then() callback` (L403-L407) - Function
  - `src.modules.locales.store.defineStore('locales') callback.removeEntry` (L418-L422) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.removeEntry.deleteTarget() callback` (L419-L419) - Function
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.removeEntry.then() callback` (L419-L421) - Function
  - `src.modules.locales.store.defineStore('locales') callback.importEntries` (L440-L468) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.importEntries.entries` (L450-L450) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.importEntries.entries.rows.map() callback` (L450-L450) - Function
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.importEntries.fetchAny() callback` (L457-L466) - Function
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.importEntries.fetchAny() callback.then() callback` (L461-L466) - Function
  - `src.modules.locales.store.defineStore('locales') callback.fetchAllEntries` (L482-L492) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.fetchAllEntries.fetchAny() callback` (L483-L492) - Function
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.fetchAllEntries.fetchAny() callback.collect` (L485-L490) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.fetchAllEntries.fetchAny() callback.collect.then() callback` (L486-L490) - Function
  - `src.modules.locales.store.defineStore('locales') callback.fetchEntityTranslations` (L506-L510) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.fetchEntityTranslations.fetchAny() callback` (L510-L510) - Function
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.saveEntityTranslations.fetchAny() callback` (L528-L528) - Function
  - `src.modules.locales.store.defineStore('locales') callback.savingEntityTranslations` (L542-L542) - Class
  - `src.modules.locales.store.useLocalesStore.defineStore('locales') callback.savingEntityTranslations.computed() callback` (L542-L542) - Function
- `src/modules/shop-tasks/describe.ts`
  - `src.modules.shop-tasks.describe.productName.wanted` (L52-L52) - Class
  - `src.modules.shop-tasks.describe.productName.wanted.preferred.map() callback` (L52-L52) - Function
  - `src.modules.shop-tasks.describe.describeMergeRefused.lines.notice.params.lines.map() callback` (L85-L89) - Function
  - `src.modules.shop-tasks.describe.lines` (L85-L90) - Class

### Account, Notifications & Shop-Task Domain Module [[Expand]](./Account_Notifications_Shop_Task_Domain_Module.md)
The session- and permission-bound domain surface that the boot sequence and router guards depend on at runtime. It owns the account permission model (CASL-style rules), OAuth/reauth flows, the notifications inbox (the persistent-message + SSE stream state that viewer-change invalidation must reset), and the shop-task notices that surface as in-app announcements. In the flow diagram it is the downstream consumer of the viewer/session state that Group 1's invalidation and router guards react to.

**Related Classes/Methods**:

- `src.modules.notifications.store.useNotificationsInboxStore`:185-474
- `src.modules.shop-tasks.notices.summaryNotices`
- `src.modules.shop-tasks.notices.summaryNotice`:92-96

**Source Files:**

- `src/modules/account/domain/permission-list.ts`
  - `src.modules.account.domain.permission-list.PermissionRule` (L11-L20) - Interface
  - `src.modules.account.domain.permission-list.PermissionLine` (L25-L30) - Interface
  - `src.modules.account.domain.permission-list.permissionsOf` (L47-L67) - Class
  - `src.modules.account.domain.permission-list.permissionsOf.toSorted() callback` (L60-L60) - Function
  - `src.modules.account.domain.permission-list.permissionsOf.map() callback` (L61-L66) - Function
  - `src.modules.account.domain.permission-list.permissionsOf.map() callback.actions.toSorted() callback` (L64-L64) - Function
  - `src.modules.account.domain.permission-list.permissionsOf.map() callback.actions.map() callback` (L65-L65) - Function
- `src/modules/account/stores/oauth-links.ts`
  - `src.modules.account.stores.oauth-links.startProviderLink` (L34-L45) - Class
  - `src.modules.account.stores.oauth-links.startProviderLink.then() callback` (L41-L45) - Function
- `src/modules/account/stores/oauth-providers.ts`
  - `src.modules.account.stores.oauth-providers.oauthStartUrl.parameters` (L72-L76) - Class
  - `src.modules.account.stores.oauth-providers.oauthStartUrl.parameters.filter() callback` (L73-L74) - Function
  - `src.modules.account.stores.oauth-providers.defineStore('account-oauth-providers') callback.fetchProviders` (L117-L128) - Class
- `src/modules/account/stores/reauth.ts`
  - `src.modules.account.stores.reauth.sendReauthCode` (L46-L48) - Class
  - `src.modules.account.stores.reauth.sendReauthCode.then() callback` (L48-L48) - Function
- `src/modules/cart/domain/guest-cart.ts`
  - `src.modules.cart.domain.guest-cart.subtractGuestLines.lines.flatMap() callback.taken` (L139-L139) - Class
  - `src.modules.cart.domain.guest-cart.subtractGuestLines.lines.flatMap() callback.taken.sent.find() callback` (L139-L139) - Function
- `src/modules/cart/domain/merge-report.ts`
  - `src.modules.cart.domain.merge-report.changedMergeLines.lines.flatMap() callback.at` (L62-L64) - Class
  - `src.modules.cart.domain.merge-report.changedMergeLines.lines.flatMap() callback.at.pending.findIndex() callback` (L63-L63) - Function
- `src/modules/cart/store.ts`
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.liveSummary` (L170-L170) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.liveSummary.computed() callback` (L170-L170) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.updateGuestItem.held` (L259-L259) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.updateGuestItem.held.guestLines.value.find() callback` (L259-L259) - Function
- `src/modules/notes/schemas.ts`
  - `src.modules.notes.schemas.noteTitleSchema` (L15-L18) - Class
  - `src.modules.notes.schemas.noteTitleSchema.error` (L18-L18) - Method
  - `src.modules.notes.schemas.noteBodySchema` (L24-L27) - Class
  - `src.modules.notes.schemas.error` (L25-L25) - Method
  - `src.modules.notes.schemas.noteBodySchema.error` (L27-L27) - Method
- `src/modules/notifications/notice-registry.ts`
  - `src.modules.notifications.notice-registry.StoredNotice` (L63-L66) - Interface
  - `src.modules.notifications.notice-registry.AppNotice` (L74-L88) - Interface
  - `src.modules.notifications.notice-registry.AppNotice.describe` (L81-L81) - Method
  - `src.modules.notifications.notice-registry.AppNotice.target` (L87-L87) - Method
- `src/modules/notifications/store.ts`
  - `src.modules.notifications.store.deleteOnServer` (L174-L177) - Class
  - `src.modules.notifications.store.deleteOnServer.then() callback` (L176-L176) - Function
  - `src.modules.notifications.store.deleteOnServer.catch() callback` (L177-L177) - Function
  - `src.modules.notifications.store.useNotificationsInboxStore` (L185-L474) - Class
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback` (L185-L474) - Function
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.inbox.computed() callback` (L209-L213) - Function
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.inbox` (L209-L214) - Class
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.inbox.computed() callback.persistentMessages.value.flatMap() callback` (L210-L213) - Function
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.items.computed() callback` (L219-L228) - Function
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.items.computed() callback.inbox.value.map() callback` (L220-L228) - Function
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.unreadCount.computed() callback` (L234-L234) - Function
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.unreadCount.computed() callback.items.value.filter() callback` (L234-L234) - Function
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.hasWork.computed() callback` (L239-L239) - Function
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.hasWork.computed() callback.items.value.some() callback` (L239-L239) - Function
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.project` (L251-L267) - Class
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.project.onDismiss` (L263-L263) - Method
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.sync.then() callback` (L317-L319) - Function
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.sync.finally() callback` (L321-L323) - Function
  - `src.modules.notifications.store.defineStore('notifications-inbox') callback.receiveCreated` (L340-L343) - Class
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.receiveCreated.noteForReads() callback` (L341-L341) - Function
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.drop` (L360-L367) - Class
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.drop.noteForReads() callback` (L362-L365) - Function
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.stampRead` (L384-L391) - Class
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.stampRead.noteForReads() callback` (L385-L387) - Function
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.markAllRead.then() callback` (L416-L416) - Function
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.dismiss.noteForReads() callback` (L428-L428) - Function
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.dismissAll.then() callback` (L447-L449) - Function
- `src/modules/observability/composables/use-consultations.ts`
  - `src.modules.observability.composables.use-consultations.UseConsultationsReturn` (L22-L35) - Interface
  - `src.modules.observability.composables.use-consultations.useConsultations` (L42-L59) - Class
  - `src.modules.observability.composables.use-consultations.useConsultations.items.computed() callback` (L52-L52) - Function
  - `src.modules.observability.composables.use-consultations.useConsultations.windowDays.computed() callback` (L53-L53) - Function
  - `src.modules.observability.composables.use-consultations.useConsultations.pages.computed() callback` (L54-L54) - Function
  - `src.modules.observability.composables.use-consultations.useConsultations.fetchPage` (L57-L57) - Method
  - `src.modules.observability.composables.use-consultations.useConsultations.fetchPage.then() callback` (L57-L57) - Function
- `src/modules/shop-tasks/describe.ts`
  - `src.modules.shop-tasks.describe.productName.anyTitle` (L53-L53) - Class
  - `src.modules.shop-tasks.describe.productName.anyTitle.find() callback` (L53-L53) - Function
  - `src.modules.shop-tasks.describe.describeLost` (L170-L187) - Class
  - `src.modules.shop-tasks.describe.describeLost.filter() callback` (L185-L185) - Function
- `src/modules/shop-tasks/notices.ts`
  - `src.modules.shop-tasks.notices.summaryNotice` (L92-L96) - Class
  - `src.modules.shop-tasks.notices.summaryNotice.describe` (L93-L94) - Method
  - `src.modules.shop-tasks.notices.summaryNotice.target` (L95-L95) - Method
  - `src.modules.shop-tasks.notices.summaryNotices` (L101-L101) - Class
  - `src.modules.shop-tasks.notices.summaryNotices.SUMMARY_CODES.map() callback` (L101-L101) - Function
  - `src.modules.shop-tasks.notices.shopNotices.'shop-tasks.cart-line-removed'.target` (L110-L110) - Method
  - `src.modules.shop-tasks.notices.shopNotices.'shop-tasks.wishlist-item-removed'.target` (L114-L114) - Method
  - `src.modules.shop-tasks.notices.shopNotices.'shop-tasks.stock-alert'.target` (L119-L122) - Method
  - `src.modules.shop-tasks.notices.shopNotices.'shop-tasks.cart-merge-refused'.target` (L127-L127) - Method
  - `src.modules.shop-tasks.notices.shopNotices.'shop-tasks.staff.purchase-hold-placed'.describe` (L133-L141) - Method
  - `src.modules.shop-tasks.notices.shopNotices.'shop-tasks.staff.purchase-hold-placed'.target` (L143-L143) - Method
  - `src.modules.shop-tasks.notices.shopNotices.'shop-tasks.staff.return-requested'.describe` (L146-L147) - Method
  - `src.modules.shop-tasks.notices.shopNotices.'shop-tasks.staff.return-requested'.target` (L148-L151) - Method
