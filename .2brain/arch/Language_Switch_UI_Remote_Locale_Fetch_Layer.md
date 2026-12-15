---
tags:
  - 2brain
  - 2brain/arch
  - project/target-repo
type: architecture
component: Language_Switch_UI_Remote_Locale_Fetch_Layer
---

```mermaid
graph LR
    Locale_Override_Fetch_Session_Credential_Core["Locale Override Fetch & Session Credential Core"]
    HTTP_Interceptor_Pipeline_Step_Up_Auth["HTTP Interceptor Pipeline & Step-Up Auth"]
    Language_Switch_Presentation_Responsive_UI["Language Switch Presentation & Responsive UI"]
    Locale_Override_Fetch_Session_Credential_Core -- "Routes locale-manifest fetch, per-locale override retrieval, and keepalive through the shared axios interceptor chain" --> HTTP_Interceptor_Pipeline_Step_Up_Auth
    Locale_Override_Fetch_Session_Credential_Core -- "Propagates the resolved locale and merged override messages to the presentation layer through the reactive i18n runtime" --> Language_Switch_Presentation_Responsive_UI
    HTTP_Interceptor_Pipeline_Step_Up_Auth -- "Invokes session-credential authorize/restore and step-up re-auth callbacks to resolve auth challenges before the locale fetch proceeds" --> Locale_Override_Fetch_Session_Credential_Core
    Language_Switch_Presentation_Responsive_UI -- "Dispatches user-initiated language switch and reads active locale for highlighting" --> Locale_Override_Fetch_Session_Credential_Core
```

## Details

The user-facing and network-facing surface of i18n. Contains the useLanguageSwitch composable (the language menu in the app bar and phone drawer), the languageLabel helper (resolves a language's display name through a 4-tier fallback chain), and the locale-overrides infrastructure module that fetches the remote locale manifest and per-locale edited overrides from the API. Also includes the HTTP transport primitives (interceptors, envelope parsing, keepalive) that the override fetch depends on, and the authentication guard that restores session state. This group is the edge of the i18n subsystem: it presents choices to the user and retrieves the runtime dictionary half from the network.

### Locale Override Fetch & Session Credential Core
The data-and-state core of the subsystem. LocaleOverridesSource is the primary interface that fetches the remote locale manifest (RemoteLocaleList / RemoteLocales) and per-locale edited overrides from the API, materializing them into the i18n runtime. The switchLanguage action in use-language-switch.ts orchestrates the user-initiated language change: it validates the session via SessionCredential (authorize, hasSession, noteActivity, onUnauthorized), persists the chosen locale (persistLocale), and triggers the override fetch. tryRestoreAuth (authentications guard) restores session state on app boot so the locale preference survives a page reload. The HTTP envelope primitives (ApiErrorItem in envelope.ts) and sendKeepalive (keepalive.ts) provide the low-level transport contract that the override fetch depends on. SessionCredential is the single source of truth for who is logged in and what locale they prefer, bridging the auth guard and the locale fetch.

**Related Classes/Methods**:

- `src.app.guards.authentications.tryRestoreAuth`:106-110
- `src.infrastructure.http.keepalive.sendKeepalive`:22-47

**Source Files:**

- `src/app/components/use-language-switch.ts`
  - `src.app.components.use-language-switch.switchLanguage` (L53-L69) - Class
- `src/app/guards/authentications.ts`
  - `src.app.guards.authentications.'vue-router'.RouteMeta` (L66-L92) - Interface
  - `src.app.guards.authentications.tryRestoreAuth` (L106-L110) - Class
  - `src.app.guards.authentications.tryRestoreAuth.then() callback` (L109-L109) - Function
  - `src.app.guards.authentications.tryRestoreAuth.catch() callback` (L110-L110) - Function
- `src/infrastructure/http/envelope.ts`
  - `src.infrastructure.http.envelope.ApiErrorItem` (L19-L24) - Interface
- `src/infrastructure/http/keepalive.ts`
  - `src.infrastructure.http.keepalive.sendKeepalive` (L22-L47) - Class
  - `src.infrastructure.http.keepalive.sendKeepalive.catch() callback` (L46-L46) - Function
- `src/infrastructure/locale-overrides.ts`
  - `src.infrastructure.locale-overrides.RemoteLocaleList` (L59-L73) - Interface
  - `src.infrastructure.locale-overrides.LocaleOverridesSource` (L80-L85) - Interface
  - `src.infrastructure.locale-overrides.RemoteLocales` (L121-L133) - Interface
- `src/infrastructure/session.ts`
  - `src.infrastructure.session.SessionCredential.authorize` (L37-L37) - Method
  - `src.infrastructure.session.SessionCredential.hasSession` (L41-L41) - Method
  - `src.infrastructure.session.SessionCredential.restore` (L48-L48) - Method
  - `src.infrastructure.session.SessionCredential.onUnauthorized` (L57-L60) - Method
  - `src.infrastructure.session.SessionCredential.noteActivity` (L64-L64) - Method
  - `src.infrastructure.session.SessionCredential.persistLocale` (L71-L71) - Method
  - `src.infrastructure.session.defineStore('session') callback.hasSession` (L221-L221) - Class
  - `src.infrastructure.session.defineStore('session') callback.isAuth` (L228-L228) - Class
- `src/modules/account/module.ts`
  - `src.modules.account.module.'@/kernel/slots'.SlotNames` (L27-L34) - Interface
  - `src.modules.account.module.session` (L41-L54) - Class
  - `src.modules.account.module.session.authorize` (L42-L46) - Method
  - `src.modules.account.module.session.hasSession` (L47-L47) - Method
  - `src.modules.account.module.session.restore` (L48-L48) - Method
  - `src.modules.account.module.session.noteActivity` (L50-L52) - Method
- `src/modules/account/stores/credential.ts`
  - `src.modules.account.stores.credential.useCredentialStore` (L97-L641) - Class
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback` (L97-L641) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.hasSession.computed() callback` (L133-L133) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.loadSessionMode.then() callback` (L225-L232) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.reloadAbilities.then() callback` (L256-L261) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.reloadAbilities.catch() callback` (L262-L262) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.reloadAbilities.finally() callback` (L263-L265) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.refreshToken.then() callback` (L328-L344) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.refreshToken.catch() callback` (L345-L349) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.refreshToken.finally() callback` (L350-L352) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.restoreFromCookies.then() callback` (L372-L376) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.restoreFromCookies.then() callback.then() callback` (L374-L374) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.loadViewer.then() callback` (L387-L407) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.restore.then() callback` (L429-L436) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.restore.catch() callback` (L437-L437) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.touchSession.catch() callback` (L508-L508) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.rereadSession` (L517-L521) - Class
  - `src.modules.account.stores.credential.defineStore('credential') callback.rereadSession.then() callback` (L519-L519) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.rereadSession.then() callback` (L520-L520) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.rereadSession.catch() callback` (L521-L521) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.onScopeDispose() callback` (L552-L552) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.logout.then() callback` (L603-L603) - Function
  - `src.modules.account.stores.credential.useCredentialStore.defineStore('credential') callback.logoutAll.then() callback` (L613-L613) - Function
- `src/modules/account/stores/oauth-providers.ts`
  - `src.modules.account.stores.oauth-providers.useAccountOAuthProvidersStore` (L85-L135) - Class
  - `src.modules.account.stores.oauth-providers.useAccountOAuthProvidersStore.defineStore('account-oauth-providers') callback` (L85-L135) - Function
  - `src.modules.account.stores.oauth-providers.useAccountOAuthProvidersStore.defineStore('account-oauth-providers') callback.fetchProviders.fetchAny() callback` (L119-L126) - Function
  - `src.modules.account.stores.oauth-providers.useAccountOAuthProvidersStore.defineStore('account-oauth-providers') callback.fetchProviders.fetchAny() callback.then() callback` (L120-L126) - Function
  - `src.modules.account.stores.oauth-providers.useAccountOAuthProvidersStore.defineStore('account-oauth-providers') callback.fetchProviders.catch() callback` (L127-L127) - Function
- `src/modules/account/stores/reauth.ts`
  - `src.modules.account.stores.reauth.useReauthStore` (L53-L89) - Class
  - `src.modules.account.stores.reauth.useReauthStore.defineStore('reauth') callback` (L53-L89) - Function
  - `src.modules.account.stores.reauth.useReauthStore.defineStore('reauth') callback.reauth.then() callback` (L78-L82) - Function
  - `src.modules.account.stores.reauth.useReauthStore.defineStore('reauth') callback.reauth.finally() callback` (L83-L85) - Function
- `src/modules/cart/composables/use-checkout-draft.ts`
  - `src.modules.cart.composables.use-checkout-draft.CheckoutDraft` (L13-L20) - Interface
- `src/modules/cart/module.ts`
  - `src.modules.cart.module.'@/infrastructure/runtime-config.ts'.RuntimeConfig` (L28-L30) - Interface
  - `src.modules.cart.module.global.ImportMetaEnv` (L37-L39) - Interface
  - `src.modules.cart.module.'@/kernel/slots'.SlotNames` (L51-L58) - Interface
- `src/modules/payments/module.ts`
  - `src.modules.payments.module.global.ImportMetaEnv` (L18-L20) - Interface
- `src/modules/products/composables/use-release-date-confirm.ts`
  - `src.modules.products.composables.use-release-date-confirm.confirmReleaseDateMove` (L61-L92) - Class
- `src/modules/site/module.ts`
  - `src.modules.site.module.'@/kernel/slots'.SlotNames` (L20-L36) - Interface
- `src/modules/tasks/module.ts`
  - `src.modules.tasks.module.'@/infrastructure/runtime-config.ts'.RuntimeConfig` (L23-L25) - Interface
  - `src.modules.tasks.module.global.ImportMetaEnv` (L32-L34) - Interface
- `src/modules/tasks/store.ts`
  - `src.modules.tasks.store.defineStore('tasks') callback.loadSummary` (L150-L156) - Class

### HTTP Interceptor Pipeline & Step-Up Auth
The transport-security layer that every locale-override request passes through. installHttpInterceptors wires the full interceptor chain onto the axios instance. On the response path, onResponseReject classifies failures, readProblemBody parses RFC 7807 problem envelopes, and findRoute (response-schema-map) maps the response to the correct Zod schema for validation. singleFlight deduplicates concurrent identical requests (critical when the locale manifest is fetched by multiple components simultaneously). The step-up auth sub-flow (onResponseRejectWithStepUp, requestFreshSession, methodsOf) handles 401/403 challenges by prompting the user via useReauthPromptStore / PendingStepUp and re-issuing the request with a fresh session. session-refresh (onUnauthorized, shouldSkipRefresh) in the account module hooks into this pipeline to transparently refresh expired tokens before the locale fetch proceeds.

**Related Classes/Methods**:

- `src.infrastructure.http.install.installHttpInterceptors`:20-47
- `src.infrastructure.http.interceptors.onResponseReject`:257-262
- `src.infrastructure.http.single-flight.singleFlight`:15-23
- `src.infrastructure.http.step-up.onResponseRejectWithStepUp`:70-111
- `src.modules.account.session-refresh.onUnauthorized`:131-211

**Source Files:**

- `src/infrastructure/http/install.ts`
  - `src.infrastructure.http.install.installHttpInterceptors` (L20-L47) - Class
  - `src.infrastructure.http.install.installHttpInterceptors.instance.interceptors.response.use() callback` (L36-L38) - Function
- `src/infrastructure/http/interceptors.ts`
  - `src.infrastructure.http.interceptors.onResponseReject` (L257-L262) - Class
  - `src.infrastructure.http.interceptors.onResponseReject.then() callback` (L260-L261) - Function
- `src/infrastructure/http/problem.ts`
  - `src.infrastructure.http.problem.readProblemBody` (L46-L58) - Class
  - `src.infrastructure.http.problem.readProblemBody.then() callback` (L56-L56) - Function
- `src/infrastructure/http/reauth-prompt.ts`
  - `src.infrastructure.http.reauth-prompt.PendingStepUp` (L18-L33) - Interface
  - `src.infrastructure.http.reauth-prompt.useReauthPromptStore` (L42-L98) - Class
  - `src.infrastructure.http.reauth-prompt.useReauthPromptStore.defineStore('reauth-prompt') callback` (L42-L98) - Function
  - `src.infrastructure.http.reauth-prompt.defineStore('reauth-prompt') callback.isOpen` (L51-L51) - Class
  - `src.infrastructure.http.reauth-prompt.useReauthPromptStore.defineStore('reauth-prompt') callback.isOpen.computed() callback` (L51-L51) - Function
  - `src.infrastructure.http.reauth-prompt.defineStore('reauth-prompt') callback.requiredMethods` (L56-L56) - Class
  - `src.infrastructure.http.reauth-prompt.useReauthPromptStore.defineStore('reauth-prompt') callback.requiredMethods.computed() callback` (L56-L56) - Function
  - `src.infrastructure.http.reauth-prompt.defineStore('reauth-prompt') callback.requestStepUp` (L65-L68) - Class
  - `src.infrastructure.http.reauth-prompt.useReauthPromptStore.defineStore('reauth-prompt') callback.requestStepUp.<function>` (L66-L68) - Function
  - `src.infrastructure.http.reauth-prompt.useReauthPromptStore.defineStore('reauth-prompt') callback.useResetOnViewerChange() callback` (L95-L95) - Function
- `src/infrastructure/http/response-schema-map.ts`
  - `src.infrastructure.http.response-schema-map.findRoute` (L231-L240) - Class
  - `src.infrastructure.http.response-schema-map.findRoute.routeSchemas.find() callback` (L238-L238) - Function
- `src/infrastructure/http/single-flight.ts`
  - `src.infrastructure.http.single-flight.singleFlight` (L15-L23) - Class
  - `src.infrastructure.http.single-flight.singleFlight.<function>` (L17-L22) - Function
  - `src.infrastructure.http.single-flight.singleFlight.<function>.finally() callback` (L18-L20) - Function
- `src/infrastructure/http/step-up.ts`
  - `src.infrastructure.http.step-up.requestFreshSession.singleFlight() callback` (L44-L45) - Function
  - `src.infrastructure.http.step-up.requestFreshSession` (L44-L46) - Class
  - `src.infrastructure.http.step-up.methodsOf` (L54-L59) - Class
  - `src.infrastructure.http.step-up.methodsOf.methods.filter() callback` (L57-L57) - Function
  - `src.infrastructure.http.step-up.onResponseRejectWithStepUp` (L70-L111) - Class
  - `src.infrastructure.http.step-up.onResponseRejectWithStepUp.then() callback` (L77-L111) - Function
  - `src.infrastructure.http.step-up.onResponseRejectWithStepUp.then() callback.catch() callback` (L96-L96) - Function
  - `src.infrastructure.http.step-up.onResponseRejectWithStepUp.then() callback.then() callback` (L98-L106) - Function
- `src/modules/account/session-refresh.ts`
  - `src.modules.account.session-refresh.shouldSkipRefresh` (L49-L55) - Class
  - `src.modules.account.session-refresh.shouldSkipRefresh.NO_REFRESH_ROUTES.some() callback` (L53-L53) - Function
  - `src.modules.account.session-refresh.onUnauthorized` (L131-L211) - Class
  - `src.modules.account.session-refresh.onUnauthorized.then() callback` (L184-L196) - Function
- `src/modules/returns/schemas.ts`
  - `src.modules.returns.schemas.closeNoteSchema` (L52-L58) - Class
  - `src.modules.returns.schemas.closeNoteSchema.error` (L56-L57) - Method
  - `src.modules.returns.schemas.returnNoteSchema` (L77-L83) - Class
  - `src.modules.returns.schemas.returnNoteSchema.error` (L81-L82) - Method
- `src/modules/shop/static-page-paragraphs.ts`
  - `src.modules.shop.static-page-paragraphs.staticPageParagraphs` (L17-L24) - Class
  - `src.modules.shop.static-page-paragraphs.staticPageParagraphs.messages.map() callback` (L23-L23) - Function

### Language Switch Presentation & Responsive UI
The pure-presentation layer of the language switch. It owns the languageLabel helper (a 4-tier fallback chain that resolves a language code to a human-readable display name via a Translator interface), the choiceLabel function that feeds the menu items, and the responsive/touch-aware composables (useMediaQuery, useTouchFriendlySize, useTouchChipSize, useTouchTarget) that adapt the language menu for phone vs. desktop. The useFocusTooltip composable provides accessible focus-ring tooltips on the language chips. This group contains no network calls and no session logic — it is the visual and interaction surface that the user touches.

**Related Classes/Methods**:

- `src.i18n.language-label.Translator`:12-15
- `src.app.components.use-focus-tooltip.useFocusTooltip`:52-72
- `src.ui.composables.use-touch-friendly-size.useTouchFriendlySize`:43-47
- `src.ui.composables.use-media-query.useMediaQuery`:20-47

**Source Files:**

- `src/app/components/use-focus-tooltip.ts`
  - `src.app.components.use-focus-tooltip.FocusTooltip` (L16-L33) - Interface
  - `src.app.components.use-focus-tooltip.useFocusTooltip` (L52-L72) - Class
  - `src.app.components.use-focus-tooltip.useFocusTooltip.openTooltipOnRealFocus` (L61-L64) - Method
  - `src.app.components.use-focus-tooltip.useFocusTooltip.closeTooltip` (L65-L70) - Method
  - `src.app.components.use-focus-tooltip.useFocusTooltip.closeTooltip.setTimeout() callback` (L67-L69) - Function
- `src/app/components/use-language-switch.ts`
  - `src.app.components.use-language-switch.useLanguageSwitch.switchLanguage.catch() callback` (L67-L67) - Function
  - `src.app.components.use-language-switch.choiceLabel` (L76-L77) - Class
  - `src.app.components.use-language-switch.useLanguageSwitch.choiceLabel.t` (L77-L77) - Method
  - `src.app.components.use-language-switch.useLanguageSwitch.choiceLabel.te` (L77-L77) - Method
- `src/i18n/language-label.ts`
  - `src.i18n.language-label.Translator` (L12-L15) - Interface
- `src/ui/composables/use-media-query.ts`
  - `src.ui.composables.use-media-query.useMediaQuery` (L20-L47) - Class
  - `src.ui.composables.use-media-query.useMediaQuery.onScopeDispose() callback` (L42-L44) - Function
- `src/ui/composables/use-touch-friendly-size.ts`
  - `src.ui.composables.use-touch-friendly-size.useIsTouch` (L25-L35) - Class
  - `src.ui.composables.use-touch-friendly-size.useIsTouch.computed() callback` (L34-L34) - Function
  - `src.ui.composables.use-touch-friendly-size.useTouchFriendlySize` (L43-L47) - Class
  - `src.ui.composables.use-touch-friendly-size.useTouchFriendlySize.computed() callback` (L46-L46) - Function
  - `src.ui.composables.use-touch-friendly-size.useTouchTarget` (L55-L59) - Class
  - `src.ui.composables.use-touch-friendly-size.useTouchTarget.computed() callback` (L58-L58) - Function
  - `src.ui.composables.use-touch-friendly-size.useTouchChipSize` (L67-L71) - Class
  - `src.ui.composables.use-touch-friendly-size.useTouchChipSize.computed() callback` (L70-L70) - Function
