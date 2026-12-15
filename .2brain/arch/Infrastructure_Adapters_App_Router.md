---
tags:
  - 2brain
  - 2brain/arch
  - project/target-repo
type: architecture
component: Infrastructure_Adapters_App_Router
---

```mermaid
graph LR
    Route_Identity_Registry_Router_Wiring["Route Identity Registry & Router Wiring"]
    Account_Authentication_Security_Composables["Account Authentication & Security Composables"]
    Infrastructure_Adapters_SSE_Runtime_Config_Consent_["Infrastructure Adapters (SSE, Runtime Config, Consent)"]
    Route_Identity_Registry_Router_Wiring -- "router guards dispatch to auth state machine for session restore and access enforcement" --> Account_Authentication_Security_Composables
    Route_Identity_Registry_Router_Wiring -- "router reads runtime config for OAuth URIs, gates analytics on consent, and opens route-scoped SSE streams" --> Infrastructure_Adapters_SSE_Runtime_Config_Consent_
    Account_Authentication_Security_Composables -- "auth outcomes drive router navigation (redirect to sign-in, post-login destination, MFA challenge route)" --> Route_Identity_Registry_Router_Wiring
    Account_Authentication_Security_Composables -- "auth store syncs consent on login/logout and its session cookie authenticates SSE streams" --> Infrastructure_Adapters_SSE_Runtime_Config_Consent_
    click Route_Identity_Registry_Router_Wiring href "./Route_Identity_Registry_Router_Wiring.md" "Details"
    click Infrastructure_Adapters_SSE_Runtime_Config_Consent_ href "./Infrastructure_Adapters_SSE_Runtime_Config_Consent_.md" "Details"
```

## Details

The infrastructure adapter layer (SSE client, runtime config, analytics-consent store) together with the app router wiring and kernel route-identity registry that connect runtime configuration to navigation.

### Route Identity Registry & Router Wiring [[Expand]](./Route_Identity_Registry_Router_Wiring.md)
The kernel-level route-identity registry (routeIdentitiesOf) that assigns stable, locale-independent identifiers to every route, combined with the app router's shell-child route table and the HTTP response-schema map that binds each route to its expected OpenAPI response shape. This is the navigation spine: the router declares what routes exist, the registry declares who they are (for guards, deep-links, analytics), and the schema map declares what data each route expects from the API.

**Related Classes/Methods**:

- `src.kernel.registry.routeIdentitiesOf`:400-410
- `src.app.router.index.shellChildRoutes`:49-68
- `src.modules.account.session-refresh.NO_REFRESH_ROUTES`

**Source Files:**

- `src/app/router/index.ts`
  - `src.app.router.index.shellChildRoutes` (L49-L68) - Class
  - `src.app.router.index.shellChildRoutes.component` (L65-L65) - Method
  - `src.app.router.index.map() callback` (L97-L97) - Function
  - `src.app.router.index.routes.redirect` (L156-L161) - Method
- `src/infrastructure/http/response-schema-map.ts`
  - `src.infrastructure.http.response-schema-map.ResponseSchemaRoute` (L44-L63) - Interface
  - `src.infrastructure.http.response-schema-map.then() callback` (L217-L218) - Function
- `src/infrastructure/utils/formatters.ts`
  - `src.infrastructure.utils.formatters.AddressLineParts` (L268-L279) - Interface
- `src/infrastructure/utils/uploads.ts`
  - `src.infrastructure.utils.uploads.error` (L78-L78) - Method
- `src/kernel/registry.ts`
  - `src.kernel.registry.routeIdentitiesOf` (L400-L410) - Class
  - `src.kernel.registry.routeIdentitiesOf.routes.flatMap() callback` (L404-L410) - Function
- `src/modules/account/email-verification.ts`
  - `src.modules.account.email-verification.resendEmailVerification` (L28-L29) - Class
  - `src.modules.account.email-verification.resendEmailVerification.then() callback` (L29-L29) - Function
- `src/modules/account/schemas.ts`
  - `src.modules.account.schemas.loginPasswordSchema` (L19-L22) - Class
  - `src.modules.account.schemas.loginPasswordSchema.error` (L22-L22) - Method
  - `src.modules.account.schemas.resetPasswordConfirmSchema` (L35-L39) - Class
  - `src.modules.account.schemas.resetPasswordConfirmSchema.error` (L38-L38) - Method
- `src/modules/account/session-refresh.ts`
  - `src.modules.account.session-refresh.NO_REFRESH_ROUTES` (L40-L40) - Class
  - `src.modules.account.session-refresh.NO_REFRESH_ROUTES.ROUTES.filter() callback` (L40-L40) - Function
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
- `src/modules/account/stores/deletion-restore.ts`
  - `src.modules.account.stores.deletion-restore.PendingRestore` (L23-L32) - Interface
  - `src.modules.account.stores.deletion-restore.useAccountDeletionRestoreStore` (L37-L109) - Class
  - `src.modules.account.stores.deletion-restore.useAccountDeletionRestoreStore.defineStore('account-deletion-restore') callback` (L37-L109) - Function
  - `src.modules.account.stores.deletion-restore.defineStore('account-deletion-restore') callback.restoreAndSignIn` (L94-L106) - Class
  - `src.modules.account.stores.deletion-restore.useAccountDeletionRestoreStore.defineStore('account-deletion-restore') callback.restoreAndSignIn.fetchAny() callback` (L97-L104) - Function
  - `src.modules.account.stores.deletion-restore.useAccountDeletionRestoreStore.defineStore('account-deletion-restore') callback.restoreAndSignIn.fetchAny() callback.then() callback` (L101-L104) - Function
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
- `src/modules/account/stores/reauth.ts`
  - `src.modules.account.stores.reauth.reauthMethods` (L37-L38) - Class
  - `src.modules.account.stores.reauth.reauthMethods.then() callback` (L38-L38) - Function
- `src/modules/notifications/composables/use-inbox-lifecycle.ts`
  - `src.modules.notifications.composables.use-inbox-lifecycle.useInboxLifecycle.mayRead` (L62-L62) - Class
  - `src.modules.notifications.composables.use-inbox-lifecycle.useInboxLifecycle.mayRead.computed() callback` (L62-L62) - Function
- `src/modules/notifications/notice-registry.ts`
  - `src.modules.notifications.notice-registry.NoticeContext` (L17-L34) - Interface
- `src/modules/observability/composables/use-admin-observability.ts`
  - `src.modules.observability.composables.use-admin-observability.UseAdminObservabilityReturn` (L21-L58) - Interface
  - `src.modules.observability.composables.use-admin-observability.fetchHealth` (L107-L107) - Class
  - `src.modules.observability.composables.use-admin-observability.useAdminObservability.fetchHealth.then() callback` (L107-L107) - Function
  - `src.modules.observability.composables.use-admin-observability.fetchMetrics` (L112-L112) - Class
  - `src.modules.observability.composables.use-admin-observability.useAdminObservability.fetchMetrics.then() callback` (L112-L112) - Function
  - `src.modules.observability.composables.use-admin-observability.fetchAll` (L119-L119) - Class
  - `src.modules.observability.composables.use-admin-observability.useAdminObservability.fetchAll.then() callback` (L119-L119) - Function
- `src/modules/observability/store.ts`
  - `src.modules.observability.store.useObservabilityRealtimeStore` (L16-L117) - Class
  - `src.modules.observability.store.useObservabilityRealtimeStore.defineStore('observability-realtime') callback` (L16-L117) - Function
- `src/modules/observability/types.ts`
  - `src.modules.observability.types.AdminKpiCard` (L33-L42) - Interface
  - `src.modules.observability.types.AdminAuditFilters` (L47-L68) - Interface
  - `src.modules.observability.types.RealtimeMetricsEntry` (L74-L91) - Interface

### Account Authentication & Security Composables
The account module's authentication state machine and security validation layer: the useAccountAuthStore Pinia store (login, logout, session token, OAuth redirect), the two-factor challenge flow, and the composable trio for password strength (zxcvbn), breach checking (HIBP), and expiry countdowns (OTP / session TTL). These composables are the gatekeepers that the router guards invoke before permitting navigation to protected routes, and they feed the SSE client's authentication headers.

**Related Classes/Methods**:

- `src.modules.account.stores.auth.useAccountAuthStore`:61-316
- `src.modules.account.composables.use-password-strength.usePasswordStrength`:65-91
- `src.modules.account.composables.use-countdown.useExpiryCountdown`:85-86

**Source Files:**

- `src/modules/account/composables/use-countdown.ts`
  - `src.modules.account.composables.use-countdown.useCountdown` (L21-L76) - Class
  - `src.modules.account.composables.use-countdown.useCountdown.watch() callback` (L49-L56) - Function
  - `src.modules.account.composables.use-countdown.useCountdown.watch() callback.setInterval() callback` (L53-L55) - Function
  - `src.modules.account.composables.use-countdown.secondsLeft` (L65-L73) - Class
  - `src.modules.account.composables.use-countdown.useCountdown.secondsLeft.computed() callback` (L65-L73) - Function
  - `src.modules.account.composables.use-countdown.useExpiryCountdown` (L85-L86) - Class
  - `src.modules.account.composables.use-countdown.useExpiryCountdown.computed() callback` (L86-L86) - Function
  - `src.modules.account.composables.use-countdown.useCountdownAnnouncement` (L120-L150) - Class
  - `src.modules.account.composables.use-countdown.useCountdownAnnouncement.watch() callback` (L139-L145) - Function
  - `src.modules.account.composables.use-countdown.useCountdownAnnouncement.watch() callback.threshold` (L140-L140) - Class
  - `src.modules.account.composables.use-countdown.useCountdownAnnouncement.watch() callback.threshold.ANNOUNCEMENT_THRESHOLDS.find() callback` (L140-L140) - Function
- `src/modules/account/composables/use-password-breach-check.ts`
  - `src.modules.account.composables.use-password-breach-check.usePasswordBreachCheck` (L21-L83) - Class
  - `src.modules.account.composables.use-password-breach-check.usePasswordBreachCheck.send` (L43-L58) - Class
  - `src.modules.account.composables.use-password-breach-check.usePasswordBreachCheck.send.debounce() callback` (L43-L58) - Function
  - `src.modules.account.composables.use-password-breach-check.usePasswordBreachCheck.send.debounce() callback.then() callback` (L47-L50) - Function
  - `src.modules.account.composables.use-password-breach-check.usePasswordBreachCheck.send.debounce() callback.catch() callback` (L51-L54) - Function
  - `src.modules.account.composables.use-password-breach-check.usePasswordBreachCheck.send.debounce() callback.finally() callback` (L55-L57) - Function
  - `src.modules.account.composables.use-password-breach-check.usePasswordBreachCheck.onScopeDispose() callback` (L80-L80) - Function
- `src/modules/account/composables/use-password-strength.ts`
  - `src.modules.account.composables.use-password-strength.loadZxcvbn` (L22-L54) - Class
  - `src.modules.account.composables.use-password-strength.loadZxcvbn.then() callback` (L29-L43) - Function
  - `src.modules.account.composables.use-password-strength.loadZxcvbn.catch() callback` (L49-L52) - Function
  - `src.modules.account.composables.use-password-strength.usePasswordStrength` (L65-L91) - Class
  - `src.modules.account.composables.use-password-strength.usePasswordStrength.watch() callback` (L70-L86) - Function
  - `src.modules.account.composables.use-password-strength.usePasswordStrength.watch() callback.then() callback` (L81-L84) - Function
  - `src.modules.account.composables.use-password-strength.usePasswordStrength.watch() callback.catch() callback` (L85-L85) - Function
- `src/modules/account/schemas.ts`
  - `src.modules.account.schemas.error` (L21-L21) - Method
  - `src.modules.account.schemas.signupPasswordConfirmSchema` (L27-L29) - Class
  - `src.modules.account.schemas.signupPasswordConfirmSchema.error` (L28-L28) - Method
- `src/modules/account/stores/auth.ts`
  - `src.modules.account.stores.auth.useAccountAuthStore` (L61-L316) - Class
  - `src.modules.account.stores.auth.useAccountAuthStore.defineStore('account-auth') callback` (L61-L316) - Function
  - `src.modules.account.stores.auth.useAccountAuthStore.defineStore('account-auth') callback.login.fetchAny() callback` (L142-L150) - Function
  - `src.modules.account.stores.auth.useAccountAuthStore.defineStore('account-auth') callback.login.fetchAny() callback.then() callback` (L150-L150) - Function
  - `src.modules.account.stores.auth.useAccountAuthStore.defineStore('account-auth') callback.login.then() callback` (L151-L154) - Function
  - `src.modules.account.stores.auth.useAccountAuthStore.defineStore('account-auth') callback.signup.fetchAny() callback` (L199-L215) - Function
  - `src.modules.account.stores.auth.useAccountAuthStore.defineStore('account-auth') callback.signup.fetchAny() callback.sendKeyed() callback` (L202-L213) - Function
  - `src.modules.account.stores.auth.useAccountAuthStore.defineStore('account-auth') callback.signup.fetchAny() callback.then() callback` (L215-L215) - Function
  - `src.modules.account.stores.auth.useAccountAuthStore.defineStore('account-auth') callback.setAvatarAfterSignup.then() callback` (L235-L235) - Function
  - `src.modules.account.stores.auth.useAccountAuthStore.defineStore('account-auth') callback.requestPasswordReset.fetchAny() callback` (L248-L248) - Function
  - `src.modules.account.stores.auth.useAccountAuthStore.defineStore('account-auth') callback.confirmPasswordReset.fetchAny() callback` (L267-L275) - Function
  - `src.modules.account.stores.auth.useAccountAuthStore.defineStore('account-auth') callback.confirmPasswordReset.fetchAny() callback.then() callback` (L273-L275) - Function
  - `src.modules.account.stores.auth.useAccountAuthStore.defineStore('account-auth') callback.logout.then() callback` (L288-L292) - Function
  - `src.modules.account.stores.auth.useAccountAuthStore.defineStore('account-auth') callback.logoutEverywhere.then() callback` (L301-L304) - Function
- `src/modules/account/stores/oauth-links.ts`
  - `src.modules.account.stores.oauth-links.defineStore('account-oauth-links') callback.unlinkProvider` (L107-L117) - Class
  - `src.modules.account.stores.oauth-links.defineStore('account-oauth-links') callback.unlinkProvider.fetchAny() callback.then() callback` (L111-L111) - Function
- `src/modules/account/stores/two-factor.ts`
  - `src.modules.account.stores.two-factor.LoginChallenge` (L48-L54) - Interface
  - `src.modules.account.stores.two-factor.refetchProfileThen` (L64-L67) - Class
  - `src.modules.account.stores.two-factor.refetchProfileThen.then() callback` (L67-L67) - Function
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore` (L77-L509) - Class
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback` (L77-L509) - Function
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.applyResendCooldown` (L148-L153) - Class
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.applyResendCooldown.promise.catch() callback` (L149-L153) - Function
  - `src.modules.account.stores.two-factor.defineStore('account-two-factor') callback.fetchStatus` (L167-L174) - Class
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.fetchStatus.fetchAny() callback` (L168-L174) - Function
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.fetchStatus.fetchAny() callback.then() callback` (L170-L173) - Function
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.refetchStatusThen` (L186-L192) - Class
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.refetchStatusThen.then() callback` (L188-L188) - Function
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.refetchStatusThen.catch() callback` (L189-L192) - Function
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.setupMethod.fetchAny() callback` (L211-L221) - Function
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.setupMethod.fetchAny() callback.then() callback` (L212-L221) - Function
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.sendMethodCode.fetchAny() callback` (L237-L241) - Function
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.sendMethodCode.fetchAny() callback.then() callback` (L238-L241) - Function
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.confirmMethod.fetchAny() callback` (L258-L262) - Function
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.confirmMethod.fetchAny() callback.then() callback` (L259-L262) - Function
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.removeMethod.fetchAny() callback` (L275-L275) - Function
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.disableAll.fetchAny() callback` (L287-L287) - Function
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.regenerateBackupCodes.fetchAny() callback` (L303-L303) - Function
  - `src.modules.account.stores.two-factor.defineStore('account-two-factor') callback.sendingCode` (L313-L313) - Class
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.sendingCode.computed() callback` (L313-L313) - Function
  - `src.modules.account.stores.two-factor.defineStore('account-two-factor') callback.confirmingCode` (L318-L318) - Class
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.confirmingCode.computed() callback` (L318-L318) - Function
  - `src.modules.account.stores.two-factor.defineStore('account-two-factor') callback.mutatingWithCode` (L324-L326) - Class
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.mutatingWithCode.computed() callback` (L325-L325) - Function
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.useResetOnViewerChange() callback` (L400-L404) - Function
  - `src.modules.account.stores.two-factor.defineStore('account-two-factor') callback.sendLoginCode` (L414-L425) - Class
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.sendLoginCode.fetchAny() callback` (L418-L422) - Function
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.sendLoginCode.fetchAny() callback.then() callback` (L419-L422) - Function
  - `src.modules.account.stores.two-factor.defineStore('account-two-factor') callback.submitLoginCode` (L448-L481) - Class
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.submitLoginCode.fetchAny() callback` (L451-L479) - Function
  - `src.modules.account.stores.two-factor.useAccountTwoFactorStore.defineStore('account-two-factor') callback.submitLoginCode.fetchAny() callback.then() callback` (L460-L479) - Function
- `src/modules/notifications/store.ts`
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.drop.doomed` (L361-L361) - Class
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.drop.doomed.inbox.value.map() callback` (L361-L361) - Function

### Infrastructure Adapters (SSE, Runtime Config, Consent) [[Expand]](./Infrastructure_Adapters_SSE_Runtime_Config_Consent_.md)
The foundational adapter layer that abstracts external runtime concerns: the SSE client for server-pushed events, the runtime-config reader that resolves API base URLs and feature flags from the deployment environment, and the analytics-consent Pinia store that tracks user opt-in state. These adapters are consumed by every domain module and the router but never import domain code, enforcing the one-way dependency invariant.

**Related Classes/Methods**:

- `src.infrastructure.create-sse-client.createSseClient`:128-213
- `src.infrastructure.runtime-config.readApiUrl`:58-60
- `src.infrastructure.analytics-consent.useAnalyticsConsentStore`:87-224
- `src.infrastructure.create-sse-client.SseClientCallbacks`:31-45

**Source Files:**

- `src/app/router/anchor.ts`
  - `src.app.router.anchor.waitForAnchor.<function>.timer` (L39-L42) - Class
  - `src.app.router.anchor.waitForAnchor.<function>.timer.setTimeout() callback` (L39-L42) - Function
- `src/infrastructure/analytics-consent.ts`
  - `src.infrastructure.analytics-consent.useAnalyticsConsentStore` (L87-L224) - Class
  - `src.infrastructure.analytics-consent.useAnalyticsConsentStore.defineStore('analytics-consent') callback` (L87-L224) - Function
  - `src.infrastructure.analytics-consent.defineStore('analytics-consent') callback.effective` (L103-L106) - Class
  - `src.infrastructure.analytics-consent.useAnalyticsConsentStore.defineStore('analytics-consent') callback.effective.computed() callback` (L103-L106) - Function
  - `src.infrastructure.analytics-consent.useAnalyticsConsentStore.defineStore('analytics-consent') callback.effectiveAnswer.computed() callback` (L112-L113) - Function
  - `src.infrastructure.analytics-consent.defineStore('analytics-consent') callback.effectiveAnswer` (L112-L114) - Class
  - `src.infrastructure.analytics-consent.defineStore('analytics-consent') callback.promptOpen` (L134-L134) - Class
  - `src.infrastructure.analytics-consent.useAnalyticsConsentStore.defineStore('analytics-consent') callback.promptOpen.computed() callback` (L134-L134) - Function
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
- `src/modules/notifications/composables/use-inbox-lifecycle.ts`
  - `src.modules.notifications.composables.use-inbox-lifecycle.useInboxLifecycle` (L47-L135) - Class
  - `src.modules.notifications.composables.use-inbox-lifecycle.useInboxLifecycle.start` (L99-L111) - Class
  - `src.modules.notifications.composables.use-inbox-lifecycle.useInboxLifecycle.start.onEvent` (L103-L109) - Method
  - `src.modules.notifications.composables.use-inbox-lifecycle.watch() callback` (L120-L120) - Function
  - `src.modules.notifications.composables.use-inbox-lifecycle.useInboxLifecycle.watch() callback` (L130-L130) - Function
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
- `src/modules/observability/use-realtime-observability.ts`
  - `src.modules.observability.use-realtime-observability.connect` (L71-L114) - Class
  - `src.modules.observability.use-realtime-observability.useRealtimeObservability.connect.onOpen` (L77-L77) - Method
  - `src.modules.observability.use-realtime-observability.useRealtimeObservability.connect.onError` (L78-L81) - Method
  - `src.modules.observability.use-realtime-observability.useRealtimeObservability.connect.onEvent` (L82-L112) - Method
- `src/modules/tasks/helpdesk.ts`
  - `src.modules.tasks.helpdesk.readZammadUrl` (L13-L15) - Function
- `src/modules/tasks/schemas.ts`
  - `src.modules.tasks.schemas.cappedText` (L23-L24) - Class
  - `src.modules.tasks.schemas.cappedText.error` (L24-L24) - Method
  - `src.modules.tasks.schemas.email.error` (L32-L32) - Method
  - `src.modules.tasks.schemas.contactSchema.email.error` (L34-L34) - Method
  - `src.modules.tasks.schemas.contactSchema.subject.error` (L37-L37) - Method
  - `src.modules.tasks.schemas.contactSchema.message.error` (L40-L40) - Method
