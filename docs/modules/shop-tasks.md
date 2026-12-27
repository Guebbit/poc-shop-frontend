---
type: concept
audience: [developer]
group: supporting
---

# shop-tasks

::: tip At a glance
**Owns** — the words and links of the shop's notification codes (`shop-tasks.*`, in `notices.ts`), the shop's half of the task words (review reasons and outcomes, `task-category`, `task-link`), and the feed of the staff nav badges.
**Depends on** — `notifications` and `tasks`. From its `setup` it registers its record routes with the task page's registry, and, each through a lazy import, its review words with `tasks` and its notices with the bell's (the notifications barrel carries the bell's store, which stays out of the first paint); the bell names no shop code.
**Breaks if you change** — the `shop-tasks.*` codes and their `params` (the contract's union). A code this build has no entry for reads as a generic notification.
:::

| Fact          | This module  |
| ------------- | ------------ |
| **Subdomain** | `supporting` |
| **Publishes** | —            |

## Its neighbourhood

`shop-tasks` imports `notifications` (`registerNotices`, the notice types) and `tasks`
(`registerRecordRoutes`, `registerReviewWords`, the review types), and its `module.yaml` lists
both. Its links name sibling routes (`OrderTarget`, `UserTarget`, `ReturnTarget`, `ProductTarget`,
`SalesOrders`, `PaymentsList`, `SalesReturns`, `PreordersBoard`, `InventoryLedger`); the bell binds
a link only when this build ships that route, so removing one of those siblings removes the link
and nothing else.

## The story

The core ships a bell and a to-do inbox that know no shop. This module is what a shop adds:
the sentences of its buyer notices, the screens its staff summaries open, and the words of the
reviews it opens.

```mermaid
flowchart LR
    S["server row<br/>shop-tasks.* code"] --> I["inbox store (notifications)"]
    I -->|"noticeOf(code)"| R["notice registry<br/>(notifications)"]
    R --> N["shop-tasks/notices.ts"]
    N -->|"describe"| T["sentence"]
    N -->|"target"| L["useNotificationLink<br/>route or path"]
    S -->|"summary rows: params.work"| N
```

### The text

Three shapes of notice:

| Shape           | Codes                                                                                                | Links to                               |
| --------------- | ---------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Buyer           | `cart-line-removed`, `cart-merge-refused`                                                            | `Cart`                                 |
| Buyer           | `wishlist-item-removed`                                                                              | `Wishlist`                             |
| Buyer           | `stock-alert`                                                                                        | `ProductTarget`, buyable when it fires |
| Buyer, an order | `fulfillment-delayed`, `fulfillment-held`, `shipment-lost`                                           | `OrderTarget`, where they can cancel   |
| Staff record    | `staff.purchase-hold-placed`, `staff.return-requested`                                               | `HeldAccounts`, `ReturnTarget`         |
| Staff summary   | the `staff.*` summary codes (`transfers-due`, `preorders-late`, `low-stock`, ...) carrying a `count` | the list they count                    |

The shop's codes, and their `params`, are in the contract (`contracts/rest.generated/schemas.zod.ts`);
which staff are told of each is the server's rule, not this client's.

A summary row carries a count and no id, so it points at a list. Which filtered list is the
backend's choice, written once in `staffPages:` of `contracts/frontend-links.yaml` and sent in the
row's `params.work`; the bell opens it as a path, and the digest mail links the same one. `tests/unit/app/router/frontend-links.spec.ts` checks
that each list still reads the query keys those paths set.

A product's name comes from `params.titles`, a map of locale to name copied in when the
notification was written, because the notification outlives the product:

| Order | Name used                                             |
| ----- | ----------------------------------------------------- |
| 1     | The reader's current language                         |
| 2     | The shop's main language (vue-i18n's fallback locale) |
| 3     | Any name there is                                     |
| 4     | "a product", when `titles` is empty                   |

The late-preorder, hold and lost-parcel sentences compose several dictionary entries (the date, a
missing date, the shop's own message line); they are written out as literal keys in `describe.ts`
so the unused-key audit sees them.

### The nav badges

A staff nav badge counts open work (what a person still has to do on that screen), not unread
notices, so opening the bell never empties it. The backend answers every shop count in one read,
`GET /shop-tasks/summary` (key names: `ShopWorkSummary` in the contract, and nowhere else). This
module writes them into `@/kernel/work-counts`; the manifests of `orders`, `payments`, `returns`
and `inventory` (two entries) read their own key there, so none of them imports this module. A key
the caller may not open is absent, and its badge shows nothing.

`webhooks` is a core module and names no shop code: it wears its own list's total
(`autoDisabled=true`) through its own composable, and `orders` wears the held accounts list's
(`review=true`). Tasks keeps `GET /tasks/summary`.

All of them re-read on the same triggers (`kernel/use-badge-refresh.ts`):

| Trigger                                  | Read                                            |
| ---------------------------------------- | ----------------------------------------------- |
| a person signs in, or another takes over | forced                                          |
| a staff notice reaches the bell          | forced                                          |
| the route changes                        | normal: served from the last answer inside 60 s |
| the tab becomes visible                  | normal: served from the last answer inside 60 s |
| sign-out, or no right to see the badge   | counts cleared, nothing read                    |

There is no timer. The 60 s window is the toolkit's `fetchAny` `staleTime`, not a hand-rolled
throttle. A failed read keeps the last number and warns once until a read succeeds again. Every
read is passive: it must not keep a staff session from idling out.

```mermaid
flowchart LR
    T["triggers<br/>(sign-in, staff notice,<br/>route, tab visible)"] --> F["shop-tasks feed<br/>useShopWorkFeed"]
    F -->|"fetchAny, key + 60 s"| API["GET /shop-tasks/summary"]
    API --> K["@/kernel/work-counts"]
    K --> O["orders / payments / returns<br/>/ inventory badges"]
    T --> U["users, webhooks<br/>own list totals"]
```

### Task words

`review-reason.*`, `task-outcome.*`, `task-category.*` and `task-link.*` are co-owned namespaces,
one key per contract value. This module owns the shop's values (the ones in `locales/*.json` under
those namespaces); the core's are in [`tasks`](./tasks.md). The values themselves are the contract's
`TaskReason`, `TaskOutcome`, `TaskCategory` and `TaskLinkType`.

The bodies are built from each reason's figures in `review-words.ts`, which `setup` registers in
`tasks`. The rules every one follows:

- An absent figure drops its sentence: nothing is printed empty or invented.
- A value a newer backend sent has no word, so its sentence is left out.
- No name or address is in the text: the review's links name the records. The ids that are in it
  are the product ids, a product's title, the tax class's code, the refund reference and the
  provider's payment id.
- The backend words only the task mails, by the reason's label.

## Files

The folder is `src/modules/shop-tasks/`; each file's own `@module` header says what it is.

## Libraries

None.

## Working on it

```bash
# this module's vitest suite
npm run test:unit -- shop-tasks

# after the backend changes a code or the summary screens
npm run regenerate
```

## Related pages

- [`notifications`](./notifications.md) — the bell and the registry that read these entries
- [`tasks`](./tasks.md) — the to-do inbox and the core's half of the labels
- [Sitemap](../understand/sitemap.md#navigation-sections) — where a nav entry, and its badge, sit
- [Shared rules](../understand/shared-rules.md) — how the YAML becomes the generated map
