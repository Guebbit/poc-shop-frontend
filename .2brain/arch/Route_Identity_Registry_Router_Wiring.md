---
tags:
  - 2brain
  - 2brain/arch
  - project/target-repo
type: architecture
component: Route_Identity_Registry_Router_Wiring
---

```mermaid
graph LR
    Account_Credential_Profile_State["Account Credential & Profile State"]
    App_Router_Shell_Account_Lifecycle_Flows["App Router Shell & Account Lifecycle Flows"]
    Route_Identity_Registry_Response_Schema_Binding["Route Identity Registry & Response-Schema Binding"]
    Account_Credential_Profile_State -- "consults refresh-exclusion + request schemas on 401" --> Route_Identity_Registry_Response_Schema_Binding
    App_Router_Shell_Account_Lifecycle_Flows -- "dispatches lifecycle flows into account stores" --> Account_Credential_Profile_State
    App_Router_Shell_Account_Lifecycle_Flows -- "consumes stable route identities for navigation" --> Route_Identity_Registry_Response_Schema_Binding
    Route_Identity_Registry_Response_Schema_Binding -- "mints stable identities over the route table" --> App_Router_Shell_Account_Lifecycle_Flows
```

## Details

The kernel-level route-identity registry (routeIdentitiesOf) that assigns stable, locale-independent identifiers to every route, combined with the app router's shell-child route table and the HTTP response-schema map that binds each route to its expected OpenAPI response shape. This is the navigation spine: the router declares what routes exist, the registry declares who they are (for guards, deep-links, analytics), and the schema map declares what data each route expects from the API.

### Account Credential & Profile State
The account domain's state and presentation layer. Owns the account-auth and account-profile Pinia stores (login, signup, logout, password reset, avatar, change-password), the shared formatters (e.g. AddressLineParts), the upload helper (error), and the notifications notice-registry (NoticeContext) that surfaces session-ending notices. This is the data/state half that the router and guards consume to know who the visitor is.

**Related Classes/Methods**:

- `src.modules.account.stores.profile.useAccountProfileStore`:72-684

**Source Files:**

- `src/infrastructure/utils/formatters.ts`
  - `src.infrastructure.utils.formatters.AddressLineParts` (L268-L279) - Interface
- `src/infrastructure/utils/uploads.ts`
  - `src.infrastructure.utils.uploads.error` (L78-L78) - Method
- `src/modules/account/stores/auth.ts`
  - `src.modules.account.stores.auth.useAccountAuthStore.defineStore('account-auth') callback.toLoginOutcome` (L84-L113) - Class
  - `src.modules.account.stores.auth.useAccountAuthStore.defineStore('account-auth') callback.toLoginOutcome.then() callback` (L112-L112) - Function
  - `src.modules.account.stores.auth.defineStore('account-auth') callback.login` (L136-L154) - Class
  - `src.modules.account.stores.auth.defineStore('account-auth') callback.signup` (L181-L216) - Class
  - `src.modules.account.stores.auth.defineStore('account-auth') callback.setAvatarAfterSignup` (L230-L236) - Class
  - `src.modules.account.stores.auth.defineStore('account-auth') callback.setAvatarAfterSignup.then() callback` (L234-L234) - Function
  - `src.modules.account.stores.auth.defineStore('account-auth') callback.requestPasswordReset` (L247-L248) - Class
  - `src.modules.account.stores.auth.defineStore('account-auth') callback.confirmPasswordReset` (L261-L276) - Class
  - `src.modules.account.stores.auth.defineStore('account-auth') callback.logout` (L286-L293) - Class
  - `src.modules.account.stores.auth.defineStore('account-auth') callback.logoutEverywhere` (L300-L305) - Class
- `src/modules/account/stores/profile.ts`
  - `src.modules.account.stores.profile.useAccountProfileStore` (L72-L684) - Class
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback` (L72-L684) - Function
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.fetchProfile` (L162-L212) - Class
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.fetchProfile.fetchTarget() callback` (L169-L199) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.fetchProfile.fetchTarget() callback.then() callback` (L170-L199) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.fetchProfile.then() callback` (L202-L211) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.fetchProfile.then() callback.then() callback` (L210-L210) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.refetchProfile` (L220-L220) - Class
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.refetchProfile.then() callback` (L220-L220) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.withFreshProfile` (L230-L230) - Class
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.withFreshProfile.then() callback` (L230-L230) - Function
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.updateProfile` (L305-L372) - Class
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.updateProfile.updateTarget() callback` (L332-L346) - Function
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.updateProfile.updateTarget() callback.uploadThenClear() callback` (L337-L338) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.updateProfile.updateTarget() callback.uploadThenClear() callback` (L339-L339) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.updateProfile.updateTarget() callback.then() callback` (L342-L346) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.updateProfile.then() callback` (L360-L370) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.updateProfile.then() callback.then() callback` (L369-L369) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.requestEmailChange.fetchAny() callback` (L413-L413) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.cancelPendingEmailChange.fetchAny() callback` (L427-L427) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.resendPendingEmail.fetchAny() callback` (L446-L446) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.resendPendingEmail.then() callback` (L449-L449) - Function
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.changePassword` (L468-L478) - Class
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.changePassword.fetchAny() callback` (L470-L476) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.changePassword.fetchAny() callback.then() callback` (L472-L475) - Function
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.confirmEmailVerification` (L488-L489) - Class
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.confirmEmailVerification.fetchAny() callback` (L489-L489) - Function
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.confirmEmailChange` (L500-L501) - Class
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.confirmEmailChange.fetchAny() callback` (L501-L501) - Function
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.undoEmailChange` (L512-L513) - Class
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.undoEmailChange.fetchAny() callback` (L513-L513) - Function
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.watch() callback` (L520-L520) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.watch() callback` (L521-L523) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.saveAnalyticsConsent` (L532-L536) - Class
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.saveAnalyticsConsent.catch() callback` (L533-L535) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.$onAction() callback` (L542-L547) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.$onAction() callback.after() callback` (L544-L546) - Function
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.requestAccountDelete` (L576-L584) - Class
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.requestAccountDelete.fetchAny() callback` (L577-L577) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.requestAccountDelete.fetchAny() callback.then() callback` (L577-L577) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.requestAccountDelete.then() callback` (L577-L584) - Function
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.requestAccountExport` (L597-L598) - Class
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.requestAccountExport.fetchAny() callback` (L598-L598) - Function
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.fetchAccountExport` (L607-L613) - Class
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.fetchAccountExport.fetchAny() callback` (L608-L612) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.fetchAccountExport.fetchAny() callback.catch() callback` (L609-L612) - Function
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.downloadAccountExport` (L626-L629) - Class
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.downloadAccountExport.fetchAny() callback` (L627-L627) - Function
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.downloadAccountExport.then() callback` (L628-L628) - Function
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.restoreAccount` (L638-L638) - Class
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.restoreAccount.fetchAny() callback` (L638-L638) - Function
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.uploadingAvatar` (L643-L643) - Class
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.uploadingAvatar.computed() callback` (L643-L643) - Function
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.removingAvatar` (L648-L648) - Class
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.removingAvatar.computed() callback` (L648-L648) - Function
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.savingProfile` (L653-L653) - Class
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.savingProfile.computed() callback` (L653-L653) - Function
  - `src.modules.account.stores.profile.defineStore('account-profile') callback.changingPendingEmail` (L658-L658) - Class
  - `src.modules.account.stores.profile.useAccountProfileStore.defineStore('account-profile') callback.changingPendingEmail.computed() callback` (L658-L658) - Function
- `src/modules/notifications/notice-registry.ts`
  - `src.modules.notifications.notice-registry.NoticeContext` (L17-L34) - Interface

### App Router Shell & Account Lifecycle Flows
The app router's shell-child route table (shellChildRoutes: Home + Error) and its locale-less redirect table, plus the account lifecycle flows that hang off the router — email verification (resendEmailVerification), deletion/restore (useAccountDeletionRestoreStore, PendingRestore), and reauth. Also carries the observability realtime store and its admin types. This is the router wiring half: it declares which routes exist and hosts the flows that transition between them.

**Related Classes/Methods**:

- `src.app.router.index.shellChildRoutes`:49-68
- `src.modules.account.email-verification.resendEmailVerification`:28-29
- `src.modules.account.stores.deletion-restore.useAccountDeletionRestoreStore`:37-109
- `src.modules.observability.store.useObservabilityRealtimeStore`:16-117

**Source Files:**

- `src/app/router/index.ts`
  - `src.app.router.index.shellChildRoutes` (L49-L68) - Class
  - `src.app.router.index.shellChildRoutes.component` (L65-L65) - Method
  - `src.app.router.index.map() callback` (L97-L97) - Function
  - `src.app.router.index.routes.redirect` (L156-L161) - Method
- `src/modules/account/email-verification.ts`
  - `src.modules.account.email-verification.resendEmailVerification` (L28-L29) - Class
  - `src.modules.account.email-verification.resendEmailVerification.then() callback` (L29-L29) - Function
- `src/modules/account/stores/deletion-restore.ts`
  - `src.modules.account.stores.deletion-restore.PendingRestore` (L23-L32) - Interface
  - `src.modules.account.stores.deletion-restore.useAccountDeletionRestoreStore` (L37-L109) - Class
  - `src.modules.account.stores.deletion-restore.useAccountDeletionRestoreStore.defineStore('account-deletion-restore') callback` (L37-L109) - Function
  - `src.modules.account.stores.deletion-restore.defineStore('account-deletion-restore') callback.restoreAndSignIn` (L94-L106) - Class
  - `src.modules.account.stores.deletion-restore.useAccountDeletionRestoreStore.defineStore('account-deletion-restore') callback.restoreAndSignIn.fetchAny() callback` (L97-L104) - Function
  - `src.modules.account.stores.deletion-restore.useAccountDeletionRestoreStore.defineStore('account-deletion-restore') callback.restoreAndSignIn.fetchAny() callback.then() callback` (L101-L104) - Function
- `src/modules/account/stores/reauth.ts`
  - `src.modules.account.stores.reauth.reauthMethods` (L37-L38) - Class
  - `src.modules.account.stores.reauth.reauthMethods.then() callback` (L38-L38) - Function
- `src/modules/observability/store.ts`
  - `src.modules.observability.store.useObservabilityRealtimeStore` (L16-L117) - Class
  - `src.modules.observability.store.useObservabilityRealtimeStore.defineStore('observability-realtime') callback` (L16-L117) - Function
- `src/modules/observability/types.ts`
  - `src.modules.observability.types.AdminKpiCard` (L33-L42) - Interface
  - `src.modules.observability.types.AdminAuditFilters` (L47-L68) - Interface
  - `src.modules.observability.types.RealtimeMetricsEntry` (L74-L91) - Interface

### Route Identity Registry & Response-Schema Binding
The kernel-level identity and contract-binding core. routeIdentitiesOf/assertUniqueRoutes assign stable, locale-independent {name, path} identities to every route (for guards, deep-links, analytics) and fail the build on collisions; the HTTP response-schema-map (ResponseSchemaRoute) binds each method+URL to its OpenAPI Zod response shape; the account schemas (e.g. loginPasswordSchema) define the request-side validation; and session-refresh (NO_REFRESH_ROUTES) decides when a 401 renews the token. This is the identity + expected-data half of the spine.

**Related Classes/Methods**:

- `src.kernel.registry.routeIdentitiesOf`:400-410
- `src.infrastructure.http.response-schema-map.ResponseSchemaRoute`:44-63
- `src.modules.account.session-refresh.NO_REFRESH_ROUTES`
- `src.modules.account.schemas.loginPasswordSchema`:19-22

**Source Files:**

- `src/infrastructure/http/response-schema-map.ts`
  - `src.infrastructure.http.response-schema-map.ResponseSchemaRoute` (L44-L63) - Interface
  - `src.infrastructure.http.response-schema-map.then() callback` (L217-L218) - Function
- `src/kernel/registry.ts`
  - `src.kernel.registry.routeIdentitiesOf` (L400-L410) - Class
  - `src.kernel.registry.routeIdentitiesOf.routes.flatMap() callback` (L404-L410) - Function
- `src/modules/account/schemas.ts`
  - `src.modules.account.schemas.loginPasswordSchema` (L19-L22) - Class
  - `src.modules.account.schemas.loginPasswordSchema.error` (L22-L22) - Method
  - `src.modules.account.schemas.resetPasswordConfirmSchema` (L35-L39) - Class
  - `src.modules.account.schemas.resetPasswordConfirmSchema.error` (L38-L38) - Method
- `src/modules/account/session-refresh.ts`
  - `src.modules.account.session-refresh.NO_REFRESH_ROUTES` (L40-L40) - Class
  - `src.modules.account.session-refresh.NO_REFRESH_ROUTES.ROUTES.filter() callback` (L40-L40) - Function
- `src/modules/notifications/composables/use-inbox-lifecycle.ts`
  - `src.modules.notifications.composables.use-inbox-lifecycle.useInboxLifecycle.mayRead` (L62-L62) - Class
  - `src.modules.notifications.composables.use-inbox-lifecycle.useInboxLifecycle.mayRead.computed() callback` (L62-L62) - Function
- `src/modules/observability/composables/use-admin-observability.ts`
  - `src.modules.observability.composables.use-admin-observability.UseAdminObservabilityReturn` (L21-L58) - Interface
  - `src.modules.observability.composables.use-admin-observability.fetchHealth` (L107-L107) - Class
  - `src.modules.observability.composables.use-admin-observability.useAdminObservability.fetchHealth.then() callback` (L107-L107) - Function
  - `src.modules.observability.composables.use-admin-observability.fetchMetrics` (L112-L112) - Class
  - `src.modules.observability.composables.use-admin-observability.useAdminObservability.fetchMetrics.then() callback` (L112-L112) - Function
  - `src.modules.observability.composables.use-admin-observability.fetchAll` (L119-L119) - Class
  - `src.modules.observability.composables.use-admin-observability.useAdminObservability.fetchAll.then() callback` (L119-L119) - Function
