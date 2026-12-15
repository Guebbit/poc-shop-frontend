---
tags:
  - 2brain
  - 2brain/arch
  - project/target-repo
type: architecture
component: Account_Notifications_Shop_Task_Domain_Module
---

```mermaid
graph LR
    Notifications_Inbox_State_Machine["Notifications Inbox State Machine"]
    Account_Consultations_Guest_Cart_Merge_Surface["Account Consultations & Guest-Cart Merge Surface"]
    Account_Permission_Model_Auth_Flows_Shop_Task_Notices["Account Permission Model, Auth Flows & Shop-Task Notices"]
    Notifications_Inbox_State_Machine -- "shares the notes schema validation vocabulary" --> Account_Consultations_Guest_Cart_Merge_Surface
    Account_Permission_Model_Auth_Flows_Shop_Task_Notices -- "drives viewer-change invalidation of the inbox" --> Notifications_Inbox_State_Machine
    Account_Permission_Model_Auth_Flows_Shop_Task_Notices -- "triggers post-sign-in cart merge and viewer-change reset" --> Account_Consultations_Guest_Cart_Merge_Surface
```

## Details

The session- and permission-bound domain surface that the boot sequence and router guards depend on at runtime. It owns the account permission model (CASL-style rules), OAuth/reauth flows, the notifications inbox (the persistent-message + SSE stream state that viewer-change invalidation must reset), and the shop-task notices that surface as in-app announcements. In the flow diagram it is the downstream consumer of the viewer/session state that Group 1's invalidation and router guards react to.

### Notifications Inbox State Machine
The single source of truth for the persistent notifications inbox. It wraps the shared notifications toolkit store and projects server Notification rows into renderable InboxItems, maintaining the unread badge, the staff/work split, and the SSE-driven live updates (receiveCreated/receiveDeleted/receiveRead). It implements the read-ordering barrier (readTickets + ReadGuard) so that a stale sync() answer for a previous viewer can never land over a fresher one, and exposes reset() as the viewer-change invalidation hook that kills in-flight reads and drops every message so the next person never inherits the previous one. The AppNotice/StoredNotice registry (with describe/target) is the code-keyed vocabulary that turns a stored row into a sentence and a navigation target.

**Related Classes/Methods**:

- `src.modules.notifications.store.useNotificationsInboxStore`:185-474
- `src.modules.notifications.notice-registry.AppNotice`:74-88
- `src.modules.notifications.notice-registry.StoredNotice`:63-66
- `src.modules.notifications.store.deleteOnServer`:174-177

**Source Files:**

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

### Account Consultations & Guest-Cart Merge Surface
The account-data fetch surface and the guest-cart/merge state that the account and cart views consume. It provides the paginated useConsultations composable (the profile's consultation history with explicit loading/empty/error states) and the cart store's guest-cart + merge-report slice (liveSummary, addGuestItem/updateGuestItem, mergeReport), which is the state that survives a sign-in merge and is cleared on viewer change. The notes schemas (noteTitleSchema, noteBodySchema) and the shop-tasks describe helpers (productName.anyTitle) are the validation/description vocabulary this surface uses to shape and label the data it renders.

**Related Classes/Methods**:

- `src.modules.observability.composables.use-consultations.useConsultations`:42-59
- `src.modules.notes.schemas.noteTitleSchema`:15-18
- `src.modules.shop-tasks.describe.productName.anyTitle`

**Source Files:**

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
  - `src.modules.notes.schemas.error` (L25-L25) - Method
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

### Account Permission Model, Auth Flows & Shop-Task Notices
The identity and authorization core of the subsystem. It owns the CASL-style permission model (PermissionRule/PermissionLine and permissionsOf, which folds the server's rule list into a subject→action→ownOnly matrix that the router guards and views query), the OAuth/reauth flows (startProviderLink to obtain a consent URL, sendReauthCode to trigger the email reauth step), and the shop-task summary notices (summaryNotice/summaryNotices) that surface as in-app announcements with a describe sentence and a target route. This is the group the boot sequence and router guards most directly depend on: permissions gate routes, and the auth flows establish the viewer whose state the other two sub-components reset and re-sync.

**Related Classes/Methods**:

- `src.modules.account.domain.permission-list.permissionsOf`:47-67
- `src.modules.account.stores.oauth-links.startProviderLink`:34-45
- `src.modules.account.stores.reauth.sendReauthCode`:46-48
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
- `src/modules/notes/schemas.ts`
  - `src.modules.notes.schemas.noteBodySchema` (L24-L27) - Class
  - `src.modules.notes.schemas.noteBodySchema.error` (L27-L27) - Method
- `src/modules/shop-tasks/describe.ts`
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
