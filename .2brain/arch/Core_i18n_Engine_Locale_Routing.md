---
tags:
  - 2brain
  - 2brain/arch
  - project/target-repo
type: architecture
component: Core_i18n_Engine_Locale_Routing
---

```mermaid
graph LR
    Locale_Aware_Navigation_Session_Context["Locale-Aware Navigation & Session Context"]
    i18n_Engine_Core_Pseudo_Locale["i18n Engine Core & Pseudo-Locale"]
    Products_Translation_Authoring_Surface["Products Translation Authoring Surface"]
    Locale_Aware_Navigation_Session_Context -- "reads active locale to stamp router links" --> i18n_Engine_Core_Pseudo_Locale
    Products_Translation_Authoring_Surface -- "consumes active locale for validation and form state" --> i18n_Engine_Core_Pseudo_Locale
```

## Details

The heart of the i18n subsystem. Owns the vue-i18n instance, the dictionary loading/merging pipeline (bundled JSON → module slices → remote overrides), locale activation (changeLanguage), fallback guarantee, HTML locale-attribute sync, pseudo-locale installation, and the locale-aware router-link helper. Also includes the locale-choice router guard that intercepts every navigation, resolves the :locale param, loads the full dictionary for that locale, and activates it before the view renders. This is the single funnel through which every locale switch passes.

### Locale-Aware Navigation & Session Context
The consumer-facing layer that makes navigation and session state locale-aware. It rewrites router locations to carry the active locale (routerLinkI18n/prefixLocalePath), provides kernel link helpers that build locale-prefixed history/order links (useHistoryLink, useOrderLink, useOrderNumberLink), and reads the session/config context that drives locale preference and viewer identity (useSessionStore, loadConfig, locale-preference, credential, profile). This is the outbound half of the i18n flow: it reads the active locale set by the engine and stamps it onto every link and session-bound value.

**Related Classes/Methods**:

- `src.i18n.router-link.routerLinkI18n`:41-57
- `src.i18n.router-link.prefixLocalePath`:24-28
- `src.kernel.order-link.useOrderLink`:18-28
- `src.infrastructure.session.useSessionStore`:211-383
- `src.infrastructure.config.loadConfig`:34-46

**Source Files:**

- `src/i18n/router-link.ts`
  - `src.i18n.router-link.prefixLocalePath` (L24-L28) - Function
  - `src.i18n.router-link.routerLinkI18n` (L41-L57) - Function
- `src/infrastructure/config.ts`
  - `src.infrastructure.config.loadConfig` (L34-L46) - Class
  - `src.infrastructure.config.loadConfig.then() callback` (L36-L39) - Function
  - `src.infrastructure.config.loadConfig.catch() callback` (L40-L44) - Function
- `src/infrastructure/session.ts`
  - `src.infrastructure.session.SessionCredential` (L30-L72) - Interface
  - `src.infrastructure.session.PackedAbilities` (L105-L122) - Interface
  - `src.infrastructure.session.SessionViewer` (L164-L206) - Interface
  - `src.infrastructure.session.useSessionStore` (L211-L383) - Class
  - `src.infrastructure.session.useSessionStore.defineStore('session') callback` (L211-L383) - Function
  - `src.infrastructure.session.useSessionStore.defineStore('session') callback.hasSession.computed() callback` (L221-L221) - Function
  - `src.infrastructure.session.useSessionStore.defineStore('session') callback.isAuth.computed() callback` (L228-L228) - Function
- `src/kernel/history-link.ts`
  - `src.kernel.history-link.useHistoryLink` (L24-L44) - Class
  - `src.kernel.history-link.useHistoryLink.computed() callback` (L35-L43) - Function
- `src/kernel/order-link.ts`
  - `src.kernel.order-link.useOrderLink` (L18-L28) - Class
  - `src.kernel.order-link.useOrderLink.<function>` (L24-L27) - Function
  - `src.kernel.order-link.useOrderNumberLink` (L37-L49) - Class
  - `src.kernel.order-link.useOrderNumberLink.<function>` (L43-L48) - Function
- `src/modules/account/locale-preference.ts`
  - `src.modules.account.locale-preference.persistLocalePreference` (L27-L34) - Class
  - `src.modules.account.locale-preference.persistLocalePreference.then() callback` (L32-L32) - Function
  - `src.modules.account.locale-preference.persistLocalePreference.catch() callback` (L33-L33) - Function
- `src/modules/account/stores/credential.ts`
  - `src.modules.account.stores.credential.defineStore('credential') callback.hasSession` (L133-L133) - Class
  - `src.modules.account.stores.credential.defineStore('credential') callback.loadSessionMode` (L224-L232) - Class
  - `src.modules.account.stores.credential.defineStore('credential') callback.reloadAbilities` (L251-L267) - Class
  - `src.modules.account.stores.credential.defineStore('credential') callback.refreshToken` (L316-L355) - Class
  - `src.modules.account.stores.credential.defineStore('credential') callback.restoreFromCookies` (L367-L376) - Class
  - `src.modules.account.stores.credential.defineStore('credential') callback.loadViewer` (L385-L408) - Class
  - `src.modules.account.stores.credential.defineStore('credential') callback.restore` (L422-L438) - Class
  - `src.modules.account.stores.credential.defineStore('credential') callback.restore.then() callback` (L427-L427) - Function
  - `src.modules.account.stores.credential.defineStore('credential') callback.touchSession` (L504-L508) - Class
  - `src.modules.account.stores.credential.defineStore('credential') callback.logout` (L602-L603) - Class
  - `src.modules.account.stores.credential.defineStore('credential') callback.logoutAll` (L612-L613) - Class
- `src/modules/account/stores/profile.ts`
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.requestEmailChange` (L411-L416) - Class
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.cancelPendingEmailChange` (L425-L433) - Class
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.resendPendingEmail` (L445-L449) - Class
- `src/modules/account/stores/reauth.ts`
  - `src.modules.account.stores.reauth.defineStore('reauth') callback.reauth` (L74-L86) - Class
- `src/modules/account/stores/two-factor.ts`
  - `src.modules.account.stores.two-factor.defineStore('account-two-factor') callback.setupMethod` (L208-L224) - Class
  - `src.modules.account.stores.two-factor.defineStore('account-two-factor') callback.sendMethodCode` (L234-L244) - Class
  - `src.modules.account.stores.two-factor.defineStore('account-two-factor') callback.confirmMethod` (L256-L264) - Class
  - `src.modules.account.stores.two-factor.defineStore('account-two-factor') callback.removeMethod` (L274-L278) - Class
  - `src.modules.account.stores.two-factor.defineStore('account-two-factor') callback.disableAll` (L286-L290) - Class
  - `src.modules.account.stores.two-factor.defineStore('account-two-factor') callback.regenerateBackupCodes` (L302-L306) - Class
- `src/modules/antibot/config.ts`
  - `src.modules.antibot.config.fetchAntibotConfig` (L13-L17) - Class
  - `src.modules.antibot.config.fetchAntibotConfig.then() callback` (L14-L17) - Function
- `src/modules/locales/store.ts`
  - `src.modules.locales.store.defineStore('locales') callback.saveEntityTranslations` (L522-L537) - Class
- `src/modules/notifications/composables/use-notification-link.ts`
  - `src.modules.notifications.composables.use-notification-link.useNotificationLink` (L21-L60) - Class
  - `src.modules.notifications.composables.use-notification-link.useNotificationLink.located` (L39-L51) - Class
  - `src.modules.notifications.composables.use-notification-link.useNotificationLink.located.matched.every() callback` (L45-L45) - Function
  - `src.modules.notifications.composables.use-notification-link.useNotificationLink.<function>` (L53-L59) - Function
- `src/modules/orders/held-accounts-badge-store.ts`
  - `src.modules.orders.held-accounts-badge-store.defineStore('held-accounts-badge') callback.loadReviewTotal` (L40-L51) - Class
- `src/modules/orders/own-purchase-hold-store.ts`
  - `src.modules.orders.own-purchase-hold-store.defineStore('own-purchase-hold') callback.load` (L51-L60) - Class
- `src/modules/products/store.ts`
  - `src.modules.products.store.defineStore('products') callback.fetchProductForEdit` (L416-L420) - Class
- `src/modules/shop-tasks/store.ts`
  - `src.modules.shop-tasks.store.defineStore('shop-tasks') callback.loadSummary` (L36-L45) - Class
- `src/modules/users/composables/use-role-options.ts`
  - `src.modules.users.composables.use-role-options.RoleOption` (L16-L19) - Interface
  - `src.modules.users.composables.use-role-options.useRoleOptions` (L27-L50) - Class
  - `src.modules.users.composables.use-role-options.roleOptions` (L40-L47) - Class
  - `src.modules.users.composables.use-role-options.useRoleOptions.roleOptions.map() callback` (L45-L45) - Function
  - `src.modules.users.composables.use-role-options.useRoleOptions.grantableRoles` (L49-L49) - Method
- `src/modules/users/composables/use-user-access-dialog.ts`
  - `src.modules.users.composables.use-user-access-dialog.UserAccessDialogTarget` (L17-L29) - Interface
  - `src.modules.users.composables.use-user-access-dialog.UserAccessDialogRequestOptions` (L36-L40) - Interface
  - `src.modules.users.composables.use-user-access-dialog.UserAccessDialogResult` (L47-L51) - Interface
  - `src.modules.users.composables.use-user-access-dialog.useUserAccessDialog` (L59-L119) - Class
  - `src.modules.users.composables.use-user-access-dialog.useUserAccessDialog.confirm` (L116-L116) - Method
  - `src.modules.users.composables.use-user-access-dialog.useUserAccessDialog.cancel` (L117-L117) - Method
- `src/modules/users/composables/use-user-summary.ts`
  - `src.modules.users.composables.use-user-summary.heroTitle` (L31-L31) - Class
  - `src.modules.users.composables.use-user-summary.useUserSummary.heroTitle.computed() callback` (L31-L31) - Function
  - `src.modules.users.composables.use-user-summary.heroDescription` (L34-L34) - Class
  - `src.modules.users.composables.use-user-summary.useUserSummary.heroDescription.computed() callback` (L34-L34) - Function
  - `src.modules.users.composables.use-user-summary.useUserSummary.userRole.computed() callback` (L40-L40) - Function
  - `src.modules.users.composables.use-user-summary.userRole` (L40-L40) - Class
  - `src.modules.users.composables.use-user-summary.useUserSummary.userStatus.computed() callback` (L43-L44) - Function
  - `src.modules.users.composables.use-user-summary.userStatus` (L43-L45) - Class
- `src/modules/users/schemas.ts`
  - `src.modules.users.schemas.usersEmailSchema` (L19-L21) - Class
  - `src.modules.users.schemas.error` (L20-L20) - Method
  - `src.modules.users.schemas.usersEmailSchema.error` (L21-L21) - Method
  - `src.modules.users.schemas.usersUsernameSchema` (L26-L29) - Class
  - `src.modules.users.schemas.usersUsernameSchema.error` (L29-L29) - Method
  - `src.modules.users.schemas.usersPasswordSchema` (L36-L39) - Class
  - `src.modules.users.schemas.usersPasswordSchema.error` (L39-L39) - Method
- `src/modules/webhooks/badge-store.ts`
  - `src.modules.webhooks.badge-store.defineStore('webhooks-badge') callback.loadAutoDisabledTotal` (L40-L51) - Class

### i18n Engine Core & Pseudo-Locale
The heart of the subsystem. Owns the app-wide vue-i18n instance and the full dictionary pipeline: bundled JSON discovery (bundledLocales), module-slice merging (_updateLocale, loadBundledDictionary), locale activation (_changeLanguage/changeLanguage), fallback guarantee (_ensureFallbackLoaded), HTML lang/dir sync (applyHtmlLocaleAttributes), and default-locale resolution (getDefaultLocale). It also installs the pseudo-locale en-XA (installPseudoLocale) with a post-translation hook that accents and brackets output for layout/truncation QA. This is the single funnel every locale switch passes through and the upstream source of the active dictionary consumed by the navigation context and authoring surface components.

**Related Classes/Methods**:

- `src.i18n.index.changeLanguage`:437-439
- `src.i18n.index._updateLocale`:316-340
- `src.i18n.index._ensureFallbackLoaded`:365-392
- `src.i18n.index.loadBundledDictionary`:267-283
- `src.i18n.pseudo.installPseudoLocale`:96-100

**Source Files:**

- `src/i18n/index.ts`
  - `src.i18n.index.I18nRuntimeConfig` (L26-L29) - Interface
  - `src.i18n.index.runtimeLocaleValue` (L38-L42) - Function
  - `src.i18n.index.TranslationDictionaries` (L48-L55) - Interface
  - `src.i18n.index.bundledLocales.map() callback` (L73-L74) - Function
  - `src.i18n.index.bundledLocales` (L73-L75) - Class
  - `src.i18n.index.i18n.modifiers.customSnakeCase` (L175-L175) - Method
  - `src.i18n.index._loadLocale` (L204-L232) - Function
  - `src.i18n.index._loadLocale.then() callback` (L219-L223) - Function
  - `src.i18n.index._loadLocale.then() callback.then() callback` (L221-L222) - Function
  - `src.i18n.index._loadLocale.catch() callback` (L225-L228) - Function
  - `src.i18n.index.mergeDictionaries` (L244-L250) - Class
  - `src.i18n.index.mergeDictionaries.mergeWith() callback` (L248-L249) - Function
  - `src.i18n.index.loadBundledDictionary` (L267-L283) - Function
  - `src.i18n.index.loadBundledDictionary.catch() callback` (L273-L276) - Function
  - `src.i18n.index.loadBundledDictionary.map() callback` (L277-L277) - Function
  - `src.i18n.index.loadBundledDictionary.then() callback` (L278-L282) - Function
  - `src.i18n.index.loadLocale` (L291-L293) - Function
  - `src.i18n.index._updateLocale` (L316-L340) - Function
  - `src.i18n.index._updateLocale.map() callback` (L324-L324) - Function
  - `src.i18n.index._updateLocale.then() callback` (L325-L338) - Function
  - `src.i18n.index.updateLocale` (L349-L351) - Function
  - `src.i18n.index._ensureFallbackLoaded` (L365-L392) - Function
  - `src.i18n.index._ensureFallbackLoaded.then() callback` (L385-L386) - Function
  - `src.i18n.index._ensureFallbackLoaded.catch() callback` (L388-L390) - Function
  - `src.i18n.index.applyHtmlLocaleAttributes` (L403-L407) - Function
  - `src.i18n.index._changeLanguage` (L417-L429) - Function
  - `src.i18n.index.then() callback` (L423-L423) - Function
  - `src.i18n.index._changeLanguage.then() callback` (L428-L428) - Function
  - `src.i18n.index.changeLanguage` (L437-L439) - Function
  - `src.i18n.index.getDefaultLocale` (L449-L464) - Function
- `src/i18n/pseudo.ts`
  - `src.i18n.pseudo.isRendered` (L50-L51) - Class
  - `src.i18n.pseudo.isRendered.pieces.every() callback` (L51-L51) - Function
  - `src.i18n.pseudo.pseudoLocalize` (L74-L84) - Class
  - `src.i18n.pseudo.pseudoLocalize.translated.map() callback` (L81-L81) - Function
  - `src.i18n.pseudo.installPseudoLocale` (L96-L100) - Class
  - `src.i18n.pseudo.installPseudoLocale.then() callback` (L97-L99) - Function

### Products Translation Authoring Surface
The downstream consumer that authors and validates per-locale entity translations against the active dictionary. It provides the translated-entity form composable (useTranslatedEntityForm, handleSubmitFailure, openTags) that binds form fields to locale-specific values, the Zod schemas that validate translated fields (productsTitleSchema, productsPriceSchema with error/transform callbacks), the translation-tab ordering composable (useTranslationTabOrder), and the translation issue model (TranslationIssue) surfaced in the translations body. This is where the engine's active locale becomes editable, validated content.

**Related Classes/Methods**:

- `src.modules.products.composables.use-translated-entity-form.useTranslatedEntityForm`:88-246
- `src.modules.products.schemas.productsTitleSchema`:30-35
- `src.ui.composables.use-translation-tab-order.useTranslationTabOrder`:23-34

**Source Files:**

- `src/modules/products/composables/use-translated-entity-form.ts`
  - `src.modules.products.composables.use-translated-entity-form.TranslatedForm` (L28-L33) - Interface
  - `src.modules.products.composables.use-translated-entity-form.TranslatedEntityFormOptions` (L38-L74) - Interface
  - `src.modules.products.composables.use-translated-entity-form.useTranslatedEntityForm` (L88-L246) - Class
  - `src.modules.products.composables.use-translated-entity-form.useTranslatedEntityForm.validation` (L105-L109) - Class
  - `src.modules.products.composables.use-translated-entity-form.useTranslatedEntityForm.validation.onInvalid` (L108-L108) - Method
  - `src.modules.products.composables.use-translated-entity-form.openTags` (L119-L119) - Class
  - `src.modules.products.composables.use-translated-entity-form.useTranslatedEntityForm.openTags.useTranslationTabOrder() callback` (L119-L119) - Function
  - `src.modules.products.composables.use-translated-entity-form.watch() callback` (L129-L131) - Function
  - `src.modules.products.composables.use-translated-entity-form.useTranslatedEntityForm.watch() callback` (L202-L211) - Function
  - `src.modules.products.composables.use-translated-entity-form.handleSubmitFailure` (L221-L235) - Class
  - `src.modules.products.composables.use-translated-entity-form.useTranslatedEntityForm.handleSubmitFailure.onUnmapped` (L233-L233) - Method
- `src/modules/products/schemas.ts`
  - `src.modules.products.schemas.productsTitleSchema` (L30-L35) - Class
  - `src.modules.products.schemas.productsTitleSchema.error` (L34-L34) - Method
  - `src.modules.products.schemas.productsPriceSchema` (L41-L49) - Class
  - `src.modules.products.schemas.productsPriceSchema.transform() callback` (L44-L44) - Function
  - `src.modules.products.schemas.productsPriceSchema.error` (L47-L47) - Method
  - `src.modules.products.schemas.productTranslationFieldsSchema.description.error` (L65-L65) - Method
- `src/modules/products/translation-tab-errors.ts`
  - `src.modules.products.translation-tab-errors.TranslationIssue` (L16-L19) - Interface
  - `src.modules.products.translation-tab-errors.translationTabErrorCountsFromServerError.container` (L104-L111) - Class
  - `src.modules.products.translation-tab-errors.translationTabErrorCountsFromServerError.container.find() callback` (L109-L110) - Function
  - `src.modules.products.translation-tab-errors.translationTabErrorCountsFromServerError.issues` (L115-L127) - Class
  - `src.modules.products.translation-tab-errors.translationTabErrorCountsFromServerError.issues.items.flatMap() callback` (L115-L127) - Function
- `src/modules/products/translations-body.ts`
  - `src.modules.products.translations-body.toCreateFields.translations.flatMap() callback` (L69-L82) - Function
  - `src.modules.products.translations-body.toPatchFields.others` (L98-L110) - Class
  - `src.modules.products.translations-body.toPatchFields.others.filter() callback` (L100-L100) - Function
  - `src.modules.products.translations-body.toPatchFields.others.map() callback` (L101-L109) - Function
- `src/ui/composables/use-translation-tab-order.ts`
  - `src.ui.composables.use-translation-tab-order.useTranslationTabOrder` (L23-L34) - Class
  - `src.ui.composables.use-translation-tab-order.useTranslationTabOrder.computed() callback` (L27-L34) - Function
  - `src.ui.composables.use-translation-tab-order.computed() callback.tags.filter() callback` (L30-L30) - Function
